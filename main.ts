import fs from'node:fs';
const E=c=>({e:c}),X=v=>v&&v.e;
const TH=c=>{throw E(c);},VE='#VALUE!',NU='#NUM!';
const AR=(a,i,j)=>{if(a.length<i||a.length>j)TH(VE);};
const N=v=>{
if(typeof v!='string')return v===null?0:+v;
v=v.trim();
if(!/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/.test(v))TH(VE);
return Number(v.replace('%',''))/(v.endsWith('%')?100:1);
};
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v===null?false:(v=v.toLowerCase())=='true'?true:v=='false'?false:TH(VE);
const C=(a,b)=>{
const t=v=>v===null?3:typeof v=='number'?0:typeof v=='string'?1:2;
if(a===null)a=b===null?0:[0,'',false][t(b)];
if(b===null)b=[0,'',false][t(a)];
const x=t(a),y=t(b);
if(x!=y)return x-y;
if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}
return Math.sign(a-b);
};
let RF;
function P(f){
RF=[];
const T=f.match(/"([^"]|"")*"|[A-Za-z]+|\d*\.?\d+|<>|<=|>=|[()&,+\-*/^%<>=:]/g)||[];
let p=0;
const pk=()=>T[p],nx=()=>T[p++];
const BP={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1};
function prim(){
const t=nx();
if(t===undefined)return[4,''];
if(t[0]=='"')return[1,t.slice(1,-1).replace(/""/g,'"')];
if(t[0]>='0'&&t[0]<='9'||t[0]=='.')return[0,+t];
if(t=='('){const e=pr(1);nx();return e;}
if(/[A-Za-z]/.test(t[0])){
const nm=t.toUpperCase(),u=pk();
if(/^\d+$/.test(u)&&nm.length==1){
const r=+u;
if(r>=1&&r<=999){
nx();
const c=nm.charCodeAt(0)-64;
RF.push(K(c,r));
if(pk()==':'){
nx();
const w=prim();
if(w[0]==2&&w.length==3){
const nd=[2,c,r,w[1],w[2]];
RF.push(...L(nd));
return nd;
}
}
return[2,c,r];
}
}
if(nm=='TRUE'||nm=='FALSE')return[3,nm=='TRUE'];
if(pk()=='('){
nx();
const a=[];
while(pk()&&pk()!=')'){a.push(pr(1));if(pk()==',')nx();}
nx();
return[7,nm,a];
}
return[4,nm];
}
return[4,''];
}
function pr(m){
let l;
const t=pk();
if(t=='-'||t=='+'){nx();const e=pr(6);l=t=='-'?[8,e]:e;}
else l=prim();
for(;;){
if(pk()=='%'){nx();l=[9,l];continue;}
const o=pk(),p=BP[o];
if(!(p>=m))break;
nx();
l=[10,o,l,pr(p+1)];
}
return l;
}
return pr(1);
}
let G=new Map(),Y=new Set();
const K=(c,r)=>c*1000+r,Z=Math.trunc,DB=Date.UTC(1899,11,30);
const R=t=>t.length==3?[t[1],t[2],t[1],t[2]]:[Math.min(t[1],t[3]),Math.min(t[2],t[4]),Math.max(t[1],t[3]),Math.max(t[2],t[4])];
const L=t=>{const q=R(t),o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(K(c,r));return o;};
const D=()=>{
const vs=(k,t,s)=>{
for(const y of G.get(k)?.[2]||[]){
if(y===t){Y.add(t);return 1;}
if(s.has(y))continue;
s.add(y);
if(vs(y,t,s))return 1;
}
return 0;
};
for(const k of G.keys())vs(k,k,new Set());
};
const S=k=>{const c=G.get(k);if(!c)return null;if(c.length<5)c[4]=Y.has(k)?E('#CIRC!'):c[0]===null?c[1]:(()=>{try{return V(c[0]);}catch(e){return e;}})();return c[4];};
const VD=[n=>n[1],n=>n[1],n=>{if(n.length!=3)TH(VE);const v=S(K(n[1],n[2]));if(X(v))throw v;return v;},n=>n[1],n=>TH('#NAME?'),0,0,n=>{const f=FN[n[1]];if(!f)TH('#NAME?');return f(n[2]);},n=>-N(V(n[1]))||0,n=>N(V(n[1]))/100,n=>O(n[1],n[2],n[3])];
const V=n=>VD[n[0]](n);
const O=(o,l,r)=>{
const a=V(l),b=V(r);
if(o=='&')return T(a)+T(b);
if('=<>'.includes(o[0])){const c=C(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
const x=N(a),y=N(b);
let z=o=='/'?(y==0?TH('#DIV/0!'):x/y):o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:0;
if(o=='^'){z=Math.pow(x,y);if(x==0&&y<=0)TH(y==0?NU:'#DIV/0!');if(isNaN(z))TH(NU);}
if(!isFinite(z))TH(NU);
return z;
};
const A=(a,m)=>{
AR(a,1,1e9);
let s=0,n=0,mn=1/0,mx=-1/0;
const ad=v=>{if(typeof v=='number'){s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v;}};
for(const x of a){
if(x[0]==2){for(const k of L(x)){const v=S(k);if(X(v)){if(m=='T')continue;throw v;}ad(v);}}
else{try{const v=V(x);if(m=='T'){if(v!==null){N(v);n++;}}else ad(N(v));}catch(e){if(m!='T')throw e;}}
}
if(m=='T')return n;
if(m=='N')return n?mn:0;
if(m=='X')return n?mx:0;
if(m=='M'){if(!isFinite(s))TH(NU);return s;}
if(!n)TH('#DIV/0!');
const z=s/n;if(!isFinite(z))TH(NU);return z;
};
const J=a=>{AR(a,1,1e9);let o='';for(const x of a){if(x[0]==2){for(const k of L(x)){const v=S(k);if(X(v))throw v;o+=T(v);}}else o+=T(V(x));}return o;};
const LK=(v,vs,ty)=>{let f=-1;for(let i=0;i<vs.length;i++){const cv=vs[i];if(cv==null||X(cv)||typeof cv!==typeof v)continue;const c=C(cv,v);if(!ty){if(!c)return i;}else{if(c*ty>0)break;f=i;}}return f;};
const VR=a=>{const v=V(a[0]);if(v===null)TH('#N/A');const t=a[1];if(t[0]!=2)TH(VE);return[v,R(t)];};
const U=a=>{
AR(a,3,4);
const[v,q]=VR(a);
const cn=Z(N(V(a[2]))),ap=a[3]?B(V(a[3])):true;
const w=q[2]-q[0]+1;
if(cn<1)TH(VE);
if(cn>w)TH('#REF!');
const col=L([2,q[0],q[1],q[0],q[3]]).map(S);
const f=LK(v,col,ap?1:0);
if(f<0)TH('#N/A');
return S(K(q[0]+cn-1,q[1]+f));
};
const I=a=>{
AR(a,2,3);
const t=a[0];
if(t[0]!=2)TH(VE);
const q=R(t),w=q[2]-q[0]+1,h=q[3]-q[1]+1;
let rn=Z(N(V(a[1]))),cn;
if(a.length==2&&h==1&&w>1){cn=rn;rn=1;}
else cn=a.length==2?1:Z(N(V(a[2])));
if(rn<1||cn<1)TH(VE);
if(rn>h||cn>w)TH('#REF!');
return S(K(q[0]+cn-1,q[1]+rn-1));
};
const M=a=>{
AR(a,2,3);
const[v,q]=VR(a);
const ty=a[2]?Math.sign(Z(N(V(a[2])))):1;
if(q[3]>q[1]&&q[2]>q[0])TH('#N/A');
const vs=L(a[1]).map(S);
const f=LK(v,vs,ty);
if(f<0)TH('#N/A');
return f+1;
};
const Q=(d,a)=>{AR(a,1,2);const s=T(V(a[0]));let n=1;if(a[1])n=Z(N(V(a[1])));if(n<0)TH(VE);return d=='L'?s.slice(0,n):n==0?'':s.slice(-n);};
const DA=a=>{AR(a,3,3);const[y,m,d]=a.map(x=>Z(N(V(x))));if(y<1900||y>9999)TH(NU);const ms=Date.UTC(y,m-1,d),s=Math.round((ms-DB)/864e5);if(!(s>=61&&s<=2958465))TH(NU);return s;};
const YM=(d,a)=>{AR(a,1,1);let n=Z(N(V(a[0])));if(n<61||n>2958465)TH(NU);const t=new Date(DB+n*864e5);return d=='Y'?t.getUTCFullYear():d=='M'?t.getUTCMonth()+1:t.getUTCDate();};
const FN={
CONCAT:a=>J(a),
IF:a=>{AR(a,2,3);return B(V(a[0]))?V(a[1]):a[2]?V(a[2]):false;},
VLOOKUP:U,INDEX:I,MATCH:M,
LEFT:a=>Q('L',a),RIGHT:a=>Q('R',a),
LEN:a=>{AR(a,1,1);return T(V(a[0])).length;},
DATE:DA,YEAR:a=>YM('Y',a),MONTH:a=>YM('M',a),DAY:a=>YM('D',a)};
for(const n of['SUM','AVERAGE','MIN','MAX','COUNT'])FN[n]=a=>A(a,n.slice(-1));
const{MAKEFUN_INPUT_DIR:IN,MAKEFUN_OUTPUT_DIR:OUT}=process.env;
for(const id of fs.readdirSync(IN)){
const ls=fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8').split(/\r?\n/);
G=new Map();Y=new Set();
for(const ln of ls){
if(!ln)continue;
const t=ln.indexOf('\t');
if(t<0)continue;
const ref=ln.slice(0,t),ct=ln.slice(t+1),k=(ref.charCodeAt(0)-64)*1000+ +ref.slice(1);
const cl=[null,null,[],ref];
if(ct[0]=='='){cl[0]=P(ct.slice(1));cl[2]=RF;}
else cl[1]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
G.set(k,cl);
}
D();
const o=[];
for(const[k,cl]of G){if(cl[0]){const v=S(k);o.push(cl[3]+'\t'+(v===null?'0':X(v)?v.e||VE:v===true?'TRUE':v===false?'FALSE':JSON.stringify(v)));}}
fs.mkdirSync(OUT+'/'+id,{recursive:true});
fs.writeFileSync(OUT+'/'+id+'/values.txt',o.length?o.join('\n')+'\n':'');
}
