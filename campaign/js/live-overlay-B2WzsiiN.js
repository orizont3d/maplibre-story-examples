import{F as e,K as t,O as n,P as r,ln as i,o as a,on as o,ot as s,pn as c,q as l,rn as u,s as d,u as f}from"./three.core-8suIIiHG.js";import{a as p,i as m,n as h,o as g,r as _}from"./StartGlobe-D8hP6v2r.js";var v=new Map,y=new Set,b=0;function x(e,t,n=new Date){let r={...v.get(e)??{}};t&&r.ok&&n.getTime()-r.ok.getTime()<5e3&&!(r.failed&&r.failed>r.ok)||(t?r.ok=n:r.failed=n,v.set(e,r),b++,y.forEach(e=>e()))}var S=`
attribute float aSize; attribute vec3 aColor; attribute float aShape; attribute float aAngle; attribute float aAlpha;
uniform float uPixelRatio;
varying vec3 vColor; varying float vShape; varying float vAngle; varying float vAlpha;
void main() {
  vColor = aColor; vShape = aShape; vAlpha = aAlpha;
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  // the track is from north, clockwise: north on the screen at this point, from a step along the meridian
  vec3 up = vec3(0.0, 1.0, 0.0);
  vec3 n = normalize(up - normalize(position) * dot(normalize(position), up) + vec3(1e-6));
  vec4 clipN = projectionMatrix * modelViewMatrix * vec4(position + n * 0.01, 1.0);
  vec2 d = clipN.xy / clipN.w - clip.xy / clip.w;
  // in pixels, not in the clip's units: x times the aspect (a perspective projection: P[1][1] / P[0][0])
  vAngle = radians(aAngle) + atan(d.x * projectionMatrix[1][1] / projectionMatrix[0][0], d.y);
  gl_Position = clip;
  gl_PointSize = aSize * uPixelRatio;
}`,C=`
varying vec3 vColor; varying float vShape; varying float vAngle; varying float vAlpha;
float inside(vec2 p) {
  if (vShape < 0.5) return step(length(p), 0.8);                                   // disc
  if (vShape < 1.5) return step(length(p), 0.9);                                   // ring (its fill is faint)
  if (vShape < 2.5) return step(max(abs(p.x), abs(p.y)), 0.7);                     // square
  if (vShape < 3.5) return step(abs(p.x) + abs(p.y), 0.85);                        // diamond
  float dy = p.y, ax = abs(p.x);                                                   // arrow up, notched tail
  float body = step(-0.9, dy) * step(dy, 0.8) * step(ax, 0.8 * (dy + 0.9) / 1.7);
  float notch = step(0.35, dy) * step(ax, 0.25 * (dy - 0.35) / 0.45);
  return body * (1.0 - notch);
}
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;                                              // y down, as the map's icons
  float s = sin(vAngle), c = cos(vAngle);
  p = vec2(c * p.x + s * p.y, -s * p.x + c * p.y);                                 // the shape turned clockwise
  float core = inside(p * 1.18), edge = inside(p);
  if (edge < 0.5) discard;
  vec3 col = core > 0.5 ? vColor : vec3(0.008, 0.027, 0.047);
  float a = vAlpha;
  if (vShape > 0.5 && vShape < 1.5) {                                               // a quake: a ring, its fill at 0.25
    float r = length(p);
    col = vColor;
    a *= r > 0.62 ? 0.95 : 0.25;
  }
  gl_FragColor = vec4(col, a);
}`,w=new Map,T=new c;T.setCrossOrigin(`anonymous`);function E(e){let t=w.get(e);return t||(t=T.loadAsync(e).then(e=>(e.colorSpace=u,e)),w.set(e,t),t.catch(()=>w.delete(e))),t}function D(c,u){let v=new n;v.name=`live-layers`,c.scene.add(v);let y=new d,b=new o({vertexShader:S,fragmentShader:C,transparent:!0,depthWrite:!1,uniforms:{uPixelRatio:{value:Math.min(Math.max(1,window.devicePixelRatio||1),2)}}}),w=new s(y,b);w.frustumCulled=!1,w.renderOrder=3,v.add(w);let T=new d,D=new r({vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1}),O=new e(T,D);O.frustumCulled=!1,O.renderOrder=2,v.add(O);let k=new i(1,64,64),A=new Map,j=new Set,M=!1,N=()=>u(new Set(j)),P=e=>{let t=A.get(e);t?.mesh&&(v.remove(t.mesh),t.mesh.material.dispose()),A.delete(e),j.delete(e)&&N()},F=(e,n)=>{if(A.get(e)?.url===n)return;P(e);let r={url:n,mesh:null};A.set(e,r),E(n).then(n=>{if(M||A.get(e)!==r)return;let i=e===`night-lights`,a=new l({map:n,transparent:!0,depthWrite:!1,opacity:i?1:.9,blending:i?2:1}),o=new t(k,a);o.scale.setScalar(i?h.lights:h.imagery),o.renderOrder=+!!i,r.mesh=o,v.add(o),j.add(e),x(e,!0),N()}).catch(()=>{M||A.get(e)!==r||(x(e,!1),N())})};return{update:e=>{let t=e?m(e):[],n=new Float32Array(t.length*3),r=new Float32Array(t.length*3),i=new Float32Array(t.length),o=new Float32Array(t.length),s=new Float32Array(t.length),c=new Float32Array(t.length),l=new f;t.forEach((e,t)=>{n.set(p(e.lat,e.lng,h.points),t*3),l.set(e.color),r.set([l.r,l.g,l.b],t*3),i[t]=e.size,o[t]=e.shape,s[t]=e.angle,c[t]=e.alpha}),y.setAttribute(`position`,new a(n,3)),y.setAttribute(`aColor`,new a(r,3)),y.setAttribute(`aSize`,new a(i,1)),y.setAttribute(`aShape`,new a(o,1)),y.setAttribute(`aAngle`,new a(s,1)),y.setAttribute(`aAlpha`,new a(c,1)),w.visible=t.length>0;let u=e?g(e):[],d=new Float32Array(u.length*6),v=new Float32Array(u.length*6);u.forEach((e,t)=>{d.set([...p(e.a[0],e.a[1],h.wind),...p(e.b[0],e.b[1],h.wind)],t*6),l.set(e.color),v.set([l.r,l.g,l.b,l.r,l.g,l.b],t*6)}),T.setAttribute(`position`,new a(d,3)),T.setAttribute(`color`,new a(v,3)),O.visible=u.length>0;let b=e?_(e):[];for(let e of[...A.keys()])b.some(t=>t.layer===e)||P(e);for(let e of b)F(e.layer,e.url)},dispose:()=>{M=!0;for(let e of[...A.keys()])P(e);c.scene.remove(v),y.dispose(),b.dispose(),T.dispose(),D.dispose(),k.dispose()}}}export{D as attachLiveOverlay};