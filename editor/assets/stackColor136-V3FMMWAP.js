import{a as O,b as D,c as U,e as V}from"./chunk-CZQJU64R.js";import{a as H}from"./chunk-ZOUHPTMU.js";import{a as G,b as j,c as Z}from"./chunk-R27XD7WX.js";import"./chunk-JP7IZYDR.js";import"./chunk-LWCJJVCI.js";import"./chunk-WOT6VMZA.js";var S=(t,e=0)=>Number.isFinite(Number(t))?Number(t):e,z=(t,e,s)=>{let g=Array.isArray(t)?t:t&&typeof t.r=="number"?[t.r,t.g,t.b]:null,F=[];for(let x=0;x<e;x++)F.push(S(g?.[x],s[x]));return F},w=t=>`vec3( ${t.map(e=>e.toFixed(6)).join(", ")} )`,J=`
vec3 scRandom3_136( vec3 c ) {
  float j = 4096.0 * sin( dot( c, vec3( 17.0, 59.4, 15.0 ) ) );
  vec3 r;
  r.z = fract( 512.0 * j ); j *= 0.125;
  r.x = fract( 512.0 * j ); j *= 0.125;
  r.y = fract( 512.0 * j );
  return r - 0.5;
}
float scSimplexFast_136( vec3 p ) {
  vec3 s = floor( p + dot( p, vec3( 0.3333333 ) ) );
  vec3 x = p - s + dot( s, vec3( 0.1666667 ) );
  vec3 hs = s;
  vec3 e = step( vec3( 0.0 ), x - x.yzx );
  vec3 i1 = e * ( 1.0 - e.zxy );
  vec3 i2 = 1.0 - e.zxy * ( 1.0 - e );
  vec3 x1 = x - i1 + 0.1666667;
  vec3 x2 = x - i2 + 2.0 * 0.1666667;
  vec3 x3 = x - 1.0 + 3.0 * 0.1666667;
  vec4 w; vec4 d;
  w.x = dot( x, x ); w.y = dot( x1, x1 ); w.z = dot( x2, x2 ); w.w = dot( x3, x3 );
  w = max( 0.6 - w, 0.0 );
  d.x = dot( scRandom3_136( hs ), x );
  d.y = dot( scRandom3_136( hs + i1 ), x1 );
  d.z = dot( scRandom3_136( hs + i2 ), x2 );
  d.w = dot( scRandom3_136( hs + 1.0 ), x3 );
  w *= w; w *= w; d *= w;
  return dot( d, vec4( 52.0 ) );
}
vec4 scPermute_136( vec4 x ) { return mod( ( ( x * 34.0 ) + 1.0 ) * x, 289.0 ); }
vec4 scTaylor_136( vec4 r ) { return 1.79284291400159 - 0.85373472095314 * r; }
vec3 scFade_136( vec3 t ) { return t * t * t * ( t * ( t * 6.0 - 15.0 ) + 10.0 ); }
float scPerlin_136( vec3 P ) {
  vec3 Pi0 = floor( P ); vec3 Pi1 = Pi0 + vec3( 1.0 );
  Pi0 = mod( Pi0, 289.0 ); Pi1 = mod( Pi1, 289.0 );
  vec3 Pf0 = fract( P ); vec3 Pf1 = Pf0 - vec3( 1.0 );
  vec4 ix = vec4( Pi0.x, Pi1.x, Pi0.x, Pi1.x );
  vec4 iy = vec4( Pi0.yy, Pi1.yy );
  vec4 iz0 = Pi0.zzzz; vec4 iz1 = Pi1.zzzz;
  vec4 ixy = scPermute_136( scPermute_136( ix ) + iy );
  vec4 ixy0 = scPermute_136( ixy + iz0 );
  vec4 ixy1 = scPermute_136( ixy + iz1 );
  vec4 gx0 = ixy0 / 7.0;
  vec4 gy0 = fract( floor( gx0 ) / 7.0 ) - 0.5;
  gx0 = fract( gx0 );
  vec4 gz0 = vec4( 0.5 ) - abs( gx0 ) - abs( gy0 );
  vec4 sz0 = step( gz0, vec4( 0.0 ) );
  gx0 -= sz0 * ( step( 0.0, gx0 ) - 0.5 );
  gy0 -= sz0 * ( step( 0.0, gy0 ) - 0.5 );
  vec4 gx1 = ixy1 / 7.0;
  vec4 gy1 = fract( floor( gx1 ) / 7.0 ) - 0.5;
  gx1 = fract( gx1 );
  vec4 gz1 = vec4( 0.5 ) - abs( gx1 ) - abs( gy1 );
  vec4 sz1 = step( gz1, vec4( 0.0 ) );
  gx1 -= sz1 * ( step( 0.0, gx1 ) - 0.5 );
  gy1 -= sz1 * ( step( 0.0, gy1 ) - 0.5 );
  vec3 g000 = vec3( gx0.x, gy0.x, gz0.x ); vec3 g100 = vec3( gx0.y, gy0.y, gz0.y );
  vec3 g010 = vec3( gx0.z, gy0.z, gz0.z ); vec3 g110 = vec3( gx0.w, gy0.w, gz0.w );
  vec3 g001 = vec3( gx1.x, gy1.x, gz1.x ); vec3 g101 = vec3( gx1.y, gy1.y, gz1.y );
  vec3 g011 = vec3( gx1.z, gy1.z, gz1.z ); vec3 g111 = vec3( gx1.w, gy1.w, gz1.w );
  vec4 norm0 = scTaylor_136( vec4( dot( g000, g000 ), dot( g010, g010 ), dot( g100, g100 ), dot( g110, g110 ) ) );
  g000 *= norm0.x; g010 *= norm0.y; g100 *= norm0.z; g110 *= norm0.w;
  vec4 norm1 = scTaylor_136( vec4( dot( g001, g001 ), dot( g011, g011 ), dot( g101, g101 ), dot( g111, g111 ) ) );
  g001 *= norm1.x; g011 *= norm1.y; g101 *= norm1.z; g111 *= norm1.w;
  float n000 = dot( g000, Pf0 );
  float n100 = dot( g100, vec3( Pf1.x, Pf0.yz ) );
  float n010 = dot( g010, vec3( Pf0.x, Pf1.y, Pf0.z ) );
  float n110 = dot( g110, vec3( Pf1.xy, Pf0.z ) );
  float n001 = dot( g001, vec3( Pf0.xy, Pf1.z ) );
  float n101 = dot( g101, vec3( Pf1.x, Pf0.y, Pf1.z ) );
  float n011 = dot( g011, vec3( Pf0.x, Pf1.yz ) );
  float n111 = dot( g111, Pf1 );
  vec3 fade_xyz = scFade_136( Pf0 );
  vec4 n_z = mix( vec4( n000, n100, n010, n110 ), vec4( n001, n101, n011, n111 ), fade_xyz.z );
  vec2 n_yz = mix( n_z.xy, n_z.zw, fade_xyz.y );
  float n_xyz = mix( n_yz.x, n_yz.y, fade_xyz.x );
  return 2.2 * n_xyz;
}
`;function K(t,e){let s=Math.round(S(t.noiseType))===4?"scPerlin_136":"scSimplexFast_136",g=Math.max(Math.abs(S(t.scale,.1)),.001),F=z(t.size,3,[1,1,1]),x=S(t.move),y=z(t.fA,2,[0,0]),M=z(t.fB,2,[0,0]),$=z(t.distortion,2,[1,1]),u=z(t.colorA,3,[0,0,0]),P=z(t.colorB,3,[1,1,1]),a=z(t.colorC,3,[1,1,1]),_=globalThis.__NZCD136==="c"?z(t.colorC,3,[1,1,1]):z(t.colorD,3,[1,1,1]),k=S(t.alpha,1),q=Math.round(S(t.mode));return`{
  vec3 nst${e} = vObj136 / ${w(F)};
  nst${e} /= ${g.toFixed(6)};
  vec3 nq${e} = vec3( ${s}( nst${e} ), ${s}( nst${e} + vec3( 1.0 ) ), ${s}( nst${e} + vec3( 1.0 ) ) );
  vec3 nr${e} = vec3(
    ${s}( nst${e} + vec3( ${$.map(h=>h.toFixed(6)).join(", ")}, 1.0 ) * nq${e} + vec3( ${y.map(h=>h.toFixed(6)).join(", ")}, 1.0 ) + ${x.toFixed(6)} ),
    ${s}( nst${e} + vec3( ${$.map(h=>h.toFixed(6)).join(", ")}, 1.0 ) * nq${e} + vec3( ${M.map(h=>h.toFixed(6)).join(", ")}, 1.0 ) + ${x.toFixed(6)} ),
    ${s}( nst${e} * nq${e} ) );
  float nf${e} = ${s}( nst${e} + nr${e} );
  vec3 nc${e} = mix( ${w(u)}, ${w(P)}, clamp( ( nf${e} * nf${e} ) * 4.0, 0.0, 1.0 ) );
  nc${e} = mix( nc${e}, ${w(a)}, clamp( length( nq${e} ), 0.0, 1.0 ) );
  nc${e} = mix( nc${e}, ${w(_)}, clamp( length( nr${e}.x ), 0.0, 1.0 ) );
  float la${e} = ${k.toFixed(6)};
  float ca${e} = la${e} / clamp( la${e} + acc136, 0.00001, 1.0 );
  comp136 = scBlend136( comp136, clamp( nc${e}, 0.0, 1.0 ), ca${e}, ${q} );
  acc136 = acc136 + ( 1.0 - acc136 ) * la${e};
}`}var m=t=>Number.isFinite(t)?t.toFixed(6):"0.0",W=t=>`vec3( ${m(t[0])}, ${m(t[1])}, ${m(t[2])} )`,ee=`vec3 scBlend136( vec3 a, vec3 b, float al, int mo ) {
  if ( mo == 0 ) return mix( a, b, al );
  if ( mo == 1 ) return mix( a, a * b, al );
  if ( mo == 2 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  if ( mo == 3 ) {
    vec3 t = mix( vec3(1.0) - 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, step( a, vec3( 0.5 ) ) );
    return clamp( mix( a, t, al ), 0.0, 1.0 );
  }
  return vec3( 1.0 );
}
`;function se(t,e,s){if(G(t),V(e),!e||!s||!Array.isArray(s.layers)||e.userData.stackColor136)return{ok:!0};let g=[...s.layers].reverse(),F=typeof globalThis.__SCMC136=="string"?globalThis.__SCMC136.split(",").map(o=>o.trim()===""?NaN:Number(o)):[],x=Number.isFinite(globalThis.__SCSOLO136)?globalThis.__SCSOLO136:-1,y=g.findIndex(o=>o.kind===0),M=y<0&&g.length>0&&g[0]&&g[0].kind===1&&!!e.map,$=y>=0?g[y]:{kind:0,rgb:[e.color.r,e.color.g,e.color.b],alpha:1,mode:0,synthetic:!0},u=[],P=[],a=[],_=0,k=[];a.push(M?"vec3 comp136 = diffuseColor.rgb;":`vec3 comp136 = ${W($.rgb)};`);let q=null;globalThis.__SCSEED136!=="zero"&&(_=_+(1-_)*$.alpha),a.push(`float acc136 = ${m(_)};`);let h=!1,I=!1,N=!1;for(let o=M?1:y+1;o<g.length;o++){let c=g[o];if(c.kind===3){N=!0,a.push(K(c,"n"+o));continue}let v=c.kind===2&&Number.isFinite(F[u.length])?Math.min(1,Math.max(0,F[u.length])):c.alpha,f=v/Math.min(1,Math.max(1e-5,v+_)),i=_+(1-_)*v,n;if(c.kind===0)n=W(c.rgb);else if(c.kind===1){let d=`uSC136_${u.length}`;u.push(d);let b=j(c.image,c.wrapping,void 0,void 0,"none",1001);P.push(b),I=!0,n=`texture2D( ${d}, uvTex136 ).rgb`}else if(c.kind===2){let d=`uSC136_${u.length}`;u.push(d);let b=j(c.image,c.wrapping,void 0,void 0,"none",1001);P.push(b);let l=(Number.isFinite(c.rotation)?c.rotation:0)*Math.PI/180,C=Math.cos(l),p=Math.sin(l);h=!0,n=`texture2D( ${d}, mat2( ${m(C)}, ${m(p)}, ${m(-p)}, ${m(C)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb`}else continue;k.push({kind:c.kind,alpha:c.alpha,la:v,calpha:+f.toFixed(6),accIn:+_.toFixed(6),accOut:+i.toFixed(6),mode:Math.round(c.mode),weightExpr:m(f)}),(c.kind===1||c.kind===2)&&(a.push(`vec3 scSmp136_${u.length-1} = ${n};`),n=`scSmp136_${u.length-1}`),a.push(`comp136 = scBlend136( comp136, ${n}, ${m(f)}, ${Math.round(c.mode)} );`),a.push(`acc136 = ${m(i)};`),_=i}if(typeof globalThis.__SEED136=="number"&&(a.length=Math.min(a.length,2+globalThis.__SEED136*2)),x===97)a.length=0,a.push("vec3 comp136 = normal * 0.5 + 0.5;"),h=!1;else if(x===99)a.length=0,a.push("vec3 comp136 = vec3( uvBase136, 0.0 );"),h=!0;else if(x>=0){let c=g.filter(v=>v.kind===2)[x];if(c){let f=`uSC136_${u.length}`,i=j(c.image,c.wrapping,void 0,void 0,"none",1001);u.push(f),P.push(i);let n=(Number.isFinite(c.rotation)?c.rotation:0)*Math.PI/180,r=Math.cos(n),d=Math.sin(n);a.length=0,a.push(`vec3 comp136 = texture2D( ${f}, mat2( ${m(r)}, ${m(d)}, ${m(-d)}, ${m(r)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb;`),h=!0}}let L=globalThis.__SCLIT136===!0;L||a.push("diffuseColor.rgb = comp136;");let X=h?`vec3 vd136 = normalize( vViewPosition );
  vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
  vec3 ya136 = cross( vd136, xa136 );
  vec2 uvBase136 = ${globalThis.__SCUVC136?"vec2( 0.5 )":"vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5"};
`:"",R=globalThis.__LIGHTA136,T=Number.isFinite(R)?R:Number.isFinite(s.light?.alpha)?s.light.alpha:1,A=Number.isFinite(s.light?.mode)?Math.round(s.light.mode):0,Q=e.onBeforeCompile;e.onBeforeCompile=(o,c)=>{if(Q?.call(e,o,c),u.forEach((i,n)=>{o.uniforms[i]={value:P[n].texture}}),o.fragmentShader="uniform sampler2D "+u.join("; uniform sampler2D ")+`;
`+ee+(N?J:"")+o.fragmentShader,I){let i=o.fragmentShader.includes("vMapUv")?"#define uvTex136 vMapUv":o.fragmentShader.includes("vUv")?"#define uvTex136 vUv":"#define uvTex136 ( uvBase136 )";o.fragmentShader=i+`
`+o.fragmentShader}N&&(o.vertexShader=`varying vec3 vObj136;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vObj136 = transformed;`),o.fragmentShader=`varying vec3 vObj136;
`+o.fragmentShader),D(e,o,"#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {
`+X+a.join(`
    `)+`
  }`,"sc1");let v=globalThis.__NZDBG136===!0,f=s.unlit===!0?`
  gl_FragColor.rgb = diffuseColor.rgb;
`:globalThis.__COMP136===!0?`
  gl_FragColor.rgb = comp136;
`:globalThis.__CAL136===!0?`
  gl_FragColor.rgb = vec3( ${Number.isFinite(globalThis.__CALV136)?globalThis.__CALV136.toFixed(6):"0.25"} );
`:v?`
  gl_FragColor.rgb = vObj136 * 0.01;
`:L?`
`:`
  gl_FragColor.rgb = scBlend136( diffuseColor.rgb, gl_FragColor.rgb, ${m(T)}, ${A} );
`;e.userData.__stackFrag136=U(e,o,"stackFrag",O("#include <opaque_fragment>")),e.userData.__ins136={hadOpaque:o.fragmentShader.includes("#include <opaque_fragment>"),hadOutput:o.fragmentShader.includes("#include <output_fragment>"),lightLineLen:f.length,lightAlpha:T,lightMode:A},o.fragmentShader.includes("#include <opaque_fragment>")?D(e,o,"#include <opaque_fragment>","#include <opaque_fragment>"+f+(globalThis.__GUARD136===!0?`
  gl_FragColor.rgb = ( gl_FragColor.rgb == diffuseColor.rgb ) ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
`:"")+(globalThis.__OUTL136===!0?`
  gl_FragColor.rgb = outgoingLight;
`:"")+(globalThis.__GUARDT136===!0?`
  gl_FragColor.rgb = ( outgoingLight == diffuseColor.rgb ) ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
`:"")+(globalThis.__TEXEL136===!0&&u.length?`
  gl_FragColor.rgb = texture2D( uSC136_0, vec2( 0.5 ) ).rgb;
`:"")+(globalThis.__DUAL136===!0&&u.length?`
  gl_FragColor.rgb = vec3( comp136.r, comp136.g, scSmp136_0.b );
`:"")+(globalThis.__SENT136===!0?`
  gl_FragColor.rgb = vec3( comp136.r, comp136.g, 1.0 );
`:"")+(globalThis.__SMP136!==void 0&&o.fragmentShader.includes("scSmp136_")?`
  gl_FragColor.rgb = scSmp136_${Number(globalThis.__SMP136)};
`:"")+(globalThis.__UVP136===!0&&o.fragmentShader.includes("uvBase136")?`
  gl_FragColor.rgb = vec3( uvBase136, 0.0 );
`:""),"sc2"):D(e,o,"#include <output_fragment>","#include <output_fragment>"+f,"sc3"),e.userData.__stackFragPost136=U(e,o,"stackFragPost",O("#include <dithering_fragment>"))};{let o=(n,r,d,b)=>{let l=(p,B)=>p+(B-p)*d;return b===0?[l(n[0],r[0]),l(n[1],r[1]),l(n[2],r[2])]:b===1?[l(n[0],n[0]*r[0]),l(n[1],n[1]*r[1]),l(n[2],n[2]*r[2])]:b===2?[l(n[0],1-(1-n[0])*(1-r[0])),l(n[1],1-(1-n[1])*(1-r[1])),l(n[2],1-(1-n[2])*(1-r[2]))]:n.map((p,B)=>{let E=r[B],Y=p<=.5?2*p*E:1-2*(1-p)*(1-E),ne=1-2*(1-p)*(1-E);return Math.min(1,Math.max(0,p+(Y-p)*d))})},c=n=>Array.isArray(n)?n.map(r=>+r.toFixed(4)):n,v=[],f=$.rgb.slice(),i=0;v.push({step:"base(colour)",value:c(f),alpha:$.alpha,mode:$.mode??0,acc:0}),globalThis.__SCSEED136!=="zero"&&(i=i+(1-i)*$.alpha);for(let n=y+1;n<g.length;n++){let r=g[n];if(r.kind===1){let C=r.alpha,p=C/Math.min(1,Math.max(1e-5,C+i));v.push({step:"kind1(texture "+(r.image||"?")+")",value:"texture",alpha:C,calpha:+p.toFixed(4),mode:r.mode,acc:+i.toFixed(4)}),i=i+(1-i)*C;continue}let d=r.alpha,b=d/Math.min(1,Math.max(1e-5,d+i)),l=r.kind===0?r.rgb||[0,0,0]:r.kind===2?"matcap-texture":"noise";r.kind===0&&(f=o(f,l,b,r.mode)),v.push({step:"kind"+r.kind+(r.kind===2?"("+(r.image||"?")+")":""),value:Array.isArray(l)?c(l):l,after:Array.isArray(l)?c(f):"(texture sample unknown here)",alpha:d,calpha:+b.toFixed(4),mode:r.mode,acc:+i.toFixed(4)}),i=i+(1-i)*d}e.userData.__chainTrace136={stored:(s.all??[]).map(n=>({i:n.i,type:n.type,alpha:n.alpha,mode:n.mode,visible:n.visible,rgb:n.rgb?c(n.rgb):null,image:n.image??null})),walk:g.map(n=>"kind"+n.kind+"/a"+n.alpha+"/m"+n.mode),baseIdx:y,steps:v,light:s.light??null}}return e.userData.__stackWalk136=k,e.userData.stackColor136={layers:g.length,matcaps:u.length,lightAlpha:T,lightMode:A,probe:[x,L?"lit":"",globalThis.__SCUVC136?"uvc":"",String(globalThis.__SCMC136??""),String(globalThis.__SCSEED136??"")].join("/")},typeof window<"u"&&(window.__stackList136=window.__stackList136||[]).push({mesh:e.name||e.uuid,matType:e.type,layers:s.layers.map(o=>({kind:o.kind,alpha:o.alpha,mode:o.mode,image:o.image??null,rotation:o.rotation??null,rgb:o.rgb??null})),record:s.all??null,lightAlphaUsed:T,calphas:g.map((o,c)=>(c<=y,null)),light:{alpha:T,mode:A}}),P.forEach((o,c)=>Z(o,v=>{e.needsUpdate=!0})),H(e),e.needsUpdate=!0,{ok:!0}}export{se as applyStackColor136};
