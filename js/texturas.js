/* Texturas procedurais (geradas por código, sem imagens) e materiais dos astros: Terra, Lua e Marte. */
window.Texturas=(function(){
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
function hash3(x,y,z,s){let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,1440662683)^Math.imul(s+1,2246822519);h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return (h>>>0)/4294967295;}
function noise3(x,y,z,s){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=x-xi,yf=y-yi,zf=z-zi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),w=zf*zf*(3-2*zf);
 const L=(a,b,t)=>a+(b-a)*t,c=(i,j,k)=>hash3(xi+i,yi+j,zi+k,s);
 return L(L(L(c(0,0,0),c(1,0,0),u),L(c(0,1,0),c(1,1,0),u),v),L(L(c(0,0,1),c(1,0,1),u),L(c(0,1,1),c(1,1,1),u),v),w);}
function fbm(x,y,z,o,s){let a=.5,t=0,f=1,n=0;for(let i=0;i<o;i++){t+=a*noise3(x*f,y*f,z*f,s+i*7);n+=a;f*=2.03;a*=.5;}return t/n;}
const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function sphereTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),img=x.createImageData(w,h);
 for(let j=0;j<h;j++){const lat=(0.5-(j+.5)/h)*Math.PI,cl=Math.cos(lat),sl=Math.sin(lat);for(let i=0;i<w;i++){const lon=(i+.5)/w*2*Math.PI;const p=fn(cl*Math.cos(lon),cl*Math.sin(lon),sl,lat,lon);const k=4*(j*w+i);img.data[k]=p[0];img.data[k+1]=p[1];img.data[k+2]=p[2];img.data[k+3]=p.length>3?p[3]:255;}}
 x.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t;}
const CRATERS=Array.from({length:46},()=>{const z=rnd()*2-1,a=rnd()*6.283,s=Math.sqrt(1-z*z);return [s*Math.cos(a),s*Math.sin(a),z,0.04+rnd()*rnd()*0.32];});
const TEX={};
const texFor={
 earth:()=>({bump:sphereTex(512,256,(x,y,z)=>{const n=fbm(x*1.8+3,y*1.8,z*1.8,6,1);const v=n<0.52?0:Math.round(255*sm(0.52,0.8,n)*(0.6+0.4*fbm(x*9,y*9,z*9,3,50)));return [v,v,v];}),
  rough:sphereTex(512,256,(x,y,z)=>{const n=fbm(x*1.8+3,y*1.8,z*1.8,6,1);const v=n<0.52?70:235;return [v,v,v];}),
  map:sphereTex(1024,512,(x,y,z,lat)=>{const n=fbm(x*1.8+3,y*1.8,z*1.8,6,1),al=Math.abs(lat);
  if(al>1.25+0.15*(fbm(x*4,y*4,z*4,3,4)-.5)*4)return [236,242,248];
  if(n<0.52){const d=sm(0.36,0.52,n);return mix([8,34,92],[28,96,168],d).map(Math.round);}
  const e=sm(0.52,0.75,n),dry=sm(0.25,0.5,1-Math.abs(al-0.42)*3)*fbm(x*3,y*3,z*3,3,9);let c=mix([52,104,46],[124,112,70],e);c=mix(c,[196,168,112],sm(0.45,0.7,dry));if(al>1.05)c=mix(c,[210,220,225],sm(1.05,1.25,al));return c.map(Math.round);}),
  clouds:sphereTex(512,256,(x,y,z,lat)=>{const c=fbm(x*2.6+9,y*2.6,z*2.6,6,21)+0.08*Math.cos(lat*6);const a=sm(0.5,0.72,c);return [255,255,255,Math.round(a*235)];})}),
 mars:()=>({bump:sphereTex(512,256,(x,y,z)=>{const v=Math.round(255*fbm(x*4,y*4,z*4,6,3));return [v,v,v];}),map:sphereTex(768,384,(x,y,z,lat)=>{const n=fbm(x*2.4,y*2.4,z*2.4,6,3),d=fbm(x*1.3+5,y*1.3,z*1.3,4,11);let c=mix([140,62,34],[206,118,72],n);if(d<0.44)c=mix(c,[86,44,30],sm(0.44,0.36,d));if(Math.abs(lat)>1.33)c=mix(c,[240,236,230],sm(1.33,1.42,Math.abs(lat)));return c.map(Math.round);})}),
 moon:()=>({bump:sphereTex(384,192,(x,y,z)=>{let g=0.5+0.4*(fbm(x*5,y*5,z*5,5,13)-.5);for(const c of CRATERS){const d=Math.acos(Math.max(-1,Math.min(1,x*c[0]+y*c[1]+z*c[2])))/c[3];if(d<1.15)g+=d<0.9?-0.35*(1-d*d):0.25;}const v=Math.round(255*Math.max(0,Math.min(1,g)));return [v,v,v];}),map:sphereTex(512,256,(x,y,z)=>{let g=95+90*fbm(x*3,y*3,z*3,6,13);const m=fbm(x*1.2+2,y*1.2,z*1.2,3,17);if(m<0.45)g*=0.72;
  for(const c of CRATERS){const d=Math.acos(Math.max(-1,Math.min(1,x*c[0]+y*c[1]+z*c[2])))/c[3];if(d<1.15){g*=d<0.85?0.78+0.1*d:1.18;}}g=Math.min(235,g);return [g,g*0.98,g*0.95].map(Math.round);})}),
};
const tex=k=>TEX[k]||(TEX[k]=texFor[k]());
const VSH=`varying vec3 vP;varying vec3 vN;varying vec3 vV;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`;
function atmoMat(col,pow=3,k=1){return new THREE.ShaderMaterial({uniforms:{col:{value:new THREE.Color(col)},p:{value:pow},k:{value:k}},vertexShader:VSH,
 fragmentShader:`uniform vec3 col;uniform float p;uniform float k;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.-max(dot(normalize(vN),normalize(vV)),0.),p);gl_FragColor=vec4(col*k,f*k);}`,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});}
const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(255,255,255,.55)');g.addColorStop(.45,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);})();
const glow=(col,s,o=1)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:new THREE.Color(col),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:o}));sp.scale.setScalar(s);return sp;};
const SPH=new THREE.SphereGeometry(1,72,48),SPH_S=new THREE.SphereGeometry(1,28,18);
return {tex,atmoMat,glow,SPH,SPH_S};
})();
