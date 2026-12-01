import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[Q0,Q1,Q2,Q3,Q4,Q5,Q6]='DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split(' ').map(c=>({e:'#'+c}));
const e=v=>v?.e,fin=x=>isFinite(x)?x:Q5;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
function P(s){const t=[...s.matchAll(TK)],rc=[];let i=0;
const o=v=>t[i]&&t[i][5]===v,b=(n,q)=>()=>{let a=n();while(t[i]&&q.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const r=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const[p,q]=x[3].replaceAll('$','').split(':').map(at),n=q?['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:['r',p[0],p[1]];rc.push(n);return n}if(x[4]){const w=x[4].toUpperCase(),a=[];if(o('(')){for(i++;!o(')');o(',')&&i++)a.push(c());i++;return['f',w,a]}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w]}const z=c();return++i,z};
const u=()=>(o('-')||o('+')?['u',t[i++][5],u()]:r()),pc=()=>{let a=u();for(;o('%');i++)a=['p',0,a];return a};
let c=pc;for(const q of['^','*/','+-','&','=<><=>='])c=b(c,q);return[c(),rc]}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?+v:(m=>m?+m[1]/100**!!m[2]:Q1)(NT.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:{TRUE:1,FALSE:0}[v.toUpperCase()]??Q1;
const K=v=>'nsb'.indexOf((typeof v)[0]);
const U=v=>({number:0,string:''})[typeof v]??!1;
const C=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=U(b);else if(b===null)b=U(a);const x=K(a),y=K(b);if(x!=y)return x-y;if(x==1){const s=a.toLowerCase(),t=b.toLowerCase();return(s>t)-(s<t)}return(a>b)-(a<b)};
const H=v=>e(v)?v:Math.trunc(v);
const D=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
const V=n=>new Date((n-25569)*864e5).toISOString().slice(0,10).split('-');
const G=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:0;
const L=(v,l,t)=>{let f=-1;for(const k in l){const x=l[k];if(K(x)!=K(v))continue;const o=C(x,v);if(!t){if(!o)return+k}else if(t>0?o<=0:o>=0)f=+k;else break}return f};
function S(t){
const A={};
for(const l of t.split('\n')){if(!l)continue;const[u,s]=l.split('\t'),[c,r]=at(u),x={c,r,f:u};if(s[0]=='=')[x.a,x.d]=P(s.slice(1));else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;A[r*32+c]=x}
const Y=Object.values(A).filter(x=>x.a),dp=new Map();
for(const f of Y){const o=new Set();for(const n of f.d){if(n[0]=='r'){const g=A[n[2]*32+n[1]];if(g&&g.a)o.add(g)}else for(const g of Y)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}dp.set(f,o)}
const ci=new Set();
for(const f of Y){const s=new Set([f]),q=[f];while(q.length){const v=q.pop();for(const w of dp.get(v)){if(w===f){ci.add(f);q.length=0;break}s.has(w)||(s.add(w),q.push(w))}}}
const g=(c,r)=>{const x=A[r*32+c];if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return Q6;return x.v??(x.v=y(x.a)??0)};
const cl=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(g(x,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=G(x);if(q){for(const v of cl(q)){if(e(v))return v;typeof v=='number'&&o.push(v)}}else{const v=N(y(x));if(e(v))return v;o.push(v)}}return o};
const Z=(a,f)=>{const x=nm(a);return e(x)?x:f(x)};
const J={
SUM:a=>Z(a,x=>fin(x.reduce((s,z)=>s+z,0))),
AVERAGE:a=>Z(a,x=>x.length?fin(x.reduce((s,z)=>s+z,0)/x.length):Q0),
MIN:a=>Z(a,x=>x.length?x.reduce((m,z)=>z<m?z:m):0),
MAX:a=>Z(a,x=>x.length?x.reduce((m,z)=>z>m?z:m):0),
COUNT:a=>{let n=0;for(const x of a){const q=G(x);if(q){for(const v of cl(q))n+=typeof v=='number'}else{const v=y(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!e(N(v))?1:0}}return n},
IF:a=>{if(a.length-2&&a.length-3)return Q1;const c=B(y(a[0]));if(e(c))return c;return c?y(a[1]):a[2]?y(a[2]):false},
VLOOKUP:a=>{if(a.length-3&&a.length-4)return Q1;const v=y(a[0]);if(e(v))return v;if(v===null)return Q4;const q=G(a[1]);if(!q)return Q1;const c=H(N(y(a[2])));if(e(c))return c;const p=a[3]?B(y(a[3])):true;if(e(p))return p;if(c<1)return Q1;if(c>q[2]-q[0]+1)return Q2;const k=L(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?Q4:g(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length-2&&a.length-3)return Q1;const q=G(a[0]);if(!q)return Q1;let r=H(N(y(a[1]))),c=1;if(e(r))return r;if(a[2]){c=H(N(y(a[2])));if(e(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return Q1;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return Q2;return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length-2&&a.length-3)return Q1;const v=y(a[0]);if(e(v))return v;if(v===null)return Q4;const q=G(a[1]);if(!q)return Q1;let t=1;if(a[2]){t=H(N(y(a[2])));if(e(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return Q4;const k=L(v,cl(q),t);return k<0?Q4:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=G(x);for(const v of q?cl(q):[y(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length-1)return Q1;const t=T(y(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length-3)return Q1;const p=a.map(x=>H(N(y(x))));if(p.some(e))return p.find(e);const[y2,m,d]=p;if(y2<1900||y2>9999)return Q5;const mo=y2*12+(m-1),yy=Math.floor(mo/12),s=D(yy,mo-yy*12+1,1)+(d-1);return s<61||s>2958465?Q5:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(a.length-1&&a.length-2)return Q1;const t=T(y(a[0]));if(e(t))return t;const n=a[1]?H(N(y(a[1]))):1;if(e(n))return n;if(n<0)return Q1;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(a.length-1)return Q1;let n=N(y(a[0]));if(e(n))return n;n=Math.floor(n);return n<61||n>2958465?Q5:+V(n)[k]}
function bn(o,a,b){if(o=='&'){const s=T(a),t=T(b);return e(s)?s:e(t)?t:s+t}if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const q=C(a,b);return o=='='?q==0:o=='<>'?q!=0:o=='<'?q<0:o=='>'?q>0:o=='<='?q<=0:q>=0}const x=N(a);if(e(x))return x;const z=N(b);if(e(z))return z;if(o=='^'){if(x==0)return z<0?Q0:z==0?Q5:0;const p=Math.pow(x,z);return p!=p?Q5:fin(p)}if(o=='/'&&z==0)return Q0;return fin(o=='+'?x+z:o=='-'?x-z:o=='*'?x*z:x/z)}
function y(n){switch(n[0]){case'l':return n[1];case'r':return g(n[1],n[2]);case'g':return Q1;case'n':return Q3;case'u':{const v=y(n[2]);if(n[1]=='+')return v;const x=N(v);return e(x)?x:-x||0}case'p':{const x=N(y(n[2]));return e(x)?x:x/100}case'f':{const f=J[n[1]];return f?f(n[2]):Q3}default:return bn(n[1],y(n[2]),y(n[3]))}}
const fm=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0);
return Y.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',S(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
