import{a as W,b as L,c as G,d as U,e as K}from"./chunk-3JNOXPGI.js";import{a as ee}from"./chunk-ZOUHPTMU.js";import{a as Q,b as B,c as Y}from"./chunk-6PKH5B4X.js";import"./chunk-235PDX6F.js";import"./chunk-YZMETEII.js";import"./chunk-WOT6VMZA.js";var w=(i,e=0)=>Number.isFinite(Number(i))?Number(i):e,C=(i,e,l)=>{let u=Array.isArray(i)?i:i&&typeof i.r=="number"?[i.r,i.g,i.b]:null,T=[];for(let f=0;f<e;f++)T.push(w(u?.[f],l[f]));return T},A=i=>`vec3( ${i.map(e=>e.toFixed(6)).join(", ")} )`,ne=`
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
`;function oe(i,e){let l=Math.round(w(i.noiseType))===4?"scPerlin_136":"scSimplexFast_136",u=Math.max(Math.abs(w(i.scale,.1)),.001),T=C(i.size,3,[1,1,1]),f=w(i.move),P=C(i.fA,2,[0,0]),N=C(i.fB,2,[0,0]),$=C(i.distortion,2,[1,1]),g=C(i.colorA,3,[0,0,0]),z=C(i.colorB,3,[1,1,1]),a=C(i.colorC,3,[1,1,1]),b=globalThis.__NZCD136==="c"?C(i.colorC,3,[1,1,1]):C(i.colorD,3,[1,1,1]),D=w(i.alpha,1),X=Math.round(w(i.mode));return`{
  vec3 nst${e} = vObj136 / ${A(T)};
  nst${e} /= ${u.toFixed(6)};
  vec3 nq${e} = vec3( ${l}( nst${e} ), ${l}( nst${e} + vec3( 1.0 ) ), ${l}( nst${e} + vec3( 1.0 ) ) );
  vec3 nr${e} = vec3(
    ${l}( nst${e} + vec3( ${$.map(v=>v.toFixed(6)).join(", ")}, 1.0 ) * nq${e} + vec3( ${P.map(v=>v.toFixed(6)).join(", ")}, 1.0 ) + ${f.toFixed(6)} ),
    ${l}( nst${e} + vec3( ${$.map(v=>v.toFixed(6)).join(", ")}, 1.0 ) * nq${e} + vec3( ${N.map(v=>v.toFixed(6)).join(", ")}, 1.0 ) + ${f.toFixed(6)} ),
    ${l}( nst${e} * nq${e} ) );
  float nf${e} = ${l}( nst${e} + nr${e} );
  vec3 nc${e} = mix( ${A(g)}, ${A(z)}, clamp( ( nf${e} * nf${e} ) * 4.0, 0.0, 1.0 ) );
  nc${e} = mix( nc${e}, ${A(a)}, clamp( length( nq${e} ), 0.0, 1.0 ) );
  nc${e} = mix( nc${e}, ${A(b)}, clamp( length( nr${e}.x ), 0.0, 1.0 ) );
  float la${e} = ${D.toFixed(6)};
  float ca${e} = la${e} / clamp( la${e} + acc136, 0.00001, 1.0 );
  comp136 = scBlend136( comp136, clamp( nc${e}, 0.0, 1.0 ), ca${e}, ${X} );
  acc136 = acc136 + ( 1.0 - acc136 ) * la${e};
}`}var d=i=>Number.isFinite(i)?i.toFixed(6):"0.0",te=i=>`vec3( ${d(i[0])}, ${d(i[1])}, ${d(i[2])} )`,re=`vec3 scBlend136( vec3 a, vec3 b, float al, int mo ) {
  if ( mo == 0 ) return mix( a, b, al );
  if ( mo == 1 ) return mix( a, a * b, al );
  if ( mo == 2 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  if ( mo == 3 ) {
    vec3 t = mix( vec3(1.0) - 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, step( a, vec3( 0.5 ) ) );
    return clamp( mix( a, t, al ), 0.0, 1.0 );
  }
  return vec3( 1.0 );
}
`;function me(i,e,l){if(Q(i),K(e),!e||!l||!Array.isArray(l.layers)||e.userData.stackColor136)return{ok:!0};let u=[...l.layers].reverse(),T=typeof globalThis.__SCMC136=="string"?globalThis.__SCMC136.split(",").map(o=>o.trim()===""?NaN:Number(o)):[],f=Number.isFinite(globalThis.__SCSOLO136)?globalThis.__SCSOLO136:-1,P=u.findIndex(o=>o.kind===0),N=P<0&&u.length>0&&u[0]&&u[0].kind===1&&!!e.map,$=P>=0?u[P]:{kind:0,rgb:[e.color.r,e.color.g,e.color.b],alpha:1,mode:0,synthetic:!0},g=[],z=[],a=[],b=0,D=[];a.push(N?"vec3 comp136 = diffuseColor.rgb;":`vec3 comp136 = ${te($.rgb)};`);let X=null;globalThis.__SCSEED136!=="zero"&&(b=b+(1-b)*$.alpha),a.push(`float acc136 = ${d(b)};`);let v=!1,Z=!1,I=!1,M=-1,E=Number.isFinite(globalThis.__MCPIDX136)?globalThis.__MCPIDX136:0,R=null,q=null,H=null;for(let o=N?1:P+1;o<u.length;o++){let t=u[o];if(t.kind===3){I=!0,a.push(oe(t,"n"+o));continue}let m=t.kind===2&&Number.isFinite(T[g.length])?Math.min(1,Math.max(0,T[g.length])):t.alpha,p=m/Math.min(1,Math.max(1e-5,m+b)),r=p,n=Math.round(t.mode),c=null;if(t.kind===2){M++,globalThis.__MCAPA136===!0&&(r=Math.min(1,Math.max(0,t.alpha)),c="rawAlpha"),Number.isFinite(globalThis.__MCAPW136)&&(r=Math.min(1,Math.max(0,globalThis.__MCAPW136)),c="weight"),Number.isFinite(globalThis.__MCAPMODE136)&&(n=Math.round(globalThis.__MCAPMODE136),c=(c?c+"+":"")+"mode");let s=globalThis.__MCAPMODEI136?.[M];Number.isFinite(s)&&(n=Math.round(s),c=(c?c+"+":"")+"mode#"+M)}let _=b+(1-b)*m,x;if(t.kind===0)x=te(t.rgb);else if(t.kind===1){let y=`uSC136_${g.length}`;g.push(y);let h=B(t.image,t.wrapping,void 0,void 0,"none",1001);z.push(h),Z=!0,x=`texture2D( ${y}, uvTex136 ).rgb`}else if(t.kind===2){let y=`uSC136_${g.length}`;g.push(y);let h=B(t.image,t.wrapping,void 0,void 0,"none",1001);z.push(h);let F=(Number.isFinite(t.rotation)?t.rotation:0)*Math.PI/180,S=Math.cos(F),j=Math.sin(F);v=!0,x=`texture2D( ${y}, mat2( ${d(S)}, ${d(j)}, ${d(-j)}, ${d(S)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb`}else continue;D.push({kind:t.kind,alpha:t.alpha,la:m,calpha:+r.toFixed(6),calphaLaw:+p.toFixed(6),accIn:+b.toFixed(6),accOut:+_.toFixed(6),mode:n,modeLaw:Math.round(t.mode),knob:c,weightExpr:d(r)}),(t.kind===1||t.kind===2)&&(a.push(`vec3 scSmp136_${g.length-1} = ${x};`),x=`scSmp136_${g.length-1}`),t.kind===2&&M===E&&(R=`scSmp136_${g.length-1}`,H=t.image??null,globalThis.__MCPIN136===!0&&a.push("mcpProbe136 = "+R+";")),t.kind===2&&M===E&&globalThis.__MCPPRE136===!0&&(a.push("mcpProbe136 = comp136;"),q="mcpProbe136"),a.push(`comp136 = scBlend136( comp136, ${x}, ${d(r)}, ${n} );`),t.kind===2&&M===E&&globalThis.__MCPOUT136===!0&&(a.push("mcpProbe136 = comp136;"),q="mcpProbe136"),a.push(`acc136 = ${d(_)};`),b=_}if(typeof globalThis.__SEED136=="number"&&(a.length=Math.min(a.length,2+globalThis.__SEED136*2)),f===97)a.length=0,a.push("vec3 comp136 = normal * 0.5 + 0.5;"),v=!1;else if(f===99)a.length=0,a.push("vec3 comp136 = vec3( uvBase136, 0.0 );"),v=!0;else if(f>=0){let t=u.filter(m=>m.kind===2)[f];if(t){let p=`uSC136_${g.length}`,r=B(t.image,t.wrapping,void 0,void 0,"none",1001);g.push(p),z.push(r);let n=(Number.isFinite(t.rotation)?t.rotation:0)*Math.PI/180,c=Math.cos(n),_=Math.sin(n);a.length=0,a.push(`vec3 comp136 = texture2D( ${p}, mat2( ${d(c)}, ${d(_)}, ${d(-_)}, ${d(c)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb;`),v=!0}}let V=globalThis.__SCLIT136===!0;V||a.push("diffuseColor.rgb = comp136;");let ce=v?`vec3 vd136 = normalize( vViewPosition );
  vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
  vec3 ya136 = cross( vd136, xa136 );
  vec2 uvBase136 = ${globalThis.__SCUVC136?"vec2( 0.5 )":"vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5"};
`:"",J=globalThis.__LIGHTA136,k=Number.isFinite(J)?J:Number.isFinite(l.light?.alpha)?l.light.alpha:1,O=Number.isFinite(l.light?.mode)?Math.round(l.light.mode):0,ie=e.onBeforeCompile;e.onBeforeCompile=(o,t)=>{if(ie?.call(e,o,t),g.forEach((r,n)=>{o.uniforms[r]={value:z[n].texture}}),o.fragmentShader=(globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`vec3 mcpProbe136 = vec3( 0.0 );
`:"")+"uniform sampler2D "+g.join("; uniform sampler2D ")+`;
`+re+(I?ne:"")+o.fragmentShader,Z){let r=o.fragmentShader.includes("vMapUv")?"#define uvTex136 vMapUv":o.fragmentShader.includes("vUv")?"#define uvTex136 vUv":"#define uvTex136 ( uvBase136 )";o.fragmentShader=r+`
`+o.fragmentShader}I&&(o.vertexShader=`varying vec3 vObj136;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vObj136 = transformed;`),o.fragmentShader=`varying vec3 vObj136;
`+o.fragmentShader),L(e,o,"#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {
`+ce+a.join(`
    `)+`
  }`,"sc1");let m=globalThis.__NZDBG136===!0,p=globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`
  gl_FragColor.rgb = mcpProbe136;
`:l.unlit===!0?`
  gl_FragColor.rgb = diffuseColor.rgb;
`:globalThis.__COMP136===!0?`
  gl_FragColor.rgb = comp136;
`:globalThis.__CAL136===!0?`
  gl_FragColor.rgb = vec3( ${Number.isFinite(globalThis.__CALV136)?globalThis.__CALV136.toFixed(6):"0.25"} );
`:m?`
  gl_FragColor.rgb = vObj136 * 0.01;
`:V?`
`:`
  gl_FragColor.rgb = scBlend136( diffuseColor.rgb, gl_FragColor.rgb, ${d(k)}, ${O} );
`;globalThis.__MCPIN136===!0&&U(e,"MCPIN136",30),globalThis.__MCPPRE136===!0&&U(e,"MCPPRE136",30),globalThis.__MCPOUT136===!0&&U(e,"MCPOUT136",30),e.userData.mcpProbe136={target:E,image:H,inputVar:R,outputVar:q,blend:"scBlend136(comp136, texel, calphaW, modeW)",mode:"record"},e.userData.__stackFrag136=G(e,o,"stackFrag",W("#include <opaque_fragment>")),e.userData.__ins136={hadOpaque:o.fragmentShader.includes("#include <opaque_fragment>"),hadOutput:o.fragmentShader.includes("#include <output_fragment>"),lightLineLen:p.length,lightAlpha:k,lightMode:O},o.fragmentShader.includes("#include <opaque_fragment>")?L(e,o,"#include <opaque_fragment>","#include <opaque_fragment>"+p+(globalThis.__GUARD136===!0?`
  gl_FragColor.rgb = ( gl_FragColor.rgb == diffuseColor.rgb ) ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
`:"")+(globalThis.__OUTL136===!0?`
  gl_FragColor.rgb = outgoingLight;
`:"")+(globalThis.__GUARDT136===!0?`
  gl_FragColor.rgb = ( outgoingLight == diffuseColor.rgb ) ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
`:"")+(globalThis.__TEXEL136===!0&&g.length?`
  gl_FragColor.rgb = texture2D( uSC136_0, vec2( 0.5 ) ).rgb;
`:"")+(globalThis.__DUAL136===!0&&g.length?`
  gl_FragColor.rgb = vec3( comp136.r, comp136.g, scSmp136_0.b );
`:"")+(globalThis.__SENT136===!0?`
  gl_FragColor.rgb = vec3( comp136.r, comp136.g, 1.0 );
`:"")+(globalThis.__SMP136!==void 0&&o.fragmentShader.includes("scSmp136_")?`
  gl_FragColor.rgb = scSmp136_${Number(globalThis.__SMP136)};
`:"")+(globalThis.__UVP136===!0&&o.fragmentShader.includes("uvBase136")?`
  gl_FragColor.rgb = vec3( uvBase136, 0.0 );
`:""),"sc2"):L(e,o,"#include <output_fragment>","#include <output_fragment>"+p,"sc3"),e.userData.__stackFragPost136=G(e,o,"stackFragPost",W("#include <dithering_fragment>"))};{let o=(n,c,_,x)=>{let s=(h,F)=>h+(F-h)*_;return x===0?[s(n[0],c[0]),s(n[1],c[1]),s(n[2],c[2])]:x===1?[s(n[0],n[0]*c[0]),s(n[1],n[1]*c[1]),s(n[2],n[2]*c[2])]:x===2?[s(n[0],1-(1-n[0])*(1-c[0])),s(n[1],1-(1-n[1])*(1-c[1])),s(n[2],1-(1-n[2])*(1-c[2]))]:n.map((h,F)=>{let S=c[F],j=h<=.5?2*h*S:1-2*(1-h)*(1-S),le=1-2*(1-h)*(1-S);return Math.min(1,Math.max(0,h+(j-h)*_))})},t=n=>Array.isArray(n)?n.map(c=>+c.toFixed(4)):n,m=[],p=$.rgb.slice(),r=0;m.push({step:"base(colour)",value:t(p),alpha:$.alpha,mode:$.mode??0,acc:0}),globalThis.__SCSEED136!=="zero"&&(r=r+(1-r)*$.alpha);for(let n=P+1;n<u.length;n++){let c=u[n];if(c.kind===1){let y=c.alpha,h=y/Math.min(1,Math.max(1e-5,y+r));m.push({step:"kind1(texture "+(c.image||"?")+")",value:"texture",alpha:y,calpha:+h.toFixed(4),mode:c.mode,acc:+r.toFixed(4)}),r=r+(1-r)*y;continue}let _=c.alpha,x=_/Math.min(1,Math.max(1e-5,_+r)),s=c.kind===0?c.rgb||[0,0,0]:c.kind===2?"matcap-texture":"noise";c.kind===0&&(p=o(p,s,x,c.mode)),m.push({step:"kind"+c.kind+(c.kind===2?"("+(c.image||"?")+")":""),value:Array.isArray(s)?t(s):s,after:Array.isArray(s)?t(p):"(texture sample unknown here)",alpha:_,calpha:+x.toFixed(4),mode:c.mode,acc:+r.toFixed(4)}),r=r+(1-r)*_}e.userData.__chainTrace136={stored:(l.all??[]).map(n=>({i:n.i,type:n.type,alpha:n.alpha,mode:n.mode,visible:n.visible,rgb:n.rgb?t(n.rgb):null,image:n.image??null})),walk:u.map(n=>"kind"+n.kind+"/a"+n.alpha+"/m"+n.mode),baseIdx:P,steps:m,light:l.light??null}}return e.userData.__stackWalk136=D,e.userData.stackColor136={layers:u.length,matcaps:g.length,lightAlpha:k,lightMode:O,probe:[f,V?"lit":"",globalThis.__SCUVC136?"uvc":"",String(globalThis.__SCMC136??""),String(globalThis.__SCSEED136??"")].join("/")},typeof window<"u"&&(window.__stackList136=window.__stackList136||[]).push({mesh:e.name||e.uuid,matType:e.type,layers:l.layers.map(o=>({kind:o.kind,alpha:o.alpha,mode:o.mode,image:o.image??null,rotation:o.rotation??null,rgb:o.rgb??null})),record:l.all??null,lightAlphaUsed:k,calphas:u.map((o,t)=>(t<=P,null)),light:{alpha:k,mode:O}}),z.forEach((o,t)=>Y(o,m=>{e.needsUpdate=!0})),ee(e),e.needsUpdate=!0,{ok:!0}}export{me as applyStackColor136};
