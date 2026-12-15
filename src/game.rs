use crate::Result;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use sha2::{Digest, Sha256};

pub fn digest(text: &str) -> String {
    format!("{:x}", Sha256::digest(text.as_bytes()))
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Rules {
    pub decks: u8,
    pub hit_soft_17: bool,
    pub blackjack_payout: String,
}

impl Rules {
    pub fn profit(&self, bet: u64) -> Result<u64> {
        if !(1..=32).contains(&self.decks) {
            return Err("Choose 1 to 32 decks.");
        }
        let (a, b) = self
            .blackjack_payout
            .split_once(':')
            .ok_or("Expected a payout ratio.")?;
        let parse = |s: &str| {
            s.parse::<u32>()
                .ok()
                .filter(|_| !s.starts_with('+'))
                .ok_or("Invalid ratio.")
        };
        let (a, b) = (parse(a)?, parse(b)?);
        if b == 0 || a < b {
            return Err("Expected a ratio of at least 1:1.");
        }
        let profit = u128::from(bet) * u128::from(a) / u128::from(b);
        if bet == 0 || u128::from(bet) + profit > 2_100_000_000_000_000 {
            return Err("Invalid stake or prize.");
        }
        Ok(profit as u64)
    }
}

#[derive(Clone, Debug, Default, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Transfer {
    #[default]
    None,
    Ready,
    Reserved {
        hash: String,
        checking_id: Option<String>,
    },
    Paid,
    Failed,
}

impl Transfer {
    pub fn label(&self) -> &'static str {
        match self {
            Self::None => "none",
            Self::Ready => "ready",
            Self::Reserved { .. } => "pending",
            Self::Paid => "paid",
            Self::Failed => "failed",
        }
    }
    pub fn unsettled(&self) -> bool {
        !matches!(self, Self::None | Self::Paid)
    }
    pub fn reserve(&mut self, hash: &str) -> Result<()> {
        if *self != Self::Ready || hash.len() != 64 || !hash.bytes().all(|b| b.is_ascii_hexdigit())
        {
            return Err("Invalid payout reservation.");
        }
        *self = Self::Reserved {
            hash: hash.to_owned(),
            checking_id: None,
        };
        Ok(())
    }
    // A wallet-scoped refresh by hash alone can also find an incoming record.
    // Only the checking ID from our own outgoing submission establishes direction.
    pub fn observe(&mut self, info: Observation<'_>, sats: u64, submitted: bool) -> Result<()> {
        let Self::Reserved { hash, checking_id } = self else {
            return Err("No pending transfer.");
        };
        if hash != info.hash
            || sats.checked_mul(1000) != Some(info.msat)
            || info.checking.is_empty()
            || (!submitted && checking_id.as_deref() != Some(info.checking))
        {
            return Err("Unconfirmed transfer identity.");
        }
        *checking_id = Some(info.checking.into());
        if !info.pending {
            if info.success && info.status == "success" {
                *self = Self::Paid
            } else if !info.success && info.status == "failed" {
                *self = Self::Failed
            }
        }
        Ok(())
    }
}
pub struct Observation<'a> {
    pub hash: &'a str,
    pub checking: &'a str,
    pub msat: u64,
    pub pending: bool,
    pub success: bool,
    pub status: &'a str,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Game {
    pub rules: Rules,
    pub token_hash: String,
    pub server_seed: String,
    pub client_seed: String,
    pub rake_units: u64,
    pub rake_wallet: Option<String>,
    pub shoe: Vec<u8>,
    pub player: Vec<u8>,
    pub dealer: Vec<u8>,
    pub revision: u32,
    pub outcome: Option<String>,
    pub prize: u64,
    pub rake: u64,
    pub winnings: Transfer,
    pub commission: Transfer,
}

impl Game {
    pub fn authorize(&self, token: &str) -> Result<()> {
        if token.len() != 64
            || self
                .token_hash
                .bytes()
                .zip(digest(token).bytes())
                .fold(0u8, |d, (a, b)| d | (a ^ b))
                != 0
            || self.token_hash.len() != 64
        {
            return Err("Invalid hand token.");
        }
        Ok(())
    }
    pub fn deal(&mut self) -> Result<()> {
        if self.revision > 0 || !self.player.is_empty() || self.outcome.is_some() {
            return Err("Already dealt.");
        }
        self.shoe = shuffle(&self.server_seed, &self.client_seed, self.rules.decks);
        for _ in 0..2 {
            self.player.push(self.shoe.pop().ok_or("Empty shoe.")?);
        }
        for _ in 0..2 {
            self.dealer.push(self.shoe.pop().ok_or("Empty shoe.")?);
        }
        self.revision = 1;
        Ok(())
    }
    pub fn play(&mut self, hit: bool, revision: u32, bet: u64) -> Result<()> {
        if self.revision == 0 || self.revision != revision || self.outcome.is_some() {
            return Err("Stale or unavailable hand.");
        }
        self.revision += 1;
        if hit {
            self.player.push(self.shoe.pop().ok_or("Empty shoe.")?);
        }
        let player = score(&self.player).0;
        if hit && player < 21 {
            return Ok(());
        }
        if player <= 21 {
            for _ in 0..self.shoe.len() {
                let (dealer, soft) = score(&self.dealer);
                if dealer > 17 || (dealer == 17 && !(self.rules.hit_soft_17 && soft)) {
                    break;
                }
                self.dealer.push(self.shoe.pop().ok_or("Empty shoe.")?);
            }
        }
        let dealer = score(&self.dealer).0;
        let result = if player > 21 || (dealer <= 21 && player < dealer) {
            "dealer_wins"
        } else if player == dealer {
            "push"
        } else {
            "player_wins"
        };
        self.outcome = Some(result.into());
        if result == "dealer_wins" {
            return Ok(());
        }
        let profit = if result == "push" {
            0
        } else if player == 21 && self.player.len() == 2 {
            self.rules.profit(bet)?
        } else {
            bet
        };
        self.rake = (u128::from(profit) * u128::from(self.rake_units) / 100_000_000) as u64;
        self.prize = bet + profit - self.rake;
        self.winnings = Transfer::Ready;
        if self.rake > 0 && self.rake_wallet.is_some() {
            self.commission = Transfer::Ready;
        }
        Ok(())
    }
    pub fn exposed(&self) -> Value {
        let done = self.outcome.is_some();
        let mut dealer = cards(&self.dealer);
        if !done && dealer.len() > 1 {
            dealer[1] = json!({"rank":"Hidden","suit":"Hidden"});
        }
        json!({"revision":self.revision,"player_hand":cards(&self.player),"dealer_hand":dealer,
            "player_score":score(&self.player).0, "dealer_score":done.then(||score(&self.dealer).0),
            "outcome":self.outcome, "server_seed_hash":digest(&self.server_seed),
            "server_seed":done.then_some(&self.server_seed),"client_seed":done.then_some(&self.client_seed),
            "payout_amount":self.prize,"payout_sent":self.winnings==Transfer::Paid})
    }
}

pub fn rake_units(input: &str) -> Result<u64> {
    let (a, b) = input.split_once('.').unwrap_or((input, ""));
    let invalid = "Rake must be 0 to 100 percent, up to 6 decimal places.";
    if a.is_empty()
        || a.len() > 3
        || b.len() > 6
        || !a.bytes().chain(b.bytes()).all(|n| n.is_ascii_digit())
    {
        return Err(invalid);
    }
    format!("{a}{b:0<6}")
        .parse::<u64>()
        .ok()
        .filter(|n| *n <= 100_000_000)
        .ok_or(invalid)
}

pub fn valid_address(s: &str) -> bool {
    let Some((name, domain)) = s.split_once('@') else {
        return false;
    };
    !name.is_empty()
        && name.len() <= 64
        && s.len() <= 254
        && name
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || b"._+-".contains(&b))
        && domain
            .rsplit_once('.')
            .is_some_and(|(_, t)| t.len() >= 2 && t.bytes().all(|c| c.is_ascii_alphabetic()))
        && domain.split('.').all(|label| {
            !label.is_empty()
                && label.len() <= 63
                && !label.starts_with('-')
                && !label.ends_with('-')
                && label
                    .bytes()
                    .all(|b| b.is_ascii_alphanumeric() || b == b'-')
        })
}

fn score(cards: &[u8]) -> (u16, bool) {
    let mut total = 0;
    let mut ace = false;
    for card in cards {
        let rank = card % 13;
        if rank == 12 {
            ace = true;
            total += 1;
        } else {
            total += u16::from((rank + 2).min(10));
        }
    }
    if ace && total <= 11 {
        (total + 10, true)
    } else {
        (total, false)
    }
}
fn cards(hand: &[u8]) -> Vec<Value> {
    hand.iter().map(|n|json!({"suit":(["H","D","C","S"][usize::from(n/13)]),"rank":(["2","3","4","5","6","7","8","9","10","J","Q","K","A"][usize::from(n%13)]),"value":score(&[*n]).0})).collect()
}

// Reproduce Python Random(int(SHA256(server + ':' + client), 16)).shuffle.
// The unpredictable 256-bit input comes from the host, never from MT19937.
fn shuffle(server: &str, client: &str, decks: u8) -> Vec<u8> {
    let hash = Sha256::digest(format!("{server}:{client}").as_bytes());
    let mut key: Vec<u32> = hash
        .rchunks_exact(4)
        .map(|p| u32::from_be_bytes([p[0], p[1], p[2], p[3]]))
        .collect();
    while key.len() > 1 && key.last() == Some(&0) {
        key.pop();
    }
    let mut mt = [0u32; 624];
    mt[0] = 19650218;
    for i in 1..624 {
        let x = mt[i - 1];
        mt[i] = (x ^ (x >> 30))
            .wrapping_mul(1812433253)
            .wrapping_add(i as u32);
    }
    let mut i = 1;
    for k in 0..1247 {
        let x = mt[i - 1];
        let mix = x ^ (x >> 30);
        let j = k % key.len();
        mt[i] = if k < 624 {
            (mt[i] ^ mix.wrapping_mul(1664525))
                .wrapping_add(key[j])
                .wrapping_add(j as u32)
        } else {
            (mt[i] ^ mix.wrapping_mul(1566083941)).wrapping_sub(i as u32)
        };
        i += 1;
        if i == 624 {
            mt[0] = mt[623];
            i = 1;
        }
    }
    mt[0] = 0x80000000;
    let mut index = 624;
    let mut shoe: Vec<u8> = (0..decks).flat_map(|_| 0..52).collect();
    for n in (2..=shoe.len()).rev() {
        let bits = n.ilog2() + 1;
        // Bound rejection sampling and fail closed by returning an empty deck.
        let mut accepted = false;
        for _ in 0..128 {
            if index == 624 {
                for j in 0..624 {
                    let y = (mt[j] & 0x80000000) | (mt[(j + 1) % 624] & 0x7fffffff);
                    mt[j] =
                        mt[(j + 397) % 624] ^ (y >> 1) ^ if y & 1 == 1 { 0x9908b0df } else { 0 };
                }
                index = 0;
            }
            let mut y = mt[index];
            index += 1;
            y ^= y >> 11;
            y ^= (y << 7) & 0x9d2c5680;
            y ^= (y << 15) & 0xefc60000;
            y ^= y >> 18;
            let position = (y >> (32 - bits)) as usize;
            if position < n {
                shoe.swap(n - 1, position);
                accepted = true;
                break;
            }
        }
        if !accepted {
            return vec![];
        }
    }
    shoe
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn python_vectors() {
        for (n, expected) in [
            (1, [31, 49, 13, 44, 29, 2, 0, 21, 18, 27]),
            (6, [13, 42, 15, 7, 31, 21, 2, 18, 44, 14]),
            (32, [14, 8, 31, 28, 20, 35, 10, 20, 20, 5]),
        ] {
            let cards = shuffle(&"ab".repeat(32), "test", n);
            assert_eq!(cards.len(), 52 * usize::from(n));
            assert_eq!(cards[cards.len() - 10..], expected);
        }
    }
    #[test]
    fn aces() {
        assert_eq!(score(&[12, 12, 3]), (17, true));
        assert_eq!(score(&[12, 12, 3, 8]), (17, false));
    }
}
