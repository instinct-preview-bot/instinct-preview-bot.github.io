import{a as h,b as d}from"./chunk-P2KWEOAY.js";import{c as s,d as c}from"./chunk-JP7IZYDR.js";import{yb as M}from"./chunk-6UG6SHMR.js";import"./chunk-WOT6VMZA.js";function G(r,o,n){n&&n.lightSeam136&&Number.isFinite(n.lightSeam136.alpha)&&(o.userData.lightSeam136={alpha:n.lightSeam136.alpha,mode:n.lightSeam136.mode}),o.onBeforeCompile=e=>{if(typeof window<"u"&&(window.__aoCompiles=(window.__aoCompiles??0)+1),typeof window<"u"){let i=o.isMeshPhongMaterial?"phong":"other";(window.__frag136=window.__frag136||{})[i]=e.fragmentShader,window.__uni136=window.__uni136||{},window.__uni136[i]=e.uniforms}(typeof window>"u"||window.__envPresent136)&&(e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
	irradiance = vec3( 0.0 );`));let l=n.postStack136;if(l&&Array.isArray(l.layers)&&l.layers.length){let i=l.layers.slice(0,4);for(;i.length<4;)i.push({kind:0,alpha:0,mode:0,rgb:[0,0,0]});e.uniforms.uPsN136={value:l.layers.length},e.uniforms.uPsLA136={value:Math.min(1,Math.max(0,l.lightAlpha))},e.uniforms.uPsLM136={value:l.lightMode},e.uniforms.uPsK136={value:i.map(a=>a.kind)},e.uniforms.uPsA136={value:i.map(a=>Math.min(1,Math.max(0,a.alpha)))},e.uniforms.uPsM136={value:i.map(a=>a.mode)},e.uniforms.uPsC136={value:i.map(a=>new r.Vector3(...a.rgb||[0,0,0]))},e.fragmentShader=`uniform float uPsN136; uniform float uPsLA136; uniform float uPsLM136;
uniform float uPsK136[4]; uniform float uPsA136[4]; uniform float uPsM136[4]; uniform vec3 uPsC136[4];
vec3 lce2_136( vec3 a, vec3 b, float al, float mo ) {
  if ( mo < 0.5 ) return mix( a, b, al );
  if ( mo < 1.5 ) return mix( a, a * b, al );
  if ( mo < 2.5 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  vec3 e = step( a, vec3( 0.5 ) );
  vec3 n = mix( 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, e );
  return clamp( mix( a, n, al ), 0.0, 1.0 );
}
`+e.fragmentShader,e.fragmentShader.includes("#include <map_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = vec3(1.0);`):e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = vec3(1.0);`);let t=`
 { vec3 h136 = gl_FragColor.rgb; h136 = lce2_136( vec3(1.0), h136, uPsLA136, uPsLM136 );
`;for(let a=0;a<4;a++){let S=n.texture136?"texture2D( map, vMapUv ).rgb":"vec3(1.0)",m=n.matcap136?"gMc136":"vec3(1.0)";t+=` if ( uPsN136 > ${a}.5 ) { vec3 s136 = uPsK136[${a}] < 0.5 ? uPsC136[${a}] : ( uPsK136[${a}] < 1.5 ? ${S} : ${m} ); h136 = lce2_136( h136, s136, uPsA136[${a}], uPsM136[${a}] ); }
`}t+=` gl_FragColor.rgb = h136; }
`,e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+t):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+t)}let g=globalThis.__SEAM136===!0?n.lightSeam136:null;if(g&&Number.isFinite(g.alpha)){let i=typeof globalThis<"u"&&globalThis.__SEAMPROBE136===!0;if(e.uniforms.uSeamA136={value:Number.isFinite(globalThis.__SEAMA136)?Number(globalThis.__SEAMA136):g.alpha},e.uniforms.uSeamM136={value:Number.isFinite(globalThis.__SEAMM136)?Number(globalThis.__SEAMM136):Number.isFinite(g.mode)?g.mode:0},e.fragmentShader=`uniform float uSeamA136;
uniform float uSeamM136;
vec3 lceS136( vec3 a, vec3 b, float al, float mo ) {
  if ( mo < 0.5 ) return mix( a, b, al );
  if ( mo < 1.5 ) return mix( a, a * b, al );
  if ( mo < 2.5 ) return mix( a, vec3( 1.0 ) - ( vec3( 1.0 ) - a ) * ( vec3( 1.0 ) - b ), al );
  vec3 e = step( a, vec3( 0.5 ) );
  vec3 n = mix( 2.0 * ( vec3( 1.0 ) - a ) * ( vec3( 1.0 ) - b ), 2.0 * a * b, e );
  return clamp( mix( a, n, al ), 0.0, 1.0 );
}
`+e.fragmentShader,e.fragmentShader.includes("#include <color_fragment>")&&(e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 seamC136 = diffuseColor.rgb;`)),e.fragmentShader.includes("#include <lights_fragment_begin>")){e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",`vec3 seamD136 = diffuseColor.rgb;
#include <lights_fragment_begin>`);let t=Number(globalThis.__SEAMPROBE136===!0?2:globalThis.__SEAMPROBE136||0),a=t===1?`
 gl_FragColor.rgb = seamD136;
/*SEAM136_END*/
`:t===2?`
 vec3 seamB136 = gl_FragColor.rgb;
/*SEAM136_END*/
`:`
 gl_FragColor.rgb = lceS136( seamD136, gl_FragColor.rgb, uSeamA136, uSeamM136 );
/*SEAM136_END*/
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+a):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+a),typeof window<"u"&&(window.__seamList136=window.__seamList136||[]).push({mat:o.name||o.uuid,alpha:g.alpha,mode:g.mode,probe:i})}}if(o.isMeshPhongMaterial){e.uniforms.aoMap136=d.aoMap136,e.uniforms.aoOn136=d.aoOn136,e.uniforms.aoRes136=d.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec2 aoRes136;
`+e.fragmentShader;let i=Number.isFinite(n.alphaMix138)?Math.min(Math.max(n.alphaMix138,0),1):1;if(i<1){let m=h(r,n.color);e.uniforms.uAlphaMix136={value:i},typeof window<"u"&&(window.__mixList136=window.__mixList136||[]).push({f:e.fragmentShader,u:e.uniforms}),e.uniforms.uUnlit136={value:new r.Vector3(m.r,m.g,m.b)};let f=Number.isFinite(n.lightMode136)?n.lightMode136:0;e.uniforms.uLightMode136={value:f},typeof window<"u"&&(window.__modeList136=window.__modeList136||[]).push({mesh:o.name||o.uuid,u:e.uniforms,lMode:f}),e.fragmentShader=`uniform float uAlphaMix136;
uniform float uLightMode136;
uniform vec3 uUnlit136;
`+e.fragmentShader;let u=`
 vec3 alb136 = diffuseColor.rgb;
`;e.fragmentShader.includes("#include <map_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>"+u):e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>"+u);let x=globalThis.__HEMI136===!0?`
 vec3 hUp136 = normalize( vec3( 0.0, 0.9081, 0.4187 ) );
 float hW136 = 0.5 + 0.5 * dot( normalize( normal ), hUp136 );
 vec3 hIrr136 = mix( vec3( 0.5098 ), vec3( 0.8275 ), hW136 ) * PI * RECIPROCAL_PI;
 gl_FragColor.rgb += alb136 * hIrr136;
`:"",b=globalThis.__SEAM136===!0?"":x+`
 vec3 lmb136 = alb136; vec3 lml136 = gl_FragColor.rgb;
 vec3 lmres136 = lmb136;
 if ( uLightMode136 < 0.5 ) { lmres136 = mix( lmb136, lml136, uAlphaMix136 ); }
 else if ( uLightMode136 < 1.5 ) { lmres136 = mix( lmb136, lmb136 * lml136, uAlphaMix136 ); }
 else if ( uLightMode136 < 2.5 ) { lmres136 = mix( lmb136, vec3(1.0) - (vec3(1.0) - lmb136) * (vec3(1.0) - lml136), uAlphaMix136 ); }
 else if ( uLightMode136 < 3.5 ) {
   vec3 e3 = step( lmb136, vec3( 0.5 ) );
   vec3 n3 = mix( 2.0 * (vec3(1.0) - lmb136) * (vec3(1.0) - lml136), 2.0 * lmb136 * lml136, e3 );
   lmres136 = clamp( mix( lmb136, n3, uAlphaMix136 ), 0.0, 1.0 );
 } else {
   // probe only: mode 3 with the operands swapped (a = lit, b = albedo)
   vec3 e4 = step( lml136, vec3( 0.5 ) );
   vec3 n4 = mix( 2.0 * (vec3(1.0) - lml136) * (vec3(1.0) - lmb136), 2.0 * lml136 * lmb136, e4 );
   lmres136 = clamp( mix( lml136, n4, uAlphaMix136 ), 0.0, 1.0 );
 }
 gl_FragColor.rgb = lmres136;
`+(n.lightOcclusion136?` if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= aoC136; }
`:"");e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+b):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+b)}let t=n.gradient136;if(t&&Array.isArray(t.colors)&&t.colors.length===10){e.uniforms.uGradC136={value:t.colors.map(u=>new r.Vector4(u[0],u[1],u[2],u[3]))},e.uniforms.uGradS136={value:t.steps.slice(0,10)},e.uniforms.uGradOff136={value:new r.Vector2(t.offset[0],t.offset[1])},e.uniforms.uGradMorph136={value:new r.Vector2(t.morph[0],t.morph[1])},e.uniforms.uGradAngle136={value:t.angle},e.uniforms.uGradType136={value:t.type},e.uniforms.uGradSmooth136={value:t.smooth?1:0},e.uniforms.uGradCA136={value:Math.min(1,Math.max(0,t.calpha))},e.vertexShader=`#define USE_UV
`+e.vertexShader,e.fragmentShader=`#define USE_UV
`+e.fragmentShader;let m=`uniform vec4 uGradC136[10];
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
`;e.fragmentShader.includes("#include <common>")?e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+m):e.fragmentShader=m+e.fragmentShader;let f=`
 diffuseColor.rgb = mix( diffuseColor.rgb, grad136( vUv ), uGradCA136 );
`;e.fragmentShader.includes("#include <map_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>"+f):e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>"+f)}let a=n.transmission136;if(a&&Number.isFinite(a.alpha)&&a.alpha>0){e.uniforms.tMixA136={value:Math.min(1,a.alpha)};let m=u=>u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4);e.uniforms.tMixC136={value:new r.Vector3(...(Array.isArray(a.target)&&a.target.length===3?a.target:[0,0,0]).map(m))},e.fragmentShader=`uniform float tMixA136;
uniform vec3 tMixC136;
`+e.fragmentShader;let f=`
 if ( tMixA136 > 0.0 ) gl_FragColor.rgb = clamp( mix( gl_FragColor.rgb, tMixC136, tMixA136 ), 0.0, 1.0 );
`;e.fragmentShader.includes("#include <colorspace_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <colorspace_fragment>","#include <colorspace_fragment>"+f):e.fragmentShader.includes("#include <encodings_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <encodings_fragment>","#include <encodings_fragment>"+f):c("phongTransmission136",new Error("no colour-space include to anchor the transmission mix"))}let S=n.lightOcclusion136?"":`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= aoC136; }
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+S):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+S)}if(o.isMeshStandardMaterial){e.uniforms.aoMap136=d.aoMap136,e.uniforms.aoOn136=d.aoOn136,e.uniforms.aoRes136=d.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec2 aoRes136;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>","#include <lights_fragment_end>");let i=`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= aoC136; }
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+i):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+i)}};let w=globalThis.__PHROUTE136===!0,v=!!(n.stack136&&!(o.isMeshPhysicalMaterial&&n.stack136.unlit===!0));v&&_(import("./stackColor136-X5ORMI3A.js").then(({applyStackColor136:e})=>{let l=o.userData.stackColor136Result=e(r,o,n.stack136);l.ok||c("stackColor136",new Error(l.reason||"stack"))}).catch(e=>c("stackColor136",e))),n.matcap136&&!v&&_(import("./matcap136-AE3FKVR6.js").then(({applyMatcap136:e})=>{(o.userData.matcap136Result=e(r,o,{...n.matcap136,colour:n.colorRGB136||null,colAlpha:Number.isFinite(n.colorCalpha136)?n.colorCalpha136:1})).ok||s("lightingFailed")}).catch(e=>c("matcap136",e))),n.pattern136&&_(import("./pattern136-ZQQF4MN4.js").then(({applyPattern136:e})=>{let l=o.userData.pattern136Result=e(r,o,n.pattern136);l.ok||c("pattern136",new Error(l.reason||"pattern"))}).catch(e=>c("pattern136",e))),n.texture136&&_(import("./textureStandard136-H27OWYLC.js").then(({applyTextureStd136:e})=>{let l=o.userData.texture136Result=e(r,o,n.texture136);s(l.ok?"applied":"anchorFailed")}).catch(()=>s("anchorFailed"))),n.fresnel136&&_(import("./fresnel136-CP5GXLNH.js").then(({applyFresnel136:e})=>{(o.userData.fresnel136Result=e(r,o,n.fresnel136)).ok||s("lightingFailed")}).catch(e=>c("fresnel136",e)))}var p=new Set,_=r=>(p.add(r),r.finally(()=>p.delete(r)),r);typeof window<"u"&&(window.__patch136Pending136=p,window.__patch136Ready=async()=>{let r=0;for(;p.size&&r++<50;)await Promise.allSettled([...p]);return p.size});function P(r,o={}){o.color!==void 0&&r.color.copy(h(M,o.color));let n=o.physical136;n&&r.isMeshStandardMaterial&&(Number.isFinite(n.roughness)&&(r.roughness=n.roughness),Number.isFinite(n.metalness)&&(r.metalness=n.metalness)),r.userData.irState={...r.userData.irState,...o}}export{P as applyPhysical136,G as finishPhysical136};
