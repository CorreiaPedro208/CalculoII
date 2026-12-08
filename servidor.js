const http=require('http'),fs=require('fs'),path=require('path');
const PORT=8080,ROOT=__dirname,TYPES={'.html':'text/html; charset=utf-8','.md':'text/plain; charset=utf-8','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.png':'image/png'};
http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]);if(p==='/')p='/index.html';
 const f=path.join(ROOT,path.normalize(p));if(!f.startsWith(ROOT)){res.writeHead(403);return res.end();}
 fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('Nao encontrado');}res.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});res.end(d);});
}).listen(PORT,()=>console.log('Servidor rodando em http://localhost:'+PORT));
