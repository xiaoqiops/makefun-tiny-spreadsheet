import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',U=e.MAKEFUN_OUTPUT_DIR??'/output',u=Math.trunc;
const C={V:'#VALUE!',D:'#DIV/0!',R:'#REF!',N:'#NAME?',A:'#N/A',M:'#NUM!',G:'#CIRC!'};
const D=c=>{throw{e:c}};
const f=x=>isFinite(x)?x:D('M');
let s,p,n;const N=v=>v&&v.e?D(v.e):typeof v=='number'?v:v===null?0:typeof v=='boolean'?(v?1:0):(s=v.trim(),p=s.at(-1)=='%',p?s=s.slice(0,-1).trim():0,!/^[+-]?[\d.]+(e[+-]?\d+)?$/i.test(s)||(n=+s)!=n?D('V'):p?n/100:n);
const T=v=>typeof v=='string'?v:v===null?'':v&&v.e?D(v.e):typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:v&&v.e?D(v.e):v===null?false:typeof v=='number'?v!==0:{TRUE:1,FALSE:0}[v.toUpperCase()]??D('V');
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b)=>{a??=typeof b=='number'?0:typeof b=='string'?'':false;b??=typeof a=='number'?0:typeof a=='string'?'':false;const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);};
const L=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x===null||x.e||R(x)!==R(v))continue;const o=O(x,v);if(!t){if(!o)return k}else if(t*o<=0)f=k;else break;}return f;};
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const Z=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function Y(src,q){
const ts=[];let m,i=0;K.lastIndex=0;
while(K.lastIndex<src.length&&(m=K.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]==v;
const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a;};
const prim=()=>{
const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){const[p,w=p]=t[3].replace(/\$/g,'').split(':').map(Z),r=[Math.min(p[0],w[0]),Math.min(p[1],w[1]),Math.max(p[0],w[0]),Math.max(p[1],w[1])];q.push(r);return['g',r,p===w];}
if(t[4]){
const w=t[4].toUpperCase(),a=[];
if(!op('('))return['l',{TRUE:true,FALSE:false}[w]??{e:'N'}];
for(i++;!op(')');op(',')&&i++)a.push(c());
i++;
return['f',w,a];
}
const e=c();i++;return e;
};
const pct=()=>{let n=0;while(op('-')||op('+'))n^=ts[i++][5]=='-';let a=prim();for(;op('%');i++)a=['b','/',a,['l',100]];return n?['b','*',a,['l',-1]]:a;};
let c=pct;
for(const o of['^','*/','+-','&','=<> < > <= >='])c=bin(c,o);
return c();
}
function W(text){
const cells=new Map(),order=[];
for(const line of text.split('\n')){
if(!line)continue;
const[ref,s]=line.split('\t'),[c,r]=Z(ref),x={c,r};
if(s[0]=='='){const q=[];x.ast=Y(s.slice(1),q);if(q.some(([a,b,d,e])=>c>=a&&c<=d&&r>=b&&r<=e))x.z=1;order.push(ref);}
else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
cells.set(r*32+c,x);
}
const get=(c,r)=>{
const x=cells.get(r*32+c);
if(!x)return null;
if(x.z||x.b)return{e:'G'};
if(x.v==null){
x.b=1;
try{x.v=ev(x.ast);}catch(e){x.v=e.e?e:{e:'V'};}
x.b=0;
x.v??=0;
}
return x.v;
};
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o;};
const M=a=>{const o=[];for(const n of a)if(n[0]=='g')for(const v of A(n[1])){if(v&&v.e)return v;v===+v&&o.push(v);}else o.push(N(ev(n)));return o;};
const g=n=>n[0]=='g'?n[1]:D('V');
const j=(a,l,h)=>{if(a.length<l||a.length>h)D('V');};
const v0=a=>{const v=ev(a[0]);if(v==null)D('A');if(v.e)D(v.e);return v;};
const S=(a,d)=>{const x=M(a);if(x.e)return x;let s=0;for(const v of x)s+=v;return d?x.length?f(s/x.length):D('D'):f(s);};
const X=(a,h)=>{const x=M(a);if(x.e)return x;let m=x[0]??0;for(const v of x)if(h?v>m:v<m)m=v;return m;};
const sd=(a,l)=>{j(a,1,2);const t=T(ev(a[0])),n=a.length==2?u(N(ev(a[1]))):1;if(n<0)D('V');return l?t.slice(0,n):n?t.slice(-n):'';};
const P=(a,k)=>{j(a,1,1);const s=u(N(ev(a[0])));if(s<61||s>2958465)D('M');const d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const F={
SUM:a=>S(a,0),
AVERAGE:a=>S(a,1),
MIN:a=>X(a,0),
MAX:a=>X(a,1),
COUNT:a=>{let n=0;for(const x of a){if(x[0]=='g'){for(const v of A(x[1]))if(v===+v)n++;}else try{const v=ev(x);v!==null&&(N(v),n++);}catch{}}return n;},
IF:a=>{j(a,2,3);return B(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{j(a,3,4);const v=v0(a),q=g(a[1]),c=u(N(ev(a[2]))),p=a.length==4?B(ev(a[3])):true;if(c<1)D('V');if(c>q[2]-q[0]+1)D('R');const k=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)D('A');return get(q[0]+c-1,q[1]+k);},
INDEX:a=>{j(a,2,3);const q=g(a[0]);let r=u(N(ev(a[1]))),c=1;if(a.length==3)c=u(N(ev(a[2])));else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)D('V');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)D('R');return get(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{j(a,2,3);const v=v0(a),q=g(a[1]);let t=1;if(a.length==3)t=Math.sign(u(N(ev(a[2]))));if(q[1]!=q[3]&&q[0]!=q[2])D('A');const k=L(v,A(q),t);return k<0?D('A'):k+1;},
CONCAT:a=>{let s='';for(const n of a)for(const v of n[0]=='g'?A(n[1]):[ev(n)])s+=T(v);return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{j(a,1,1);return T(ev(a[0])).length;},
DATE:a=>{j(a,3,3);const[y,m,d]=a.map(n=>u(N(ev(n))));if(y<1900||y>9999)D('M');const s=Date.UTC(y,m-1,d)/864e5+25569|0;if(s<61||s>2958465)D('M');return s;},
YEAR:a=>P(a,0),
MONTH:a=>P(a,1),
DAY:a=>P(a,2),
};
function ev(n){
const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[2]?get(n[1][0],n[1][1]):D('V');
if(k=='f'){const f=F[n[1]];if(!f)D('N');return f(n[2]);}
const a=ev(n[2]),b=n[3],op=n[1];
if(op=='&')return T(a)+T(ev(b));
if('=<>'.includes(op[0])){
if(a&&a.e)return a;
const c=ev(b);
if(c&&c.e)return c;
const o=O(a,c);
return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
}
const p=N(a),q=N(ev(b));
if(op=='^'){
if(!p&&!q)D('M');
if(!p&&q<0)D('D');
return f(p**q);
}
return op=='/'?q?f(p/q):D('D'):f(op=='+'?p+q:op=='-'?p-q:p*q);
}
return order.map(ref=>{
const[c,r]=Z(ref),v=get(c,r);
return`${ref}\t${v&&v.e?C[v.e]:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v}\n`;
}).join('');
}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(U+'/'+id,{recursive:true});fs.writeFileSync(U+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
