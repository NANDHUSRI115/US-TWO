import http from 'node:http';
import { randomBytes, randomInt } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { decks, modes, local } from './content.js';
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const token=()=>randomBytes(32).toString('base64url');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const error=(status,message)=>Object.assign(new Error(message),{status});
const need=(v,status,msg)=>{if(!v)throw error(status,msg);};
const text=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
const assets={'/':['index.html','text/html; charset=utf-8'],'/app.js':['app.js','text/javascript; charset=utf-8'],'/style.css':['style.css','text/css; charset=utf-8'],'/mark.svg':['mark.svg','image/svg+xml']};
export function createApp({ttl=Number(process.env.ROOM_TTL_MINUTES||120)*60000}={}){
 const rooms=new Map(),sessions=new Map(),limits=new Map();
 const now=()=>Date.now();
 function close(r){rooms.delete(r.code);r.players.forEach(p=>sessions.delete(p.token));}
 function sweep(){for(const r of rooms.values())if(now()-r.activity>ttl)close(r);for(const [k,v] of limits)if(now()-v.start>60000)limits.delete(k);}
 const interval=setInterval(sweep,30000);interval.unref();
 function rate(req,kind,max){const ip=(req.headers['x-forwarded-for']||req.socket.remoteAddress||'unknown').split(',').at(-1).trim();const k=ip+':'+kind;let v=limits.get(k);if(!v||now()-v.start>60000){v={start:now(),count:0};limits.set(k,v);}need(++v.count<=max,429,'Too many attempts. Try again in a minute.');}
 function makePlayer(name){return {name,token:token(),seen:now()};}
 function nameOf(v){const n=text(v,24);need(n.length>0,400,'Enter your name.');return n;}
 function auth(req){const key=(req.headers.authorization||'').replace(/^Bearer /,'');const r=sessions.get(key);need(r&&rooms.has(r.code),401,'Your room has expired or closed. Create a new room.');const i=r.players.findIndex(p=>p.token===key);need(i>=0,401,'Invalid session.');return {r,i};}
 function round(mode,item){const order=mode==='battle'?shuffle(item.o.map((_,i)=>i)):item.o.map((_,i)=>i);return {id:token().slice(0,16),mode,item,order,answers:[null,null],choice:null,spun:false,phase:'answer',points:[0,0]};}
 function start(r,mode,count){const kinds=mode==='surprise'?shuffle(modes.filter(m=>m!=='surprise')).slice(0,count):Array(count).fill(mode);const pools=Object.fromEntries(Object.entries(decks).map(([m,d])=>[m,shuffle(d)]));r.game={mode,rounds:kinds.map(m=>round(m,pools[m].pop())),index:0,scores:[0,0],matches:0,matchedRounds:0,finished:false};}
 function reveal(g,q){if(!q.answers.every(a=>a!==null))return;const a=q.answers;let p=[0,0];if(q.mode==='battle')p=a.map(x=>x===q.order.indexOf(0)?10:0);if(['know','secret'].includes(q.mode)){g.matchedRounds++;if(a[0]!=='pass'&&a[0]===a[1]){p=[10,10];g.matches++;}}if(['truth','flirty','date','wheel'].includes(q.mode))p=a.map(x=>x==='done'?5:0);q.points=p;g.scores=g.scores.map((x,i)=>x+p[i]);q.phase='reveal';}
 function state(r,i){const g=r.game,q=g?.rounds[g.index],l=r.lang;return {code:r.code,you:i,lang:l,players:r.players.map(p=>({name:p.name,online:now()-p.seen<16000})),game:g&&{mode:g.mode,index:g.index,total:g.rounds.length,scores:g.scores,matches:g.matches,matchedRounds:g.matchedRounds,finished:g.finished,round:{id:q.id,mode:q.mode,phase:q.phase,turn:g.index%2,choice:q.choice,spun:q.spun,prompt:(q.mode==='wheel'&&!q.spun)||(q.mode==='truth'&&q.choice!=='truth')?null:local(q.item.q,l),dare:q.mode==='truth'&&q.choice==='dare'?local(q.item.o[0],l):null,options:['know','secret','battle'].includes(q.mode)?q.order.map(j=>local(q.item.o[j],l)):[],submitted:q.answers.map(a=>a!==null),own:q.answers[i],answers:q.phase==='reveal'?q.answers:undefined,points:q.phase==='reveal'?q.points:undefined,correct:q.mode==='battle'&&q.phase==='reveal'?q.order.indexOf(0):undefined}}};}
 function action(r,i,b){const host=i===0,g=r.game,q=g?.rounds[g.index];if(b.action==='leave'){close(r);return {left:true};}if(b.action==='language'){need(host&&!g,403,'Only the host can change language in the lobby.');need([0,1,2].includes(b.lang),400,'Invalid language.');r.lang=b.lang;}
 else if(b.action==='start'){need(host&&r.players.length===2&&!g,409,'Both players must be connected and in the lobby.');need(r.players.every(p=>now()-p.seen<16000),409,'Wait for your partner to reconnect.');need(modes.includes(b.mode)&&[3,5].includes(b.count),400,'Invalid game settings.');start(r,b.mode,b.count);}
 else if(b.action==='lobby'){need(host&&g,403,'Only the host can return to the lobby.');r.game=null;}
 else {need(g&&!g.finished&&b.round===q.id,409,'This round has changed.');if(b.action==='next'){need(host&&q.phase==='reveal',409,'Wait for both answers.');if(g.index===g.rounds.length-1)g.finished=true;else g.index++;}
 else {need(q.phase==='answer',409,'This round is already revealed.');if(b.action==='choose'){need(q.mode==='truth'&&i===g.index%2&&!q.choice&&['truth','dare','pass'].includes(b.choice),400,'Invalid truth or dare choice.');q.choice=b.choice;if(b.choice==='pass'){q.answers=[ 'pass','pass'];reveal(g,q);}}
 else if(b.action==='spin'){need(q.mode==='wheel'&&host&&!q.spun,400,'Only the host can spin once.');q.spun=true;}
 else if(b.action==='answer'){need(q.answers[i]===null,409,'You have already locked your answer.');let a=b.answer;if(q.mode==='truth')need(q.choice&&q.choice!=='pass',409,'Choose truth or dare first.');if(q.mode==='wheel')need(q.spun,409,'Spin the wheel first.');if(['know','secret','battle'].includes(q.mode))need(a==='pass'||(Number.isInteger(a)&&a>=0&&a<q.order.length),400,'Invalid answer.');else if(q.mode==='deep'){need(typeof a==='string'&&a.trim().length>0&&a.trim().length<=280,400,'Enter a response (up to 280 characters).');a=a.trim();}else need(['done','pass'].includes(a),400,'Invalid response.');q.answers[i]=a;reveal(g,q);}
 else throw error(400,'Unknown action.');}}
 r.activity=now();return state(r,i);}
 async function body(req){need((req.headers['content-type']||'').startsWith('application/json'),415,'JSON required.');let bytes=0,parts=[];for await(const chunk of req){bytes+=chunk.length;need(bytes<=4096,413,'Request too large.');parts.push(chunk);}try{const b=JSON.parse(Buffer.concat(parts));need(b&&typeof b==='object'&&!Array.isArray(b),400,'Invalid request.');return b;}catch{throw error(400,'Invalid JSON.');}}
 const server=http.createServer(async(req,res)=>{res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Frame-Options','DENY');res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");const json=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data));};
 try {const path=new URL(req.url,'http://localhost').pathname;if(req.method==='GET'&&path==='/health')return json(200,{ok:true});if(req.method==='GET'&&assets[path]){const [file,mime]=assets[path];const data=await readFile(new URL('../public/'+file,import.meta.url));res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-cache'});return res.end(data);}
 if(!path.startsWith('/api/'))throw error(404,'Not found.');sweep();
 if(req.method==='POST'&&['/api/create','/api/join'].includes(path)){rate(req,'entry',25);const b=await body(req),name=nameOf(b.name);let r,p=makePlayer(name),i;if(path.endsWith('create')){need(rooms.size<1000,503,'All rooms are busy. Try again later.');let code;do{code=Array.from({length:6},()=>alphabet[randomInt(alphabet.length)]).join('');}while(rooms.has(code));r={code,players:[p],lang:[0,1,2].includes(b.lang)?b.lang:0,activity:now(),game:null};rooms.set(code,r);i=0;}else{const code=text(b.code,20).toUpperCase();r=rooms.get(code);need(r,404,'Invalid or expired room code.');need(r.players.length===1,409,'This private room is full.');r.players.push(p);r.activity=now();i=1;}sessions.set(p.token,r);return json(200,{token:p.token,state:state(r,i)});}
 const {r,i}=auth(req);r.players[i].seen=now();if(req.method==='GET'&&path==='/api/state')return json(200,state(r,i));if(req.method==='POST'&&path==='/api/action'){rate(req,'action',180);const b=await body(req);return json(200,action(r,i,b));}throw error(404,'Not found.');
 }catch(e){if(!res.headersSent)json(e.status||500,{error:e.status?e.message:'Something went wrong. Try again.'});if(!e.status)console.error(e);}});
 server.on('close',()=>clearInterval(interval));return server;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1]){const port=Number(process.env.PORT||3000);createApp().listen(port,'0.0.0.0',()=>console.log(`US TWO listening on ${port}`));}
