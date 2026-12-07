import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root=resolve('out');
const port=Number(process.env.PORT||3012);
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.otf':'font/otf','.ttf':'font/ttf','.txt':'text/plain'};
createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  let file=resolve(root,`.${decodeURIComponent(url.pathname)}`);
  if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end();return;}
  const info=await stat(file).catch(()=>null);
  if(info?.isDirectory())file=resolve(file,'index.html');
  const body=await readFile(file).catch(()=>null);
  if(!body){res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'}).end(await readFile(resolve(root,'404.html')).catch(()=>'Page not found'));return;}
  res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'});res.end(req.method==='HEAD'?undefined:body);
 }catch{res.writeHead(400).end('Bad request');}
}).listen(port,'127.0.0.1',()=>console.log(`QWEEN preview: http://localhost:${port}`));
