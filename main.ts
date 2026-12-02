const s=require('fs'),$=v=>typeof v;
const{MAKEFUN_INPUT_DIR:A='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E='#VALUE!',R=/^([+-]?\d*\.?\d+([eE][+-]?\d+)?)(%)?$/,B0=-2209161600000,u='#NUM!',Q=x=>isFinite(x)?x:(()=>{throw u})(),z=(a,l,h)=>{if(a.length<l||a.length>h)throw E},y='#N/A',w='#DIV/0!',k=(a,b)=>a-b;
const N=v=>{if($(v)[0]!='s')return+v||0;let m=R.exec(v.trim());if(!m)throw E;return m[3]?m[1]/100:+m[1]};
const T=v=>v==null?'':$(v)[0]=='s'?v:$(v)[0]=='n'?+v.toPrecision(15)+'':v?'TRUE':'FALSE';
const U=v=>{if($(v)[0]!='s')return!!v;let t=v.toLowerCase();return{'true':!0,'false':!1}[t]??(()=>{throw E})()};
const K=s=>{let t=[],m,x,r=/\s|(\d*\.?\d+)|"((?:""|[^"])*)"|(\$?\w\$?\d+)|(\w+)|(<=|>=|<>|[=<>&+*/^%(),:-])/g,h=[v=>['n',+v],v=>['s',v.replace(/""/g,'"')],v=>(x=v.replace(/\$/g,''),['r',x.charCodeAt()-65,+x.slice(1)]),v=>['w',v.toUpperCase()],v=>['o',v]];while(m=r.exec(s)){for(let i=1;i<6;i++)if(m[i]!=null){t.push(h[i-1](m[i]));break}}return t};
const B='= <> < > <= >= & + - * / ^'.split(' ');
const S=s=>{let T=K(s),p=0,t;const n=()=>T[p++],o=x=>(t=T[p])&&t[0]=='o'&&t[1]==x;
const pr=()=>{let t=n();if(!t)return'w';if('ns'.includes(t[0]))return t;if(t[0]=='o'&&t[1]=='('){let e=ex(0);return n(),e}if(t[0]=='r')return o(':')?(n(),['g',t,n()]):t;if(t[0]!='w')return'w';if(o('(')){n();let a=[];while(!o(')'))a.push(ex(0)),o(',')&&n();n();return['c',t[1],a]}return/^(TRUE|FALSE)$/.test(t[1])?['b',t[1][0]=='T']:'w'};
const un=()=>{if(o('-')||o('+'))return['u',n()[1],un()];let e=pr();while(o('%'))n(),e=['p',e];return e};
const ex=m=>{let l=un();for(;;){let q=(t=T[p])&&t[0]=='o'?B.indexOf(t[1]):-1;if(q<0)break;let w=+'111111233445'[q];if(w<m)break;p++;l=['o',t[1],l,ex(w+1)]}return l};
return ex(0)};
let Z,M,X,o;
const C=(a,b)=>{let d=v=>$(v)[0]=='n'?0:$(v)[0]=='s'?'':!1;if(a==null)a=d(b);if(b==null)b=d(a);let r=v=>'nsb'.indexOf($(v)[0]),x=r(a),y=r(b);if(x!=y)return x<y?-1:1;if(!x)return a<b?-1:a>b?1:0;if(x==1){a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}return a==b?0:a?1:-1};
const L=(v,cs,ty)=>{let b=-1;for(let i=0;i<cs.length;i++){let c=cs[i];if($(c)!=$(v))continue;let d=C(c,v);if(!ty){if(!d)return i}else if(d*ty<=0)b=i;else break}return b};
const G=a=>{let x=a[1],y=a[2],q=[x[1],y[1]].sort(k),w=[x[2],y[2]].sort(k);return a[0]=='r'?[x,y,x,y]:[q[0],w[0],q[1],w[1]]};
const V=(c,r)=>{try{return g(c,r)}catch(e){return['e',e]}};
const g=(c,r)=>{let l=Z[c+','+r];return l?'v'in l?l.v:W(c+','+r,l):null};
const W=(k,l)=>{let m=M[k];if(m){if(m[0]=='e')throw m[1];return m[1]}if(X[k]){M[k]=['e','#CIRC!'];throw'#CIRC!'}try{let v=Y(l.f);return M[k]=['v',v],v}catch(e){throw M[k]=['e',e],e}};
const Y=n=>{switch(n[0]){case 'n':case 's':case 'b':return n[1];case 'w':throw'#NAME?';case 'r':return g(n[1],n[2]);case 'g':throw E;case 'p':return Q(N(Y(n[1]))/100);case 'u':{let v=Y(n[2]);return n[1]=='-'?Q(-N(v)):v}case 'o':return P(n);case 'c':return f(n)}};
const P=n=>{let a=Y(n[2]),b=Y(n[3]),o=n[1];if(o=='&')return T(a)+T(b);let q=B.indexOf(o);if(q<6&&~q){let c=C(a,b);return[!c,!!c,c<0,c>0,c<1,c>-1][q]}let x=N(a),y=N(b);if(o<'/')return Q(o=='+'?x+y:o=='-'?x-y:x*y);if(o=='/'){if(!y)throw w;return Q(x/y)}if(!x){if(!y)throw u;if(y<0)throw w}let r=x**y;if(r!=r)throw u;return Q(r)};
const I=a=>Math.trunc(N(Y(a)));
const D=a=>{if(!'rg'.includes(a[0]))throw E;return G(a)};
const h=(q,e)=>{let s=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=e;c++)s.push(V(c,r));return s};
const J=(v,q,t,e)=>{let i=L(v,h(q,e),t);if(i<0)throw y;return i};
const f=n=>{let[,d,A]=n,[a,b,c,e]=A;
if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(d)){if(!A.length)throw E;let ns=[],tx='';for(let a of A){if('rg'.includes(a[0])){let q=G(a);for(let v of h(q,q[2])){if(v&&$(v)[0]=='o'){if(d=='COUNT')continue;throw v[1]}if(d=='CONCAT')tx+=T(v);else if($(v)[0]=='n')ns.push(d=='COUNT'?1:v)}}else if(d=='COUNT'){try{let v=Y(a),t=$(v)[0];if('nb'.includes(t)||t=='s'&&R.test(v.trim()))ns.push(1)}catch{}}else if(d=='CONCAT')tx+=T(Y(a));else ns.push(N(Y(a)))}if(d.length==6)return tx;if(d.length==5)return ns.length;if(d[0]=='S'||d[0]=='A'){let s=Q(ns.reduce((a,b)=>a+b,0));if(d=='SUM')return s;if(!ns.length)throw w;return Q(s/ns.length)}return ns.length?Q(Math[d=='MIN'?'min':'max'](...ns)):0}
if(d=='IF')return z(A,2,3),U(Y(a))?Y(b):c?Y(c):false
if(d[0]=='V'){z(A,3,4);let v=Y(a);if(v==null)throw y;let q=D(b),col=I(c),ap=e?U(Y(e)):!0;if(col<1)throw E;if(col>q[2]-q[0]+1)throw'#REF!';return g(q[0]+col-1,q[1]+J(v,q,+ap,q[0]))}
if(d[0]=='I'){z(A,2,3);let q=D(a),h=q[3]-q[1]+1,w=q[2]-q[0]+1,rw=I(b),cl=c?I(c):1;if(!c&&h==1&&w>1){cl=rw;rw=1}if(rw<1||cl<1)throw E;if(rw>h||cl>w)throw'#REF!';return g(q[0]+cl-1,q[1]+rw-1)}
if(d=='MATCH'){z(A,2,3);let v=Y(a);if(v==null)throw y;let q=D(b),ty=c?Math.sign(I(c)):1,h=q[3]-q[1]+1,w=q[2]-q[0]+1;if(h>1&&w>1)throw y;return J(v,q,ty,q[2])+1}
if(d=='LEFT'||d=='RIGHT'){z(A,1,2);let s=T(Y(a)),nn=b?I(b):1;if(nn<0)throw E;return d=='LEFT'?s.slice(0,nn):s.slice(s.length-nn)}
if(d=='LEN')return z(A,1,1),T(Y(a)).length
if(d=='DATE'){z(A,3,3);let y=I(a),m=I(b),t=I(c);if(y<1900|y>9999)throw u;let s=(Date.UTC(y,m-1,t)-B0)/864e5;if(s<61|s>2958465)throw u;return s}
if('YMD'.includes(d[0])){z(A,1,1);let s=I(a);if(s<61|s>2958465)throw u;let t=new Date(B0+s*864e5);return t['getUTC'+(d=='YEAR'?'FullYear':d=='MONTH'?'Month':'Date')]() +(d=='MONTH')}
throw'#NAME?'}
const j=(n,o)=>{let t=n[0];if(t=='r')o.push(n[1]+','+n[2]);else if(t=='g'){let q=G(n);for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(c+','+r)}else if(t=='c')for(let a of n[2])j(a,o);else if(t=='o'||t=='u'||t=='p'){j(n[2]||n[1],o);if(t=='o')j(n[3],o)}};
const H=k=>{let q=[],z=Z[k];if(z&&z.f)j(z.f,q);return q};
for(let i=0;++i<11;){let id='i'+('00'+i).slice(-3),txt=s.readFileSync(A+'/'+id+'/workbook.txt','utf8');Z={},M={},X={},o=[];for(let ln of txt.split(/\r?\n/)){let[rf,cn]=ln.split('\t');if(cn==null)continue;let co=rf.charCodeAt()-65,rw=+rf.slice(1),k=co+','+rw;if(cn[0]=='='){Z[k]={f:S(cn.slice(1))};o.push([rf,co,rw])}else Z[k]={v:cn[0]=="'"?cn.slice(1):cn=='TRUE'?!0:cn=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(cn)?+cn:cn}}for(let k in Z){let t=[k],st=H(k);while(st.length){let x=st.pop();if(x==k){X[k]=1;break}if(!t.includes(x))st.push(...H(x)),t.push(x)}}let out='';for(let x of o){let v=V(x[1],x[2]);out+=`${x[0]}\t${v==null?'0':$(v)[0]=='o'?v[1]:$(v)[0]=='b'?v?'TRUE':'FALSE':JSON.stringify(v)}\n`}s.mkdirSync(O+'/'+id,{recursive:!0});s.writeFileSync(O+'/'+id+'/values.txt',out)}
