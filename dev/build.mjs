import {compile} from '@vue/compiler-dom'
import {readFileSync, writeFileSync} from 'node:fs'

const read = path => readFileSync(path, 'utf8')
let source = ''
for (const name of ['admin', 'public']) {
  const {code} = compile(read('dev/templates/' + name + '.html'), {
    mode: 'function',
    prefixIdentifiers: true,
    hoistStatic: true
  })
  source += 'const ' + name + 'View = (()=>{\n' + code + '\n})()\n'
}
for (const name of ['admin', 'game', 'app'])
  source += read('dev/' + name + '.js') + '\n'
writeFileSync('static/app.js', source.trimEnd() + '\n')
