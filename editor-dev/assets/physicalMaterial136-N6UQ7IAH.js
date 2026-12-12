import{b as i,d as M,e as C,f as F,g as P,h as G}from"./chunk-FHBL6EXM.js";import{b as y,c as h}from"./chunk-PPUDKRYV.js";import{c as v,g as p}from"./chunk-YZMETEII.js";import{Hb as A}from"./chunk-ASTVEFMK.js";import"./chunk-WOT6VMZA.js";function R(r,a,n){if(n&&n.lightSeam136&&Number.isFinite(n.lightSeam136.alpha)&&(a.userData.lightSeam136={alpha:n.lightSeam136.alpha,mode:n.lightSeam136.mode}),typeof globalThis<"u"){let e=globalThis.__seamC136=globalThis.__seamC136||{calls:0,top:0,inParams:0,both:0,set:0,names:[],topKeys:{},paramKeys:{},only:globalThis.__SEAMONLY136??null,seamOn:globalThis.__SEAM136===!0};e.calls++;let l=!!(n&&n.lightSeam136),x=!!(n&&n.params&&n.params.lightSeam136);if(l&&e.top++,l&&!e.stack)try{e.stack=String(new Error().stack||"").split(`
`).slice(0,8).map(u=>u.trim().slice(0,110))}catch{}if(x&&(e.inParams++,e.names.length<6&&e.names.push(String(a.name))),l&&x&&e.both++,a.userData&&a.userData.lightSeam136&&e.set++,n&&typeof n=="object")for(let u of Object.keys(n))e.topKeys[u]=(e.topKeys[u]??0)+1;if(n&&n.params&&typeof n.params=="object")for(let u of Object.keys(n.params))e.paramKeys[u]=(e.paramKeys[u]??0)+1}a.onBeforeCompile=e=>{if(C(a),globalThis.__STAGECAP136===!0)try{a.userData.__fragAll136=e.fragmentShader}catch{}if(typeof window<"u"&&(window.__aoCompiles=(window.__aoCompiles??0)+1),typeof window<"u"){let t=a.isMeshPhongMaterial?"phong":"other";(window.__frag136=window.__frag136||{})[t]=e.fragmentShader,window.__uni136=window.__uni136||{},window.__uni136[t]=e.uniforms}(typeof window>"u"||window.__envFile136)&&i(a,e,"#include <lights_fragment_begin>",`#include <lights_fragment_begin>
	irradiance = vec3( 0.0 );`,"pm1");let l=n.postStack136;if(l&&Array.isArray(l.layers)&&l.layers.length){let t=l.layers.slice(0,4);for(;t.length<4;)t.push({kind:0,alpha:0,mode:0,rgb:[0,0,0]});e.uniforms.uPsN136={value:l.layers.length},e.uniforms.uPsLA136={value:Math.min(1,Math.max(0,l.lightAlpha))},e.uniforms.uPsLM136={value:l.lightMode},e.uniforms.uPsK136={value:t.map(o=>o.kind)},e.uniforms.uPsA136={value:t.map(o=>Math.min(1,Math.max(0,o.alpha)))},e.uniforms.uPsM136={value:t.map(o=>o.mode)},e.uniforms.uPsC136={value:t.map(o=>new r.Vector3(...o.rgb||[0,0,0]))},e.fragmentShader=`uniform float uPsN136; uniform float uPsLA136; uniform float uPsLM136;
uniform float uPsK136[4]; uniform float uPsA136[4]; uniform float uPsM136[4]; uniform vec3 uPsC136[4];
vec3 lce2_136( vec3 a, vec3 b, float al, float mo ) {
  if ( mo < 0.5 ) return mix( a, b, al );
  if ( mo < 1.5 ) return mix( a, a * b, al );
  if ( mo < 2.5 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  vec3 e = step( a, vec3( 0.5 ) );
  vec3 n = mix( 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, e );
  return clamp( mix( a, n, al ), 0.0, 1.0 );
}
`+e.fragmentShader,e.fragmentShader.includes("#include <map_fragment>")?i(a,e,"#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = vec3(1.0);`,"pm2"):i(a,e,"#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = vec3(1.0);`,"pm3");let s=`
 { vec3 h136 = gl_FragColor.rgb; h136 = lce2_136( vec3(1.0), h136, uPsLA136, uPsLM136 );
`;for(let o=0;o<4;o++){let d=n.texture136?"texture2D( map, vMapUv ).rgb":"vec3(1.0)",c=n.matcap136?"gMc136":"vec3(1.0)";s+=` if ( uPsN136 > ${o}.5 ) { vec3 s136 = uPsK136[${o}] < 0.5 ? uPsC136[${o}] : ( uPsK136[${o}] < 1.5 ? ${d} : ${c} ); h136 = lce2_136( h136, s136, uPsA136[${o}], uPsM136[${o}] ); }
`}s+=` gl_FragColor.rgb = h136; }
`,e.fragmentShader.includes("#include <opaque_fragment>")?i(a,e,"#include <opaque_fragment>","#include <opaque_fragment>"+s,"pm4"):i(a,e,"#include <output_fragment>","#include <output_fragment>"+s,"pm5")}let u=(a.userData&&a.userData.seamForce136?a.userData.seamForce136:null)||(globalThis.__SEAM136===!0?n.lightSeam136:null);if(u&&Number.isFinite(u.alpha)){let t=typeof globalThis<"u"&&globalThis.__SEAMPROBE136===!0;if(e.uniforms.uSeamA136={value:Number.isFinite(globalThis.__SEAMA136)?Number(globalThis.__SEAMA136):u.alpha},e.uniforms.uSeamM136={value:Number.isFinite(globalThis.__SEAMM136)?Number(globalThis.__SEAMM136):Number.isFinite(u.mode)?u.mode:0},e.fragmentShader=`uniform float uSeamA136;
uniform float uSeamM136;
vec3 lceS136( vec3 a, vec3 b, float al, float mo ) {
  if ( mo < 0.5 ) return mix( a, b, al );
  if ( mo < 1.5 ) return mix( a, a * b, al );
  if ( mo < 2.5 ) return mix( a, vec3( 1.0 ) - ( vec3( 1.0 ) - a ) * ( vec3( 1.0 ) - b ), al );
  vec3 e = step( a, vec3( 0.5 ) );
  vec3 n = mix( 2.0 * ( vec3( 1.0 ) - a ) * ( vec3( 1.0 ) - b ), 2.0 * a * b, e );
  return clamp( mix( a, n, al ), 0.0, 1.0 );
}
`+e.fragmentShader,e.fragmentShader.includes("#include <color_fragment>")&&i(a,e,"#include <color_fragment>",`#include <color_fragment>
 vec3 seamC136 = diffuseColor.rgb;`,"pm6"),e.fragmentShader.includes("#include <lights_fragment_begin>")){i(a,e,"#include <lights_fragment_begin>",`vec3 seamD136 = diffuseColor.rgb;
#include <lights_fragment_begin>`,"pm7");let s=Number(globalThis.__SEAMPROBE136===!0?2:globalThis.__SEAMPROBE136||0),o=s===1?`
 gl_FragColor.rgb = seamD136;
/*SEAM136_END*/
`:s===2?`
 vec3 seamB136 = gl_FragColor.rgb;
/*SEAM136_END*/
`:`
 gl_FragColor.rgb = lceS136( seamD136, gl_FragColor.rgb, uSeamA136, uSeamM136 );
/*SEAM136_END*/
`;e.fragmentShader.includes("#include <opaque_fragment>")&&i(a,e,"#include <opaque_fragment>","#include <opaque_fragment>"+o,"pm8"),a.userData.seamForce136?(a.userData.__comp136=(a.userData.__comp136??0)+1,a.userData.__fragCap136=e.fragmentShader,a.userData.__seamBranch136=!!u):i(a,e,"#include <output_fragment>","#include <output_fragment>"+o,"pm9"),typeof window<"u"&&(window.__seamList136=window.__seamList136||[]).push({mat:a.name||a.uuid,alpha:u.alpha,mode:u.mode,probe:t})}}let D=()=>{let t=n.transmission136;if(!(t&&Number.isFinite(t.alpha)&&t.alpha>0))return;if(a.isMeshPhysicalMaterial&&Number.isFinite(a.transmission)&&a.transmission>0){let d=globalThis.__trMixBypass136=globalThis.__trMixBypass136||{bypassed:0,mixed:0,names:[]};d.bypassed++,d.names.length<8&&d.names.push(String(a.name||a.type));return}let s=globalThis.__trMixBypass136=globalThis.__trMixBypass136||{bypassed:0,mixed:0,names:[]};s.mixed++,e.uniforms.tMixA136={value:Math.min(1,t.alpha)},e.uniforms.tMixC136={value:new r.Vector3(...Array.isArray(t.target)&&t.target.length===3?t.target:[0,0,0])},e.fragmentShader=`uniform float tMixA136;
uniform vec3 tMixC136;
`+e.fragmentShader;let o=`
 if ( tMixA136 > 0.0 ) gl_FragColor.rgb = clamp( mix( gl_FragColor.rgb, tMixC136, tMixA136 ), 0.0, 1.0 );
`;e.fragmentShader.includes("#include <colorspace_fragment>")?i(a,e,"#include <colorspace_fragment>",o+"#include <colorspace_fragment>","pm17"):e.fragmentShader.includes("#include <encodings_fragment>")?i(a,e,"#include <encodings_fragment>",o+"#include <encodings_fragment>","pm18"):p("transmission136",new Error("no colour-space include to anchor the transmission mix"))};if(a.isMeshPhongMaterial){e.uniforms.aoMap136=h.aoMap136,e.uniforms.aoOn136=h.aoOn136,e.uniforms.aoRes136=h.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec2 aoRes136;
`+e.fragmentShader;let t=n.noise136;if(t&&Array.isArray(t.layers)&&t.layers.length&&!n.stack136&&globalThis.__NZOFF136!==!0){let c=g=>Number.isFinite(g)?g.toFixed(6):"0.0";e.vertexShader=`varying vec3 vObj136;
`+e.vertexShader;let f="#include <begin_vertex>";e.vertexShader.includes(f)?(e.vertexShader=e.vertexShader.replace(f,f+`
 vObj136 = position;`),a.userData.noiseVertex136="begin_vertex"):e.vertexShader.includes("void main() {")?(e.vertexShader=e.vertexShader.replace("void main() {",`void main() {
 vObj136 = position;`),a.userData.noiseVertex136="main"):(a.userData.noiseVertex136="absent",p("noise136vertex",new Error("no vertex anchor for the object-space varying")));let m=`varying vec3 vObj136;
`+(e.fragmentShader.includes("scBlend136")?"":P)+F+`
`;e.fragmentShader.includes("#include <common>")?i(a,e,"#include <common>",`#include <common>
`+m,"nzf1"):e.fragmentShader=m+e.fragmentShader;let _=`
 vec3 comp136 = diffuseColor.rgb;
 float acc136 = 0.0;
`;t.layers.forEach((g,T)=>{_+=" acc136 = "+c(g.accum)+`;
`+G(g,"nz"+T)+`
`}),_+=` diffuseColor.rgb = clamp( comp136, 0.0, 1.0 );
`,e.fragmentShader.includes("vec3 alb136")&&(_+=` alb136 = diffuseColor.rgb;
`),e.fragmentShader.includes("#include <map_fragment>")?i(a,e,"#include <map_fragment>","#include <map_fragment>"+_,"nzf2"):i(a,e,"#include <color_fragment>","#include <color_fragment>"+_,"nzf3"),a.userData.noise136={n:t.layers.length,alpha:t.layers.map(g=>g.alpha)}}let s=Number.isFinite(n.alphaMix138)?Math.min(Math.max(n.alphaMix138,0),1):1;if(s<1){let c=y(r,n);e.uniforms.uAlphaMix136={value:s},typeof window<"u"&&(window.__mixList136=window.__mixList136||[]).push({f:e.fragmentShader,u:e.uniforms}),e.uniforms.uUnlit136={value:new r.Vector3(c.r,c.g,c.b)};let f=Number.isFinite(n.lightMode136)?n.lightMode136:0;e.uniforms.uLightMode136={value:f},a.userData.__amix136={aMix:s,lMode:f},typeof window<"u"&&(window.__modeList136=window.__modeList136||[]).push({mesh:a.name||a.uuid,u:e.uniforms,lMode:f}),e.fragmentShader=`uniform float uAlphaMix136;
uniform float uLightMode136;
uniform vec3 uUnlit136;
`+e.fragmentShader;let m=`
 vec3 alb136 = diffuseColor.rgb;
`;e.fragmentShader.includes("#include <map_fragment>")?i(a,e,"#include <map_fragment>","#include <map_fragment>"+m,"pm10"):i(a,e,"#include <color_fragment>","#include <color_fragment>"+m,"pm11");let _=globalThis.__HEMI136===!0?`
 vec3 hUp136 = normalize( vec3( 0.0, 0.9081, 0.4187 ) );
 float hW136 = 0.5 + 0.5 * dot( normalize( normal ), hUp136 );
 vec3 hIrr136 = mix( vec3( 0.5098 ), vec3( 0.8275 ), hW136 ) * PI * RECIPROCAL_PI;
 gl_FragColor.rgb += alb136 * hIrr136;
`:"",g=globalThis.__SEAM136===!0?"":_+`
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
`:"")+(n.lightOcclusion136?` if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= aoC136; }
`:"");e.fragmentShader.includes("#include <opaque_fragment>")?i(a,e,"#include <opaque_fragment>","#include <opaque_fragment>"+g,"pm12"):i(a,e,"#include <output_fragment>","#include <output_fragment>"+g,"pm13"),M(a,"LIT136",50),M(a,"ALB136",50),globalThis.__PROBETEST136===!0&&M(a,"TESTBAD",60)}let o=n.gradient136;if(o&&Array.isArray(o.colors)&&o.colors.length===10){e.uniforms.uGradC136={value:o.colors.map(m=>new r.Vector4(m[0],m[1],m[2],m[3]))},e.uniforms.uGradS136={value:o.steps.slice(0,10)},e.uniforms.uGradOff136={value:new r.Vector2(o.offset[0],o.offset[1])},e.uniforms.uGradMorph136={value:new r.Vector2(o.morph[0],o.morph[1])},e.uniforms.uGradAngle136={value:o.angle},e.uniforms.uGradType136={value:o.type},e.uniforms.uGradSmooth136={value:o.smooth?1:0},e.uniforms.uGradCA136={value:Math.min(1,Math.max(0,o.calpha))},e.vertexShader=`#define USE_UV
`+e.vertexShader,e.fragmentShader=`#define USE_UV
`+e.fragmentShader;let c=`uniform vec4 uGradC136[10];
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
`;e.fragmentShader.includes("#include <common>")?i(a,e,"#include <common>",`#include <common>
`+c,"pm14"):e.fragmentShader=c+e.fragmentShader;let f=`
 diffuseColor.rgb = mix( diffuseColor.rgb, grad136( vUv ), uGradCA136 );
`;e.fragmentShader.includes("#include <map_fragment>")?i(a,e,"#include <map_fragment>","#include <map_fragment>"+f,"pm15"):i(a,e,"#include <color_fragment>","#include <color_fragment>"+f,"pm16")}D();let d=n.lightOcclusion136?"":`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= aoC136; }
`;e.fragmentShader.includes("#include <opaque_fragment>")?i(a,e,"#include <opaque_fragment>","#include <opaque_fragment>"+d,"pm19"):i(a,e,"#include <output_fragment>","#include <output_fragment>"+d,"pm20")}if(a.isMeshStandardMaterial){e.uniforms.aoMap136=h.aoMap136,e.uniforms.aoOn136=h.aoOn136,e.uniforms.aoRes136=h.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec2 aoRes136;
`+e.fragmentShader,i(a,e,"#include <lights_fragment_end>","#include <lights_fragment_end>","pm21");let t=`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= aoC136; }
`;e.fragmentShader.includes("#include <opaque_fragment>")?i(a,e,"#include <opaque_fragment>","#include <opaque_fragment>"+t,"pm22"):i(a,e,"#include <output_fragment>","#include <output_fragment>"+t,"pm23")}};let O=globalThis.__PHROUTE136===!0,w=!!(n.stack136&&!(a.isMeshPhysicalMaterial&&n.stack136.unlit===!0));w&&S(import("./stackColor136-XRFSWQXQ.js").then(({applyStackColor136:e})=>{let l=a.userData.stackColor136Result=e(r,a,n.stack136);l.ok||p("stackColor136",new Error(l.reason||"stack"))}).catch(e=>p("stackColor136",e))),n.matcap136&&!w&&S(import("./matcap136-CL5WS7CF.js").then(({applyMatcap136:e})=>{(a.userData.matcap136Result=e(r,a,{...n.matcap136,colour:n.colorRGB136||null,colAlpha:Number.isFinite(n.colorCalpha136)?n.colorCalpha136:1})).ok||v("lightingFailed")}).catch(e=>p("matcap136",e))),n.pattern136&&S(import("./pattern136-OD6HTVKX.js").then(({applyPattern136:e})=>{let l=a.userData.pattern136Result=e(r,a,n.pattern136);l.ok||p("pattern136",new Error(l.reason||"pattern"))}).catch(e=>p("pattern136",e))),n.texture136&&S(import("./textureStandard136-OZQF5CY2.js").then(({applyTextureStd136:e})=>{let l=a.userData.texture136Result=e(r,a,n.texture136);v(l.ok?"applied":"anchorFailed")}).catch(()=>v("anchorFailed"))),n.fresnel136&&S(import("./fresnel136-DYODI3SH.js").then(({applyFresnel136:e})=>{(a.userData.fresnel136Result=e(r,a,n.fresnel136)).ok||v("lightingFailed")}).catch(e=>p("fresnel136",e)))}var b=new Set,S=r=>(b.add(r),r.finally(()=>b.delete(r)),r);typeof window<"u"&&(window.__patch136Pending136=b,window.__patch136Ready=async()=>{let r=0;for(;b.size&&r++<50;)await Promise.allSettled([...b]);return b.size});function q(r,a={}){a.color!==void 0&&r.color.copy(y(A,a));let n=a.physical136;n&&r.isMeshStandardMaterial&&(Number.isFinite(n.roughness)&&(r.roughness=n.roughness),Number.isFinite(n.metalness)&&(r.metalness=n.metalness)),r.userData.irState={...r.userData.irState,...a}}export{q as applyPhysical136,R as finishPhysical136};
