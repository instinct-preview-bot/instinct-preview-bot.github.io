import{a as D,b as G,c as T}from"./chunk-HZAQSJDL.js";import{b as w,c as _,e as F,f as O}from"./chunk-4SQ7566W.js";import{b as t,d as M,e as A}from"./chunk-3JNOXPGI.js";import"./chunk-QAVFOAIY.js";import{Ve as C}from"./chunk-L4XWPD22.js";import{b as v,f as g}from"./chunk-T72IW7ZN.js";import"./chunk-C77CTDP2.js";function V(o,n,a){if(a&&a.lightSeam136&&Number.isFinite(a.lightSeam136.alpha)&&(n.userData.lightSeam136={alpha:a.lightSeam136.alpha,mode:a.lightSeam136.mode}),typeof globalThis<"u"){let e=globalThis.__seamC136=globalThis.__seamC136||{calls:0,top:0,inParams:0,both:0,set:0,names:[],topKeys:{},paramKeys:{},only:globalThis.__SEAMONLY136??null,seamOn:globalThis.__SEAM136===!0};e.calls++;let u=!!(a&&a.lightSeam136),x=!!(a&&a.params&&a.params.lightSeam136);if(u&&e.top++,u&&!e.stack)try{e.stack=String(new Error().stack||"").split(`
`).slice(0,8).map(l=>l.trim().slice(0,110))}catch{}if(x&&(e.inParams++,e.names.length<6&&e.names.push(String(n.name))),u&&x&&e.both++,n.userData&&n.userData.lightSeam136&&e.set++,a&&typeof a=="object")for(let l of Object.keys(a))e.topKeys[l]=(e.topKeys[l]??0)+1;if(a&&a.params&&typeof a.params=="object")for(let l of Object.keys(a.params))e.paramKeys[l]=(e.paramKeys[l]??0)+1}let k=n.onBeforeCompile;n.onBeforeCompile=(e,u)=>{if(k?.call(n,e,u),A(n),globalThis.__STAGECAP136===!0)try{n.userData.__fragAll136=e.fragmentShader}catch{}if(typeof window<"u"&&(window.__aoCompiles=(window.__aoCompiles??0)+1),typeof window<"u"){let i=n.isMeshPhongMaterial?"phong":"other";(window.__frag136=window.__frag136||{})[i]=e.fragmentShader,window.__uni136=window.__uni136||{},window.__uni136[i]=e.uniforms}(typeof window>"u"||window.__envFile136)&&t(n,e,"#include <lights_fragment_begin>",`#include <lights_fragment_begin>
	irradiance = vec3( 0.0 );`,"pm1"),F(o,n,e,a);let l=(n.userData&&n.userData.seamForce136?n.userData.seamForce136:null)||(globalThis.__SEAM136===!0?a.lightSeam136:null);if(l&&Number.isFinite(l.alpha)){let i=typeof globalThis<"u"&&globalThis.__SEAMPROBE136===!0;if(e.uniforms.uSeamA136={value:Number.isFinite(globalThis.__SEAMA136)?Number(globalThis.__SEAMA136):l.alpha},e.uniforms.uSeamM136={value:Number.isFinite(globalThis.__SEAMM136)?Number(globalThis.__SEAMM136):Number.isFinite(l.mode)?l.mode:0},e.fragmentShader=`uniform float uSeamA136;
uniform float uSeamM136;
vec3 lceS136( vec3 a, vec3 b, float al, float mo ) {
  if ( mo < 0.5 ) return mix( a, b, al );
  if ( mo < 1.5 ) return mix( a, a * b, al );
  if ( mo < 2.5 ) return mix( a, vec3( 1.0 ) - ( vec3( 1.0 ) - a ) * ( vec3( 1.0 ) - b ), al );
  vec3 e = step( a, vec3( 0.5 ) );
  vec3 n = mix( 2.0 * ( vec3( 1.0 ) - a ) * ( vec3( 1.0 ) - b ), 2.0 * a * b, e );
  return clamp( mix( a, n, al ), 0.0, 1.0 );
}
`+e.fragmentShader,e.fragmentShader.includes("#include <color_fragment>")&&t(n,e,"#include <color_fragment>",`#include <color_fragment>
 vec3 seamC136 = diffuseColor.rgb;`,"pm6"),e.fragmentShader.includes("#include <lights_fragment_begin>")){t(n,e,"#include <lights_fragment_begin>",`vec3 seamD136 = diffuseColor.rgb;
#include <lights_fragment_begin>`,"pm7");let c=Number(globalThis.__SEAMPROBE136===!0?2:globalThis.__SEAMPROBE136||0),r=c===1?`
 gl_FragColor.rgb = seamD136;
/*SEAM136_END*/
`:c===2?`
 vec3 seamB136 = gl_FragColor.rgb;
/*SEAM136_END*/
`:`
 gl_FragColor.rgb = lceS136( seamD136, gl_FragColor.rgb, uSeamA136, uSeamM136 );
/*SEAM136_END*/
`;e.fragmentShader.includes("#include <opaque_fragment>")&&t(n,e,"#include <opaque_fragment>","#include <opaque_fragment>"+r,"pm8"),n.userData.seamForce136?(n.userData.__comp136=(n.userData.__comp136??0)+1,n.userData.__fragCap136=e.fragmentShader,n.userData.__seamBranch136=!!l):t(n,e,"#include <output_fragment>","#include <output_fragment>"+r,"pm9"),typeof window<"u"&&(window.__seamList136=window.__seamList136||[]).push({mat:n.name||n.uuid,alpha:l.alpha,mode:l.mode,probe:i})}}let L=()=>{let i=a.transmission136;if(!(i&&Number.isFinite(i.alpha)&&i.alpha>0))return;if(n.isMeshPhysicalMaterial&&Number.isFinite(n.transmission)&&n.transmission>0){let h=globalThis.__trMixBypass136=globalThis.__trMixBypass136||{bypassed:0,mixed:0,names:[]};h.bypassed++,h.names.length<8&&h.names.push(String(n.name||n.type));return}let c=globalThis.__trMixBypass136=globalThis.__trMixBypass136||{bypassed:0,mixed:0,names:[]};c.mixed++,e.uniforms.tMixA136={value:Math.min(1,i.alpha)},e.uniforms.tMixC136={value:new o.Vector3(...Array.isArray(i.target)&&i.target.length===3?i.target:[0,0,0])},e.fragmentShader=`uniform float tMixA136;
uniform vec3 tMixC136;
`+e.fragmentShader;let r=`
 if ( tMixA136 > 0.0 ) gl_FragColor.rgb = clamp( mix( gl_FragColor.rgb, tMixC136, tMixA136 ), 0.0, 1.0 );
`;e.fragmentShader.includes("#include <colorspace_fragment>")?t(n,e,"#include <colorspace_fragment>",r+"#include <colorspace_fragment>","pm17"):e.fragmentShader.includes("#include <encodings_fragment>")?t(n,e,"#include <encodings_fragment>",r+"#include <encodings_fragment>","pm18"):g("transmission136",new Error("no colour-space include to anchor the transmission mix"))};if(n.isMeshPhongMaterial){e.uniforms.aoMap136=_.aoMap136,e.uniforms.aoOn136=_.aoOn136,e.uniforms.aoRes136=_.aoRes136,e.fragmentShader.includes("uniform sampler2D aoMap136")||(e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec2 aoRes136;
`+e.fragmentShader);let i=a.noise136;if(i&&Array.isArray(i.layers)&&i.layers.length&&!a.stack136&&globalThis.__NZOFF136!==!0){let p=m=>Number.isFinite(m)?m.toFixed(6):"0.0";e.vertexShader=`varying vec3 vObj136;
`+e.vertexShader;let f="#include <begin_vertex>";e.vertexShader.includes(f)?(e.vertexShader=e.vertexShader.replace(f,f+`
 vObj136 = position;`),n.userData.noiseVertex136="begin_vertex"):e.vertexShader.includes("void main() {")?(e.vertexShader=e.vertexShader.replace("void main() {",`void main() {
 vObj136 = position;`),n.userData.noiseVertex136="main"):(n.userData.noiseVertex136="absent",g("noise136vertex",new Error("no vertex anchor for the object-space varying")));let s=`varying vec3 vObj136;
`+(e.fragmentShader.includes("scBlend136")?"":G)+D+`
`;e.fragmentShader.includes("#include <common>")?t(n,e,"#include <common>",`#include <common>
`+s,"nzf1"):e.fragmentShader=s+e.fragmentShader;let d=`
 vec3 comp136 = diffuseColor.rgb;
 float acc136 = 0.0;
`;i.layers.forEach((m,N)=>{d+=" acc136 = "+p(m.accum)+`;
`+T(m,"nz"+N)+`
`}),d+=` diffuseColor.rgb = clamp( comp136, 0.0, 1.0 );
`,e.fragmentShader.includes("vec3 alb136")&&(d+=` alb136 = diffuseColor.rgb;
`),e.fragmentShader.includes("#include <map_fragment>")?t(n,e,"#include <map_fragment>","#include <map_fragment>"+d,"nzf2"):t(n,e,"#include <color_fragment>","#include <color_fragment>"+d,"nzf3"),n.userData.noise136={n:i.layers.length,alpha:i.layers.map(m=>m.alpha)}}let c=O(a);if(c<1){let p=w(o,a);e.uniforms.uAlphaMix136={value:c},typeof window<"u"&&(window.__mixList136=window.__mixList136||[]).push({f:e.fragmentShader,u:e.uniforms}),e.uniforms.uUnlit136={value:new o.Vector3(p.r,p.g,p.b)};let f=Number.isFinite(a.lightMode136)?a.lightMode136:0;e.uniforms.uLightMode136={value:f},n.userData.__amix136={aMix:c,lMode:f},typeof window<"u"&&(window.__modeList136=window.__modeList136||[]).push({mesh:n.name||n.uuid,u:e.uniforms,lMode:f}),e.fragmentShader=`uniform float uAlphaMix136;
uniform float uLightMode136;
uniform vec3 uUnlit136;
`+e.fragmentShader;let s=`
 vec3 alb136 = diffuseColor.rgb;
`;e.fragmentShader.includes("#include <map_fragment>")?t(n,e,"#include <map_fragment>","#include <map_fragment>"+s,"pm10"):t(n,e,"#include <color_fragment>","#include <color_fragment>"+s,"pm11");let d=globalThis.__HEMI136===!0?`
 vec3 hUp136 = normalize( vec3( 0.0, 0.9081, 0.4187 ) );
 float hW136 = 0.5 + 0.5 * dot( normalize( normal ), hUp136 );
 vec3 hIrr136 = mix( vec3( 0.5098 ), vec3( 0.8275 ), hW136 ) * PI * RECIPROCAL_PI;
 gl_FragColor.rgb += alb136 * hIrr136;
`:"",m=globalThis.__SEAM136===!0?"":d+`
 vec3 lmb136 = alb136; vec3 lml136 = gl_FragColor.rgb;
 vec3 lmres136 = lmb136;
 if ( uLightMode136 < 0.5 ) { lmres136 = mix( lmb136, lml136, uAlphaMix136 ); }
 else if ( uLightMode136 < 1.5 ) { lmres136 = mix( lmb136, lmb136 * lml136, uAlphaMix136 ); }
 else if ( uLightMode136 < 2.5 ) { lmres136 = mix( lmb136, vec3(1.0) - (vec3(1.0) - lmb136) * (vec3(1.0) - lml136), uAlphaMix136 ); }
 else if ( uLightMode136 < 3.5 ) {
   // 836light5: mode 3 does not blend after lighting. WHAT THE FRAME PROVED: the chair moved 135.3 -> 242.8 against a
   // reference of 242.1, the wall 44.5 -> 48.8 against 49.9, and the lit value read through LIT136 is invariant to
   // alpha on all three objects (alphaMix 0 and the record's own value give identical frames). Those are like-for-like
   // comparisons of final frames through the same transform, so they stand.
   // WITHDRAWN, 2026-12-07, do not re-derive: the "the light layer is applied twice, once inside the lighting and once
   // on top of it" account of WHY. It was never measured. It rested on comparing probe readings taken at different
   // magnitudes through an output transform that had not been held constant, which cannot evaluate a blend law, so
   // "output below both operands" is not established for this layer or for the matcap walk. The change is kept because
   // the picture improved, not because that mechanism was shown. The record's weight is not dropped: it is applied
   // where it already shows, in the lit value.
   lmres136 = lml136;
 } else {
   // negative control: mode 3 with the operands NOT swapped (a = albedo, b = lit)
   vec3 e4 = step( lmb136, vec3( 0.5 ) );
   vec3 n4 = mix( 2.0 * (vec3(1.0) - lmb136) * (vec3(1.0) - lml136), 2.0 * lmb136 * lml136, e4 );
   lmres136 = clamp( mix( lmb136, n4, uAlphaMix136 ), 0.0, 1.0 );
 }
 gl_FragColor.rgb = lmres136;
`+(globalThis.__LIT136===!0?` gl_FragColor.rgb = lml136;
`:"")+(globalThis.__LITQ136===!0?` gl_FragColor.rgb = lml136 * 0.25;
`:"")+(globalThis.__ACC136===!0?` gl_FragColor.rgb = diffuseColor.rgb;
`:"")+(globalThis.__ALB136===!0?` gl_FragColor.rgb = lmb136;
`:"")+(a.lightOcclusion136?` if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= aoC136; }
`:"");e.fragmentShader.includes("#include <opaque_fragment>")?t(n,e,"#include <opaque_fragment>","#include <opaque_fragment>"+m,"pm12"):t(n,e,"#include <output_fragment>","#include <output_fragment>"+m,"pm13"),M(n,"LIT136",50),M(n,"ALB136",50),globalThis.__PROBETEST136===!0&&M(n,"TESTBAD",60)}let r=a.gradient136;if(r&&Array.isArray(r.colors)&&r.colors.length===10){e.uniforms.uGradC136={value:r.colors.map(s=>new o.Vector4(s[0],s[1],s[2],s[3]))},e.uniforms.uGradS136={value:r.steps.slice(0,10)},e.uniforms.uGradOff136={value:new o.Vector2(r.offset[0],r.offset[1])},e.uniforms.uGradMorph136={value:new o.Vector2(r.morph[0],r.morph[1])},e.uniforms.uGradAngle136={value:r.angle},e.uniforms.uGradType136={value:r.type},e.uniforms.uGradSmooth136={value:r.smooth?1:0},e.uniforms.uGradCA136={value:Math.min(1,Math.max(0,r.calpha))},e.vertexShader=`#define USE_UV
`+e.vertexShader,e.fragmentShader=`#define USE_UV
`+e.fragmentShader;let p=`uniform vec4 uGradC136[10];
uniform float uGradS136[10];
uniform vec2 uGradOff136;
uniform vec2 uGradMorph136;
uniform float uGradAngle136;
uniform int uGradType136;
uniform int uGradSmooth136;
uniform float uGradCA136;
vec3 grad136( vec2 guv ) {
  vec4 color = uGradC136[0];
  vec2 m = uGradMorph136 / guv;
  vec2 rot = vec2( 0.5 + m.x, m.y );
  vec2 dt = vec2( cos( uGradAngle136 ) * rot.x - sin( uGradAngle136 ) * rot.y, sin( uGradAngle136 ) * rot.x + cos( uGradAngle136 ) * rot.y );
  vec2 pt = ( guv - 0.5 + uGradOff136 ) / 2.0 + dt / 2.0;
  float t = dot( pt, dt ) / dot( dt, dt );
  if ( uGradType136 == 1 ) { t = distance( ( guv + uGradMorph136 ) * 3.0, ( guv + uGradOff136 ) + 1.0 ) + uGradAngle136; }
  else if ( uGradType136 == 2 ) {
    float polar = atan( guv.x + uGradMorph136.x - 0.5 + uGradOff136.x, guv.y + uGradMorph136.y - 0.5 + uGradOff136.y ) * -1.0;
    t = fract( ( uGradAngle136 / PI / -2.0 ) + 0.5 * ( polar / PI ) );
  }
  float p;
  for ( int i = 1; i < 10; i++ ) {
    p = clamp( ( t - uGradS136[i-1] ) / ( uGradS136[i] - uGradS136[i-1] ), 0.0, 1.0 );
    color = mix( color, uGradC136[i], uGradSmooth136 == 1 ? smoothstep( 0.0, 1.0, p ) : p );
  }
  return color.xyz;
}
`;e.fragmentShader.includes("#include <common>")?t(n,e,"#include <common>",`#include <common>
`+p,"pm14"):e.fragmentShader=p+e.fragmentShader;let f=`
 diffuseColor.rgb = mix( diffuseColor.rgb, grad136( vUv ), uGradCA136 );
`;e.fragmentShader.includes("#include <map_fragment>")?t(n,e,"#include <map_fragment>","#include <map_fragment>"+f,"pm15"):t(n,e,"#include <color_fragment>","#include <color_fragment>"+f,"pm16")}L();let h=a.lightOcclusion136?"":`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= aoC136; }
`;e.fragmentShader.includes("#include <opaque_fragment>")?t(n,e,"#include <opaque_fragment>","#include <opaque_fragment>"+h,"pm19"):t(n,e,"#include <output_fragment>","#include <output_fragment>"+h,"pm20")}if(n.isMeshStandardMaterial){e.uniforms.aoMap136=_.aoMap136,e.uniforms.aoOn136=_.aoOn136,e.uniforms.aoRes136=_.aoRes136,e.fragmentShader.includes("uniform sampler2D aoMap136")||(e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec2 aoRes136;
`+e.fragmentShader),t(n,e,"#include <lights_fragment_end>","#include <lights_fragment_end>","pm21");let i=`
 vec3 albS136 = diffuseColor.rgb;
`;if(e.fragmentShader.includes("#include <map_fragment>")?t(n,e,"#include <map_fragment>","#include <map_fragment>"+i,"pm30"):e.fragmentShader.includes("#include <color_fragment>")?t(n,e,"#include <color_fragment>","#include <color_fragment>"+i,"pm31"):g("albedoCapture136",new Error("no albedo include to anchor the capture")),globalThis.__ALBS136===!0){let r=`
 gl_FragColor.rgb = albS136;
`;e.fragmentShader.includes("#include <opaque_fragment>")?t(n,e,"#include <opaque_fragment>","#include <opaque_fragment>"+r,"pm32"):e.fragmentShader.includes("#include <output_fragment>")&&t(n,e,"#include <output_fragment>","#include <output_fragment>"+r,"pm33")}let c=`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= aoC136; }
`;e.fragmentShader.includes("#include <opaque_fragment>")?t(n,e,"#include <opaque_fragment>","#include <opaque_fragment>"+c,"pm22"):t(n,e,"#include <output_fragment>","#include <output_fragment>"+c,"pm23")}};let P=globalThis.__PHROUTE136===!0,y=!!(a.stack136&&!(n.isMeshPhysicalMaterial&&a.stack136.unlit===!0));y&&S(import("./stackColor136-TCAHGEPK.js").then(({applyStackColor136:e})=>{let u=n.userData.stackColor136Result=e(o,n,a.stack136);u.ok||g("stackColor136",new Error(u.reason||"stack"))}).catch(e=>g("stackColor136",e))),a.matcap136&&!y&&S(import("./matcap136-GW43SJ7L.js").then(({applyMatcap136:e})=>{(n.userData.matcap136Result=e(o,n,{...a.matcap136,colour:a.colorRGB136||null,colAlpha:Number.isFinite(a.colorCalpha136)?a.colorCalpha136:1})).ok||v("lightingFailed")}).catch(e=>g("matcap136",e))),a.pattern136&&S(import("./pattern136-R4HW3NPS.js").then(({applyPattern136:e})=>{let u=n.userData.pattern136Result=e(o,n,a.pattern136);u.ok||g("pattern136",new Error(u.reason||"pattern"))}).catch(e=>g("pattern136",e))),a.texture136&&S(import("./textureStandard136-3AQJAYCH.js").then(({applyTextureStd136:e})=>{let u=n.userData.texture136Result=e(o,n,a.texture136);v(u.ok?"applied":"anchorFailed")}).catch(()=>v("anchorFailed"))),a.fresnel136&&S(import("./fresnel136-2J5LGBYK.js").then(({applyFresnel136:e})=>{(n.userData.fresnel136Result=e(o,n,a.fresnel136)).ok||v("lightingFailed")}).catch(e=>g("fresnel136",e)))}var b=new Set,S=o=>(b.add(o),o.finally(()=>b.delete(o)),o);typeof window<"u"&&(window.__patch136Pending136=b,window.__patch136Ready=async()=>{let o=0;for(;b.size&&o++<50;)await Promise.allSettled([...b]);return b.size});function j(o,n={}){n.color!==void 0&&o.color.copy(w(C,n));let a=n.physical136;a&&o.isMeshStandardMaterial&&(Number.isFinite(a.roughness)&&(o.roughness=a.roughness),Number.isFinite(a.metalness)&&(o.metalness=a.metalness)),a&&Number.isFinite(a.ior)&&"ior"in o&&(o.ior=a.ior),o.userData.irState={...o.userData.irState,...n}}export{j as applyPhysical136,V as finishPhysical136};
