import {cp,mkdir,rm,writeFile,readFile,readdir} from 'node:fs/promises';
import {resolve,sep} from 'node:path';
const out=resolve('dist'),from=resolve('build/client');
await mkdir(out,{recursive:true});await cp(from,out,{recursive:true});
for(const path of ['index.html','missao/index.html','creditos/index.html'])await cp(resolve(from,'alunissagem',path),resolve(out,path));
const duplicate=resolve(out,'alunissagem');if(!duplicate.startsWith(out+sep))throw Error('Invalid output');await rm(duplicate,{recursive:true,force:true});
await writeFile(resolve(out,'404.html'),'<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Página não encontrada — Alunissagem</title><h1>Este quadro não está no arquivo.</h1><a href="/alunissagem/">Voltar às fotografias</a></html>');
// React Router emits root-relative build resources. Normalize this static
// export to the repository subpath; relative module imports stay unchanged.
async function prefix(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const path=resolve(dir,entry.name);if(entry.isDirectory())await prefix(path);else if(/\.(html|js|css|json)$/.test(entry.name)){const original=await readFile(path,'utf8');const updated=original.replace(/(["'`(])\/(assets|fonts)\//g,'$1/alunissagem/$2/');if(updated!==original)await writeFile(path,updated);}}}
await prefix(out);
