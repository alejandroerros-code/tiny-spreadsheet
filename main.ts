import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',Z=Date.UTC(1899,11,30);
const E=c=>({e:c}),K=v=>v&&typeof v==='object'&&typeof v.e==='string',J=x=>isFinite(x)?x:E('#NUM!');
const NT=/^\s*([+-]?\d+(?:\.\d+)?)\s*(%?)\s*$/;let m;
const N=v=>typeof v==='number'?v:v===null?0:K(v)?v:typeof v==='boolean'?+v:(m=NT.exec(v))?+m[1]/(m[2]?100:1):E('#VALUE!');
const W=v=>typeof v==='string'?v:v===null?'':K(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v==='boolean'?v:K(v)?v:v===null?false:typeof v==='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??E('#VALUE!');
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const Y=(a,b)=>{if(a===null)a=b===null?0:typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const T=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d?(?::\$?[A-Z]\$?[1-9]\d?)?)|([A-Z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(src){const ts=[];let q;T.lastIndex=0;while(T.lastIndex<src.length&&(q=T.exec(src)))ts.push(q);let i=0;const is=v=>ts[i]&&ts[i][5]===v;const bn=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a;};const pr=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1)];if(t[3]){const p=t[3].replaceAll('$','').split(':'),a=A(p[0]),b=p[1]?A(p[1]):a;return['g',a[0],a[1],b[0],b[1]];}if(t[4]){const w=t[4];if(is('(')){i++;const a=[cm()];while(is(',')){i++;a.push(cm());}i++;return['f',w,a];}return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['n',w];}const e=cm();i++;return e;};const un=()=>is('-')||is('+')?['u',ts[i++][5],un()]:pr();const pc=()=>{let a=un();while(is('%')){i++;a=['p',a];}return a;};const cm=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),'=<><=>=');return cm();}
function wb(text){
const cells=[],order=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={};if(s[0]==='='){x.f=P(s.slice(1));order.push([ref,c,r]);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:+s!==+s?s:+s;cells[r*32+c]=x;}
const cc=new Set();
const D=(x,t,sn)=>{let ok=false;const v=g=>{if(g&&g.f){if(g===t)ok=true;else if(!sn.has(g)){sn.add(g);ok=ok||D(g,t,sn);}}};const w=n=>{if(n[0]==='g'){for(let r=n[2];r<=n[4]&&!ok;r++)for(let c=n[1];c<=n[3]&&!ok;c++)v(cells[r*32+c]);}else if(n[0]==='b'){w(n[2]);w(n[3]);}else if(n[0]==='u'||n[0]==='p')w(n[1+(n[0]==='u')]);else if(n[0]==='f')for(const a of n[2])w(a);};w(x.f);return ok;};
for(const x of cells)if(x&&x.f&&D(x,x,new Set()))cc.add(x);
const vl=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return E('#CIRC!');return x.v??(x.v=ev(x.f)??0);};
const rc=n=>n[0]==='g'?n.slice(1):null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(vl(c,r));return o;};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of al(q)){if(K(v))return v;if(typeof v==='number')o.push(v);}}else{const v=N(ev(n));if(K(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||K(x)||K(v)||R(x)!==R(v))continue;const o=Y(x,v);if(t===0){if(o===0)return k;}else if(o<=0)f=k;}return f;};
const wh=v=>K(v)?v:v|0;
const ag=(a,k)=>{const x=ns(a);if(K(x))return x;if(k===1)return x.length?Math.min(...x):0;if(k===3)return x.length?Math.max(...x):0;let s=0;for(const v of x)s+=v;return k===2?x.length?J(s/x.length):E('#DIV/0!'):J(s);};
const H={
SUM:a=>ag(a,0),MIN:a=>ag(a,1),AVERAGE:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of al(q))if(typeof v==='number')n++;continue;}const v=ev(x);if(typeof v==='number'||typeof v==='boolean')n++;else if(typeof v==='string'&&!K(N(v)))n++;}return n;},
IF:a=>{const c=B(ev(a[0]));if(K(c))return c;if(c)return ev(a[1]);return ev(a[2]);},
VLOOKUP:a=>{const v=ev(a[0]);if(K(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');const co=wh(N(ev(a[2])));if(K(co))return co;const ap=a.length===4?B(ev(a[3])):true;if(K(ap))return ap;if(co>q[2]-q[0]+1)return E('#REF!');const k=lk(v,al([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return E('#N/A');return vl(q[0]+co-1,q[1]+k);},
INDEX:a=>{const q=rc(a[0]);if(!q)return E('#VALUE!');let rw=wh(N(ev(a[1])));if(K(rw))return rw;let co=1;if(a.length===3){co=wh(N(ev(a[2])));if(K(co))return co;}else if(q[1]===q[3]&&q[2]>q[0]){co=rw;rw=1;}if(rw<1)return E('#VALUE!');if(rw>q[3]-q[1]+1||co>q[2]-q[0]+1)return E('#REF!');return vl(q[0]+co-1,q[1]+rw-1);},
MATCH:a=>{const v=ev(a[0]);if(K(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length===3){t=wh(N(ev(a[2])));if(K(t))return t;t=Math.sign(t);}const k=lk(v,al(q),t);return k<0?E('#N/A'):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)]){const t=W(v);if(K(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=W(ev(a[0]));return K(t)?t:t.length;},
DATE:a=>{const p=a.map(x=>wh(N(ev(x))));for(const v of p)if(K(v))return v;const[y,mo,d]=p;if(y<1900||y>9999)return E('#NUM!');const s=(Date.UTC(y,mo-1,d)-Z)/864e5;return s<61||s>2958465?E('#NUM!'):s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const sd=(a,l)=>{const t=W(ev(a[0]));if(K(t))return t;const n=a.length===2?wh(N(ev(a[1]))):1;if(K(n))return n;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{const n=N(ev(a[0]));if(K(n))return n;return new Date(Z+n*864e5).toISOString().slice(0,10).split('-').map(Number)[k];};
const bn=(op,a,b)=>{if(op==='&'){const s=W(a);if(K(s))return s;const t=W(b);return K(t)?t:s+t;}if(op[0]==='='||op[0]==='<'||op[0]==='>'){if(K(a))return a;if(K(b))return b;const o=Y(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}const x=N(a);if(K(x))return x;const y=N(b);if(K(y))return y;if(op==='^'){if(x===0&&y===0)return E('#NUM!');if(x===0&&y<0)return E('#DIV/0!');const p=Math.pow(x,y);return Number.isNaN(p)?E('#NUM!'):J(p);}if(op==='/')return y===0?E('#DIV/0!'):J(x/y);return J(op==='+'?x+y:op==='-'?x-y:x*y);};
function ev(n){switch(n[0]){case 'l':return n[1];case 'g':return n[1]===n[3]&&n[2]===n[4]?vl(n[1],n[2]):E('#VALUE!');case 'n':return E('#NAME?');case 'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return K(x)?x:-x;}case 'p':{const x=N(ev(n[1]));return K(x)?x:x/100;}case 'f':{const f=H[n[1]];return f?f(n[2]):E('#NAME?');}default:return bn(n[1],ev(n[2]),ev(n[3]));}}
const fm=v=>K(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?v?'TRUE':'FALSE':''+v;
return order.map(([f,c,r])=>`${f}\t${fm(vl(c,r))}\n`).join('');
}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
