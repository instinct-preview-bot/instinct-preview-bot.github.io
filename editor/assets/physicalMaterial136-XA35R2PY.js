import{b as i,d as b,e as C}from"./chunk-CZQJU64R.js";import{a as M,b as p}from"./chunk-RCVMYUOZ.js";import{c as _,d as g}from"./chunk-JP7IZYDR.js";import{yb as x}from"./chunk-FTOVU5DX.js";import"./chunk-WOT6VMZA.js";function O(t,n,a){a&&a.lightSeam136&&Number.isFinite(a.lightSeam136.alpha)&&(n.userData.lightSeam136={alpha:a.lightSeam136.alpha,mode:a.lightSeam136.mode}),n.onBeforeCompile=e=>{if(C(n),typeof window<"u"&&(window.__aoCompiles=(window.__aoCompiles??0)+1),typeof window<"u"){let r=n.isMeshPhongMaterial?"phong":"other";(window.__frag136=window.__frag136||{})[r]=e.fragmentShader,window.__uni136=window.__uni136||{},window.__uni136[r]=e.uniforms}(typeof window>"u"||window.__envPresent136)&&i(n,e,"#include <lights_fragment_begin>",`#include <lights_fragment_begin>
	irradiance = vec3( 0.0 );`,"pm1");let u=a.postStack136;if(u&&Array.isArray(u.layers)&&u.layers.length){let r=u.layers.slice(0,4);for(;r.length<4;)r.push({kind:0,alpha:0,mode:0,rgb:[0,0,0]});e.uniforms.uPsN136={value:u.layers.length},e.uniforms.uPsLA136={value:Math.min(1,Math.max(0,u.lightAlpha))},e.uniforms.uPsLM136={value:u.lightMode},e.uniforms.uPsK136={value:r.map(o=>o.kind)},e.uniforms.uPsA136={value:r.map(o=>Math.min(1,Math.max(0,o.alpha)))},e.uniforms.uPsM136={value:r.map(o=>o.mode)},e.uniforms.uPsC136={value:r.map(o=>new t.Vector3(...o.rgb||[0,0,0]))},e.fragmentShader=`uniform float uPsN136; uniform float uPsLA136; uniform float uPsLM136;
uniform float uPsK136[4]; uniform float uPsA136[4]; uniform float uPsM136[4]; uniform vec3 uPsC136[4];
vec3 lce2_136( vec3 a, vec3 b, float al, float mo ) {
  if ( mo < 0.5 ) return mix( a, b, al );
  if ( mo < 1.5 ) return mix( a, a * b, al );
  if ( mo < 2.5 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  vec3 e = step( a, vec3( 0.5 ) );
  vec3 n = mix( 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, e );
  return clamp( mix( a, n, al ), 0.0, 1.0 );
}
`+e.fragmentShader,e.fragmentShader.includes("#include <map_fragment>")?i(n,e,"#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = vec3(1.0);`,"pm2"):i(n,e,"#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = vec3(1.0);`,"pm3");let l=`
 { vec3 h136 = gl_FragColor.rgb; h136 = lce2_136( vec3(1.0), h136, uPsLA136, uPsLM136 );
`;for(let o=0;o<4;o++){let v=a.texture136?"texture2D( map, vMapUv ).rgb":"vec3(1.0)",f=a.matcap136?"gMc136":"vec3(1.0)";l+=` if ( uPsN136 > ${o}.5 ) { vec3 s136 = uPsK136[${o}] < 0.5 ? uPsC136[${o}] : ( uPsK136[${o}] < 1.5 ? ${v} : ${f} ); h136 = lce2_136( h136, s136, uPsA136[${o}], uPsM136[${o}] ); }
`}l+=` gl_FragColor.rgb = h136; }
`,e.fragmentShader.includes("#include <opaque_fragment>")?i(n,e,"#include <opaque_fragment>","#include <opaque_fragment>"+l,"pm4"):i(n,e,"#include <output_fragment>","#include <output_fragment>"+l,"pm5")}let s=globalThis.__SEAM136===!0?a.lightSeam136:null;if(s&&Number.isFinite(s.alpha)){let r=typeof globalThis<"u"&&globalThis.__SEAMPROBE136===!0;if(e.uniforms.uSeamA136={value:Number.isFinite(globalThis.__SEAMA136)?Number(globalThis.__SEAMA136):s.alpha},e.uniforms.uSeamM136={value:Number.isFinite(globalThis.__SEAMM136)?Number(globalThis.__SEAMM136):Number.isFinite(s.mode)?s.mode:0},e.fragmentShader=`uniform float uSeamA136;
uniform float uSeamM136;
vec3 lceS136( vec3 a, vec3 b, float al, float mo ) {
  if ( mo < 0.5 ) return mix( a, b, al );
  if ( mo < 1.5 ) return mix( a, a * b, al );
  if ( mo < 2.5 ) return mix( a, vec3( 1.0 ) - ( vec3( 1.0 ) - a ) * ( vec3( 1.0 ) - b ), al );
  vec3 e = step( a, vec3( 0.5 ) );
  vec3 n = mix( 2.0 * ( vec3( 1.0 ) - a ) * ( vec3( 1.0 ) - b ), 2.0 * a * b, e );
  return clamp( mix( a, n, al ), 0.0, 1.0 );
}
`+e.fragmentShader,e.fragmentShader.includes("#include <color_fragment>")&&i(n,e,"#include <color_fragment>",`#include <color_fragment>
 vec3 seamC136 = diffuseColor.rgb;`,"pm6"),e.fragmentShader.includes("#include <lights_fragment_begin>")){i(n,e,"#include <lights_fragment_begin>",`vec3 seamD136 = diffuseColor.rgb;
#include <lights_fragment_begin>`,"pm7");let l=Number(globalThis.__SEAMPROBE136===!0?2:globalThis.__SEAMPROBE136||0),o=l===1?`
 gl_FragColor.rgb = seamD136;
/*SEAM136_END*/
`:l===2?`
 vec3 seamB136 = gl_FragColor.rgb;
/*SEAM136_END*/
`:`
 gl_FragColor.rgb = lceS136( seamD136, gl_FragColor.rgb, uSeamA136, uSeamM136 );
/*SEAM136_END*/
`;e.fragmentShader.includes("#include <opaque_fragment>")?i(n,e,"#include <opaque_fragment>","#include <opaque_fragment>"+o,"pm8"):i(n,e,"#include <output_fragment>","#include <output_fragment>"+o,"pm9"),typeof window<"u"&&(window.__seamList136=window.__seamList136||[]).push({mat:n.name||n.uuid,alpha:s.alpha,mode:s.mode,probe:r})}}if(n.isMeshPhongMaterial){e.uniforms.aoMap136=p.aoMap136,e.uniforms.aoOn136=p.aoOn136,e.uniforms.aoRes136=p.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec2 aoRes136;
`+e.fragmentShader;let r=Number.isFinite(a.alphaMix138)?Math.min(Math.max(a.alphaMix138,0),1):1;if(r<1){let f=M(t,a.color);e.uniforms.uAlphaMix136={value:r},typeof window<"u"&&(window.__mixList136=window.__mixList136||[]).push({f:e.fragmentShader,u:e.uniforms}),e.uniforms.uUnlit136={value:new t.Vector3(f.r,f.g,f.b)};let c=Number.isFinite(a.lightMode136)?a.lightMode136:0;e.uniforms.uLightMode136={value:c},n.userData.__amix136={aMix:r,lMode:c},typeof window<"u"&&(window.__modeList136=window.__modeList136||[]).push({mesh:n.name||n.uuid,u:e.uniforms,lMode:c}),e.fragmentShader=`uniform float uAlphaMix136;
uniform float uLightMode136;
uniform vec3 uUnlit136;
`+e.fragmentShader;let m=`
 vec3 alb136 = diffuseColor.rgb;
`;e.fragmentShader.includes("#include <map_fragment>")?i(n,e,"#include <map_fragment>","#include <map_fragment>"+m,"pm10"):i(n,e,"#include <color_fragment>","#include <color_fragment>"+m,"pm11");let A=globalThis.__HEMI136===!0?`
 vec3 hUp136 = normalize( vec3( 0.0, 0.9081, 0.4187 ) );
 float hW136 = 0.5 + 0.5 * dot( normalize( normal ), hUp136 );
 vec3 hIrr136 = mix( vec3( 0.5098 ), vec3( 0.8275 ), hW136 ) * PI * RECIPROCAL_PI;
 gl_FragColor.rgb += alb136 * hIrr136;
`:"",w=globalThis.__SEAM136===!0?"":A+`
 vec3 lmb136 = alb136; vec3 lml136 = gl_FragColor.rgb;
 vec3 lmres136 = lmb136;
 if ( uLightMode136 < 0.5 ) { lmres136 = mix( lmb136, lml136, uAlphaMix136 ); }
 else if ( uLightMode136 < 1.5 ) { lmres136 = mix( lmb136, lmb136 * lml136, uAlphaMix136 ); }
 else if ( uLightMode136 < 2.5 ) { lmres136 = mix( lmb136, vec3(1.0) - (vec3(1.0) - lmb136) * (vec3(1.0) - lml136), uAlphaMix136 ); }
 else if ( uLightMode136 < 3.5 ) {
   // 836light5: mode 3 does not blend after lighting. three's lighting already produces the value the reference shows
   // for both mode-3 materials - wall lit 48.8 against a reference of 49.9, chair lit 242.8/202.9/4.2 against
   // 242.1/208.1/7.2 - so a second blend between the albedo and that result applies the light layer twice, once
   // inside the lighting and once on top of it, and the damage scales with the record's alpha (0.43 costs the chair
   // ~6 of green, 0.72 costs the wall 14 across the board). The record's weight is NOT dropped: it is applied where
   // it already shows, in the lit value. Measured invariant: the lit value does not move with alpha (LIT136 at
   // alphaMix 0 and at the record's own value are identical on all three objects).
   lmres136 = lml136;
 } else {
   // negative control: mode 3 with the operands NOT swapped (a = albedo, b = lit)
   vec3 e4 = step( lmb136, vec3( 0.5 ) );
   vec3 n4 = mix( 2.0 * (vec3(1.0) - lmb136) * (vec3(1.0) - lml136), 2.0 * lmb136 * lml136, e4 );
   lmres136 = clamp( mix( lmb136, n4, uAlphaMix136 ), 0.0, 1.0 );
 }
 gl_FragColor.rgb = lmres136;
`+(globalThis.__LIT136===!0?` gl_FragColor.rgb = lml136;
`:"")+(globalThis.__ACC136===!0?` gl_FragColor.rgb = diffuseColor.rgb;
`:"")+(globalThis.__ALB136===!0?` gl_FragColor.rgb = lmb136;
`:"")+(a.lightOcclusion136?` if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= aoC136; }
`:"");e.fragmentShader.includes("#include <opaque_fragment>")?i(n,e,"#include <opaque_fragment>","#include <opaque_fragment>"+w,"pm12"):i(n,e,"#include <output_fragment>","#include <output_fragment>"+w,"pm13"),b(n,"LIT136",50),b(n,"ALB136",50),globalThis.__PROBETEST136===!0&&b(n,"TESTBAD",60)}let l=a.gradient136;if(l&&Array.isArray(l.colors)&&l.colors.length===10){e.uniforms.uGradC136={value:l.colors.map(m=>new t.Vector4(m[0],m[1],m[2],m[3]))},e.uniforms.uGradS136={value:l.steps.slice(0,10)},e.uniforms.uGradOff136={value:new t.Vector2(l.offset[0],l.offset[1])},e.uniforms.uGradMorph136={value:new t.Vector2(l.morph[0],l.morph[1])},e.uniforms.uGradAngle136={value:l.angle},e.uniforms.uGradType136={value:l.type},e.uniforms.uGradSmooth136={value:l.smooth?1:0},e.uniforms.uGradCA136={value:Math.min(1,Math.max(0,l.calpha))},e.vertexShader=`#define USE_UV
`+e.vertexShader,e.fragmentShader=`#define USE_UV
`+e.fragmentShader;let f=`uniform vec4 uGradC136[10];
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
`;e.fragmentShader.includes("#include <common>")?i(n,e,"#include <common>",`#include <common>
`+f,"pm14"):e.fragmentShader=f+e.fragmentShader;let c=`
 diffuseColor.rgb = mix( diffuseColor.rgb, grad136( vUv ), uGradCA136 );
`;e.fragmentShader.includes("#include <map_fragment>")?i(n,e,"#include <map_fragment>","#include <map_fragment>"+c,"pm15"):i(n,e,"#include <color_fragment>","#include <color_fragment>"+c,"pm16")}let o=a.transmission136;if(o&&Number.isFinite(o.alpha)&&o.alpha>0){e.uniforms.tMixA136={value:Math.min(1,o.alpha)};let f=m=>m<=.04045?m/12.92:Math.pow((m+.055)/1.055,2.4);e.uniforms.tMixC136={value:new t.Vector3(...(Array.isArray(o.target)&&o.target.length===3?o.target:[0,0,0]).map(f))},e.fragmentShader=`uniform float tMixA136;
uniform vec3 tMixC136;
`+e.fragmentShader;let c=`
 if ( tMixA136 > 0.0 ) gl_FragColor.rgb = clamp( mix( gl_FragColor.rgb, tMixC136, tMixA136 ), 0.0, 1.0 );
`;e.fragmentShader.includes("#include <colorspace_fragment>")?i(n,e,"#include <colorspace_fragment>","#include <colorspace_fragment>"+c,"pm17"):e.fragmentShader.includes("#include <encodings_fragment>")?i(n,e,"#include <encodings_fragment>","#include <encodings_fragment>"+c,"pm18"):g("phongTransmission136",new Error("no colour-space include to anchor the transmission mix"))}let v=a.lightOcclusion136?"":`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= aoC136; }
`;e.fragmentShader.includes("#include <opaque_fragment>")?i(n,e,"#include <opaque_fragment>","#include <opaque_fragment>"+v,"pm19"):i(n,e,"#include <output_fragment>","#include <output_fragment>"+v,"pm20")}if(n.isMeshStandardMaterial){e.uniforms.aoMap136=p.aoMap136,e.uniforms.aoOn136=p.aoOn136,e.uniforms.aoRes136=p.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec2 aoRes136;
`+e.fragmentShader,i(n,e,"#include <lights_fragment_end>","#include <lights_fragment_end>","pm21");let r=`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= aoC136; }
`;e.fragmentShader.includes("#include <opaque_fragment>")?i(n,e,"#include <opaque_fragment>","#include <opaque_fragment>"+r,"pm22"):i(n,e,"#include <output_fragment>","#include <output_fragment>"+r,"pm23")}};let y=globalThis.__PHROUTE136===!0,S=!!(a.stack136&&!(n.isMeshPhysicalMaterial&&a.stack136.unlit===!0));S&&h(import("./stackColor136-V3FMMWAP.js").then(({applyStackColor136:e})=>{let u=n.userData.stackColor136Result=e(t,n,a.stack136);u.ok||g("stackColor136",new Error(u.reason||"stack"))}).catch(e=>g("stackColor136",e))),a.matcap136&&!S&&h(import("./matcap136-AE3FKVR6.js").then(({applyMatcap136:e})=>{(n.userData.matcap136Result=e(t,n,{...a.matcap136,colour:a.colorRGB136||null,colAlpha:Number.isFinite(a.colorCalpha136)?a.colorCalpha136:1})).ok||_("lightingFailed")}).catch(e=>g("matcap136",e))),a.pattern136&&h(import("./pattern136-U2JK4DAM.js").then(({applyPattern136:e})=>{let u=n.userData.pattern136Result=e(t,n,a.pattern136);u.ok||g("pattern136",new Error(u.reason||"pattern"))}).catch(e=>g("pattern136",e))),a.texture136&&h(import("./textureStandard136-H27OWYLC.js").then(({applyTextureStd136:e})=>{let u=n.userData.texture136Result=e(t,n,a.texture136);_(u.ok?"applied":"anchorFailed")}).catch(()=>_("anchorFailed"))),a.fresnel136&&h(import("./fresnel136-CP5GXLNH.js").then(({applyFresnel136:e})=>{(n.userData.fresnel136Result=e(t,n,a.fresnel136)).ok||_("lightingFailed")}).catch(e=>g("fresnel136",e)))}var d=new Set,h=t=>(d.add(t),t.finally(()=>d.delete(t)),t);typeof window<"u"&&(window.__patch136Pending136=d,window.__patch136Ready=async()=>{let t=0;for(;d.size&&t++<50;)await Promise.allSettled([...d]);return d.size});function T(t,n={}){n.color!==void 0&&t.color.copy(M(x,n.color));let a=n.physical136;a&&t.isMeshStandardMaterial&&(Number.isFinite(a.roughness)&&(t.roughness=a.roughness),Number.isFinite(a.metalness)&&(t.metalness=a.metalness)),t.userData.irState={...t.userData.irState,...n}}export{T as applyPhysical136,O as finishPhysical136};
