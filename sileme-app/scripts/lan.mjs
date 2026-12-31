import { build } from 'esbuild'
import { existsSync } from 'node:fs'
if(!existsSync('dist/index.html'))throw Error('请先执行 pnpm build:prod')
await build({entryPoints:['src/lan/server.ts'],bundle:true,platform:'node',format:'esm',packages:'external',
  alias:{'@':'./src'},outfile:'.lan/server.mjs',target:'node22'})
await import('../.lan/server.mjs')
