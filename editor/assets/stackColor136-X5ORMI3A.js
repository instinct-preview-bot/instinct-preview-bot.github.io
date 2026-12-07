import{a as q}from"./chunk-ZOUHPTMU.js";import{a as O,b as j,c as I}from"./chunk-R27XD7WX.js";import"./chunk-JP7IZYDR.js";import"./chunk-LWCJJVCI.js";import"./chunk-WOT6VMZA.js";var T=(t,e=0)=>Number.isFinite(Number(t))?Number(t):e,b=(t,e,a)=>{let v=Array.isArray(t)?t:t&&typeof t.r=="number"?[t.r,t.g,t.b]:null,C=[];for(let h=0;h<e;h++)C.push(T(v?.[h],a[h]));return C},w=t=>`vec3( ${t.map(e=>e.toFixed(6)).join(", ")} )`,R=`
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
`;function V(t,e){let a=Math.round(T(t.noiseType))===4?"scPerlin_136":"scSimplexFast_136",v=Math.max(Math.abs(T(t.scale,.1)),.001),C=b(t.size,3,[1,1,1]),h=T(t.move),$=b(t.fA,2,[0,0]),z=b(t.fB,2,[0,0]),g=b(t.distortion,2,[1,1]),P=b(t.colorA,3,[0,0,0]),l=b(t.colorB,3,[1,1,1]),p=b(t.colorC,3,[1,1,1]),M=globalThis.__NZCD136==="c"?b(t.colorC,3,[1,1,1]):b(t.colorD,3,[1,1,1]),L=T(t.alpha,1),F=Math.round(T(t.mode));return`{
  vec3 nst${e} = vObj136 / ${w(C)};
  nst${e} /= ${v.toFixed(6)};
  vec3 nq${e} = vec3( ${a}( nst${e} ), ${a}( nst${e} + vec3( 1.0 ) ), ${a}( nst${e} + vec3( 1.0 ) ) );
  vec3 nr${e} = vec3(
    ${a}( nst${e} + vec3( ${g.map(_=>_.toFixed(6)).join(", ")}, 1.0 ) * nq${e} + vec3( ${$.map(_=>_.toFixed(6)).join(", ")}, 1.0 ) + ${h.toFixed(6)} ),
    ${a}( nst${e} + vec3( ${g.map(_=>_.toFixed(6)).join(", ")}, 1.0 ) * nq${e} + vec3( ${z.map(_=>_.toFixed(6)).join(", ")}, 1.0 ) + ${h.toFixed(6)} ),
    ${a}( nst${e} * nq${e} ) );
  float nf${e} = ${a}( nst${e} + nr${e} );
  vec3 nc${e} = mix( ${w(P)}, ${w(l)}, clamp( ( nf${e} * nf${e} ) * 4.0, 0.0, 1.0 ) );
  nc${e} = mix( nc${e}, ${w(p)}, clamp( length( nq${e} ), 0.0, 1.0 ) );
  nc${e} = mix( nc${e}, ${w(M)}, clamp( length( nr${e}.x ), 0.0, 1.0 ) );
  float la${e} = ${L.toFixed(6)};
  float ca${e} = la${e} / clamp( la${e} + acc136, 0.00001, 1.0 );
  comp136 = scBlend136( comp136, clamp( nc${e}, 0.0, 1.0 ), ca${e}, ${F} );
  acc136 = acc136 + ( 1.0 - acc136 ) * la${e};
}`}var d=t=>Number.isFinite(t)?t.toFixed(6):"0.0",G=t=>`vec3( ${d(t[0])}, ${d(t[1])}, ${d(t[2])} )`,K=`vec3 scBlend136( vec3 a, vec3 b, float al, int mo ) {
  if ( mo == 0 ) return mix( a, b, al );
  if ( mo == 1 ) return mix( a, a * b, al );
  if ( mo == 2 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  if ( mo == 3 ) {
    vec3 t = mix( vec3(1.0) - 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, step( a, vec3( 0.5 ) ) );
    return clamp( mix( a, t, al ), 0.0, 1.0 );
  }
  return vec3( 1.0 );
}
`;function ne(t,e,a){if(O(t),!e||!a||!Array.isArray(a.layers)||e.userData.stackColor136)return{ok:!0};let v=[...a.layers].reverse(),C=typeof globalThis.__SCMC136=="string"?globalThis.__SCMC136.split(",").map(o=>o.trim()===""?NaN:Number(o)):[],h=Number.isFinite(globalThis.__SCSOLO136)?globalThis.__SCSOLO136:-1,$=v.findIndex(o=>o.kind===0);if($<0)return{ok:!1,reason:"no colour layer below the light layer"};let z=v[$],g=[],P=[],l=[],p=0,M=[];l.push(`vec3 comp136 = ${G(z.rgb)};`);let L=null;globalThis.__SCSEED136!=="zero"&&(p=p+(1-p)*z.alpha),l.push(`float acc136 = ${d(p)};`);let F=!1,_=!1,A=!1;for(let o=$+1;o<v.length;o++){let c=v[o];if(c.kind===3){A=!0,l.push(V(c,"n"+o));continue}let m=c.kind===2&&Number.isFinite(C[g.length])?Math.min(1,Math.max(0,C[g.length])):c.alpha,f=m/Math.min(1,Math.max(1e-5,m+p)),i=p+(1-p)*m,n;if(c.kind===0)n=G(c.rgb);else if(c.kind===1){let u=`uSC136_${g.length}`;g.push(u);let y=j(c.image,c.wrapping,void 0,void 0,"none",1001);P.push(y),_=!0,n=`texture2D( ${u}, uvTex136 ).rgb`}else if(c.kind===2){let u=`uSC136_${g.length}`;g.push(u);let y=j(c.image,c.wrapping,void 0,void 0,"none",1001);P.push(y);let s=(Number.isFinite(c.rotation)?c.rotation:0)*Math.PI/180,S=Math.cos(s),x=Math.sin(s);F=!0,n=`texture2D( ${u}, mat2( ${d(S)}, ${d(x)}, ${d(-x)}, ${d(S)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb`}else continue;M.push({kind:c.kind,alpha:c.alpha,la:m,calpha:+f.toFixed(6),accIn:+p.toFixed(6),accOut:+i.toFixed(6),mode:Math.round(c.mode),weightExpr:d(f)}),(c.kind===1||c.kind===2)&&(l.push(`vec3 scSmp136_${g.length-1} = ${n};`),n=`scSmp136_${g.length-1}`),l.push(`comp136 = scBlend136( comp136, ${n}, ${d(f)}, ${Math.round(c.mode)} );`),l.push(`acc136 = ${d(i)};`),p=i}if(typeof globalThis.__SEED136=="number"&&(l.length=Math.min(l.length,2+globalThis.__SEED136*2)),h===97)l.length=0,l.push("vec3 comp136 = normal * 0.5 + 0.5;"),F=!1;else if(h===99)l.length=0,l.push("vec3 comp136 = vec3( uvBase136, 0.0 );"),F=!0;else if(h>=0){let c=v.filter(m=>m.kind===2)[h];if(c){let f=`uSC136_${g.length}`,i=j(c.image,c.wrapping,void 0,void 0,"none",1001);g.push(f),P.push(i);let n=(Number.isFinite(c.rotation)?c.rotation:0)*Math.PI/180,r=Math.cos(n),u=Math.sin(n);l.length=0,l.push(`vec3 comp136 = texture2D( ${f}, mat2( ${d(r)}, ${d(u)}, ${d(-u)}, ${d(r)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb;`),F=!0}}let D=globalThis.__SCLIT136===!0;D||l.push("diffuseColor.rgb = comp136;");let Z=F?`vec3 vd136 = normalize( vViewPosition );
  vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
  vec3 ya136 = cross( vd136, xa136 );
  vec2 uvBase136 = ${globalThis.__SCUVC136?"vec2( 0.5 )":"vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5"};
`:"",U=globalThis.__LIGHTA136,k=Number.isFinite(U)?U:Number.isFinite(a.light?.alpha)?a.light.alpha:1,N=Number.isFinite(a.light?.mode)?Math.round(a.light.mode):0,H=e.onBeforeCompile;e.onBeforeCompile=(o,c)=>{if(H?.call(e,o,c),g.forEach((i,n)=>{o.uniforms[i]={value:P[n].texture}}),o.fragmentShader="uniform sampler2D "+g.join("; uniform sampler2D ")+`;
`+K+(A?R:"")+o.fragmentShader,_){let i=o.fragmentShader.includes("vMapUv")?"#define uvTex136 vMapUv":o.fragmentShader.includes("vUv")?"#define uvTex136 vUv":"#define uvTex136 ( uvBase136 )";o.fragmentShader=i+`
`+o.fragmentShader}A&&(o.vertexShader=`varying vec3 vObj136;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vObj136 = transformed;`),o.fragmentShader=`varying vec3 vObj136;
`+o.fragmentShader),o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {
`+Z+l.join(`
    `)+`
  }`);let m=globalThis.__NZDBG136===!0,f=a.unlit===!0?`
  gl_FragColor.rgb = diffuseColor.rgb;
`:globalThis.__COMP136===!0?`
  gl_FragColor.rgb = comp136;
`:globalThis.__CAL136===!0?`
  gl_FragColor.rgb = vec3( ${Number.isFinite(globalThis.__CALV136)?globalThis.__CALV136.toFixed(6):"0.25"} );
`:m?`
  gl_FragColor.rgb = vObj136 * 0.01;
`:D?`
`:`
  gl_FragColor.rgb = scBlend136( diffuseColor.rgb, gl_FragColor.rgb, ${d(k)}, ${N} );
`;e.userData.__stackFrag136=o.fragmentShader,o.fragmentShader.includes("#include <opaque_fragment>")?o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+f+(globalThis.__GUARD136===!0?`
  gl_FragColor.rgb = ( gl_FragColor.rgb == diffuseColor.rgb ) ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
`:"")+(globalThis.__OUTL136===!0?`
  gl_FragColor.rgb = outgoingLight;
`:"")+(globalThis.__GUARDT136===!0?`
  gl_FragColor.rgb = ( outgoingLight == diffuseColor.rgb ) ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
`:"")+(globalThis.__TEXEL136===!0&&g.length?`
  gl_FragColor.rgb = texture2D( uSC136_0, vec2( 0.5 ) ).rgb;
`:"")+(globalThis.__SMP136!==void 0&&o.fragmentShader.includes("scSmp136_")?`
  gl_FragColor.rgb = scSmp136_${Number(globalThis.__SMP136)};
`:"")+(globalThis.__UVP136===!0&&o.fragmentShader.includes("uvBase136")?`
  gl_FragColor.rgb = vec3( uvBase136, 0.0 );
`:"")):o.fragmentShader=o.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+f)},e.userData.__stackFrag136=null;{let o=(n,r,u,y)=>{let s=(x,B)=>x+(B-x)*u;return y===0?[s(n[0],r[0]),s(n[1],r[1]),s(n[2],r[2])]:y===1?[s(n[0],n[0]*r[0]),s(n[1],n[1]*r[1]),s(n[2],n[2]*r[2])]:y===2?[s(n[0],1-(1-n[0])*(1-r[0])),s(n[1],1-(1-n[1])*(1-r[1])),s(n[2],1-(1-n[2])*(1-r[2]))]:n.map((x,B)=>{let E=r[B],J=x<=.5?2*x*E:1-2*(1-x)*(1-E),W=1-2*(1-x)*(1-E);return Math.min(1,Math.max(0,x+(J-x)*u))})},c=n=>Array.isArray(n)?n.map(r=>+r.toFixed(4)):n,m=[],f=z.rgb.slice(),i=0;m.push({step:"base(colour)",value:c(f),alpha:z.alpha,mode:z.mode??0,acc:0}),globalThis.__SCSEED136!=="zero"&&(i=i+(1-i)*z.alpha);for(let n=$+1;n<v.length;n++){let r=v[n];if(r.kind===1){let S=r.alpha,x=S/Math.min(1,Math.max(1e-5,S+i));m.push({step:"kind1(texture "+(r.image||"?")+")",value:"texture",alpha:S,calpha:+x.toFixed(4),mode:r.mode,acc:+i.toFixed(4)}),i=i+(1-i)*S;continue}let u=r.alpha,y=u/Math.min(1,Math.max(1e-5,u+i)),s=r.kind===0?r.rgb||[0,0,0]:r.kind===2?"matcap-texture":"noise";r.kind===0&&(f=o(f,s,y,r.mode)),m.push({step:"kind"+r.kind+(r.kind===2?"("+(r.image||"?")+")":""),value:Array.isArray(s)?c(s):s,after:Array.isArray(s)?c(f):"(texture sample unknown here)",alpha:u,calpha:+y.toFixed(4),mode:r.mode,acc:+i.toFixed(4)}),i=i+(1-i)*u}e.userData.__chainTrace136={stored:(a.all??[]).map(n=>({i:n.i,type:n.type,alpha:n.alpha,mode:n.mode,visible:n.visible,rgb:n.rgb?c(n.rgb):null,image:n.image??null})),walk:v.map(n=>"kind"+n.kind+"/a"+n.alpha+"/m"+n.mode),baseIdx:$,steps:m,light:a.light??null}}return e.userData.__stackWalk136=M,e.userData.stackColor136={layers:v.length,matcaps:g.length,lightAlpha:k,lightMode:N,probe:[h,D?"lit":"",globalThis.__SCUVC136?"uvc":"",String(globalThis.__SCMC136??""),String(globalThis.__SCSEED136??"")].join("/")},typeof window<"u"&&(window.__stackList136=window.__stackList136||[]).push({mesh:e.name||e.uuid,matType:e.type,layers:a.layers.map(o=>({kind:o.kind,alpha:o.alpha,mode:o.mode,image:o.image??null,rotation:o.rotation??null,rgb:o.rgb??null})),record:a.all??null,lightAlphaUsed:k,calphas:v.map((o,c)=>(c<=$,null)),light:{alpha:k,mode:N}}),P.forEach((o,c)=>I(o,m=>{e.needsUpdate=!0})),q(e),e.needsUpdate=!0,{ok:!0}}export{ne as applyStackColor136};
