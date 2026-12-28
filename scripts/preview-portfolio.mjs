import { cp, mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, '.portfolio-preview');
await mkdir(output, { recursive: true });
const html = await readFile(resolve(root,'portfolio/index.html'),'utf8');
const css = await readFile(resolve(root,'static/files/portfolio/portfolio.css'),'utf8');
const paths = [...new Set([...html.matchAll(/(?:src|href)="(\/(?:images|files)\/[^"]+)"/g),...css.matchAll(/url\(['"]?(\/(?:images|files)\/[^)'"]+)/g)].map(m=>m[1]))];
for(const path of paths) {
 const source=resolve(root,path.startsWith('/images/')?'assets':'static','.'+path);
 const destination=resolve(output,'.'+path);
 await access(source);
 await mkdir(dirname(destination),{recursive:true});
 await cp(source,destination);
}
await writeFile(resolve(output,'index.html'),html);
console.log('Portfolio preview created:',output,'—',paths.length,'assets');
