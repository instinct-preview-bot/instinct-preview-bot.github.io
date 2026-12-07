import{a as c}from"./chunk-BLCWZS4L.js";import{c as d,d as s}from"./chunk-JP7IZYDR.js";import"./chunk-5SW6ZP6Y.js";import"./chunk-WOT6VMZA.js";function M(a,o,n){o.onBeforeCompile=e=>{if(typeof window<"u"&&(window.__aoCompiles=(window.__aoCompiles??0)+1),typeof window<"u"){let i=o.isMeshPhongMaterial?"phong":"other";(window.__frag136=window.__frag136||{})[i]=e.fragmentShader,window.__uni136=window.__uni136||{},window.__uni136[i]=e.uniforms}(typeof window>"u"||window.__envPresent136)&&(e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
	irradiance = vec3( 0.0 );`));let l=n.postStack136;if(l&&Array.isArray(l.layers)&&l.layers.length){let i=l.layers.slice(0,4);for(;i.length<4;)i.push({kind:0,alpha:0,mode:0,rgb:[0,0,0]});e.uniforms.uPsN136={value:l.layers.length},e.uniforms.uPsLA136={value:Math.min(1,Math.max(0,l.lightAlpha))},e.uniforms.uPsLM136={value:l.lightMode},e.uniforms.uPsK136={value:i.map(r=>r.kind)},e.uniforms.uPsA136={value:i.map(r=>Math.min(1,Math.max(0,r.alpha)))},e.uniforms.uPsM136={value:i.map(r=>r.mode)},e.uniforms.uPsC136={value:i.map(r=>new a.Vector3(...r.rgb||[0,0,0]))},e.fragmentShader=`uniform float uPsN136; uniform float uPsLA136; uniform float uPsLM136;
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
`;for(let r=0;r<4;r++){let p=n.texture136?"texture2D( map, vMapUv ).rgb":"vec3(1.0)",f=n.matcap136?"gMc136":"vec3(1.0)";t+=` if ( uPsN136 > ${r}.5 ) { vec3 s136 = uPsK136[${r}] < 0.5 ? uPsC136[${r}] : ( uPsK136[${r}] < 1.5 ? ${p} : ${f} ); h136 = lce2_136( h136, s136, uPsA136[${r}], uPsM136[${r}] ); }
`}t+=` gl_FragColor.rgb = h136; }
`,e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+t):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+t)}if(o.isMeshPhongMaterial){e.uniforms.aoMap136=c.aoMap136,e.uniforms.aoOn136=c.aoOn136,e.uniforms.aoRes136=c.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec2 aoRes136;
`+e.fragmentShader;let i=Number.isFinite(n.alphaMix138)?Math.min(Math.max(n.alphaMix138,0),1):1;if(i<1){let f=new a.Color(n.color??"#cccccc");e.uniforms.uAlphaMix136={value:i},typeof window<"u"&&(window.__mixList136=window.__mixList136||[]).push({f:e.fragmentShader,u:e.uniforms}),e.uniforms.uUnlit136={value:new a.Vector3(f.r,f.g,f.b)};let m=Number.isFinite(n.lightMode136)?n.lightMode136:0;e.uniforms.uLightMode136={value:m},typeof window<"u"&&(window.__modeList136=window.__modeList136||[]).push({mesh:o.name||o.uuid,u:e.uniforms,lMode:m}),e.fragmentShader=`uniform float uAlphaMix136;
uniform float uLightMode136;
uniform vec3 uUnlit136;
`+e.fragmentShader;let u=`
 vec3 alb136 = diffuseColor.rgb;
`;e.fragmentShader.includes("#include <map_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>"+u):e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>"+u);let _=`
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
`+(n.lightOcclusion136?` if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb -= ( reflectedLight.directDiffuse + reflectedLight.indirectDiffuse ) * ( 1.0 - aoC136 ); }
`:"");e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+_):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+_)}let t=n.gradient136;if(t&&Array.isArray(t.colors)&&t.colors.length===10){e.uniforms.uGradC136={value:t.colors.map(u=>new a.Vector4(u[0],u[1],u[2],u[3]))},e.uniforms.uGradS136={value:t.steps.slice(0,10)},e.uniforms.uGradOff136={value:new a.Vector2(t.offset[0],t.offset[1])},e.uniforms.uGradMorph136={value:new a.Vector2(t.morph[0],t.morph[1])},e.uniforms.uGradAngle136={value:t.angle},e.uniforms.uGradType136={value:t.type},e.uniforms.uGradSmooth136={value:t.smooth?1:0},e.uniforms.uGradCA136={value:Math.min(1,Math.max(0,t.calpha))},e.vertexShader=`#define USE_UV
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
`;e.fragmentShader.includes("#include <common>")?e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+f):e.fragmentShader=f+e.fragmentShader;let m=`
 diffuseColor.rgb = mix( diffuseColor.rgb, grad136( vUv ), uGradCA136 );
`;e.fragmentShader.includes("#include <map_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>"+m):e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>"+m)}let r=n.transmission136;if(r&&Number.isFinite(r.alpha)&&r.alpha>0){e.uniforms.tMixA136={value:Math.min(1,r.alpha)};let f=u=>u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4);e.uniforms.tMixC136={value:new a.Vector3(...(Array.isArray(r.target)&&r.target.length===3?r.target:[0,0,0]).map(f))},e.fragmentShader=`uniform float tMixA136;
uniform vec3 tMixC136;
`+e.fragmentShader;let m=`
 if ( tMixA136 > 0.0 ) gl_FragColor.rgb = clamp( mix( gl_FragColor.rgb, tMixC136, tMixA136 ), 0.0, 1.0 );
`;e.fragmentShader.includes("#include <colorspace_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <colorspace_fragment>","#include <colorspace_fragment>"+m):e.fragmentShader.includes("#include <encodings_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <encodings_fragment>","#include <encodings_fragment>"+m):s("phongTransmission136",new Error("no colour-space include to anchor the transmission mix"))}let p=n.lightOcclusion136?"":`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb -= ( reflectedLight.directDiffuse + reflectedLight.indirectDiffuse ) * ( 1.0 - aoC136 ); }
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+p):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+p)}if(o.isMeshStandardMaterial){e.uniforms.aoMap136=c.aoMap136,e.uniforms.aoOn136=c.aoOn136,e.uniforms.aoRes136=c.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec2 aoRes136;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= RECIPROCAL_PI;
        // 834q: the runtime does not scale the indirect terms by AO here - it subtracts the whole diffuse term once,
        // after lighting (the aoC136 line at opaque_fragment). Anchor kept, scaling dropped.`);let i=`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb -= ( reflectedLight.directDiffuse + reflectedLight.indirectDiffuse ) * ( 1.0 - aoC136 ); }
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+i):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+i)}},n.matcap136&&h(import("./matcap136-UBPMQRL4.js").then(({applyMatcap136:e})=>{(o.userData.matcap136Result=e(a,o,{...n.matcap136,colour:n.colorRGB136||null,colAlpha:Number.isFinite(n.colorCalpha136)?n.colorCalpha136:1})).ok||d("lightingFailed")}).catch(e=>s("matcap136",e))),n.texture136&&h(import("./textureStandard136-H4V6BJEY.js").then(({applyTextureStd136:e})=>{let l=o.userData.texture136Result=e(a,o,n.texture136);d(l.ok?"applied":"anchorFailed")}).catch(()=>d("anchorFailed"))),n.fresnel136&&h(import("./fresnel136-RWJRGORC.js").then(({applyFresnel136:e})=>{(o.userData.fresnel136Result=e(a,o,n.fresnel136)).ok||d("lightingFailed")}).catch(e=>s("fresnel136",e)))}var g=new Set,h=a=>(g.add(a),a.finally(()=>g.delete(a)),a);typeof window<"u"&&(window.__patch136Pending136=g,window.__patch136Ready=async()=>{let a=0;for(;g.size&&a++<50;)await Promise.allSettled([...g]);return g.size});function x(a,o={}){o.color!==void 0&&a.color.set(o.color);let n=o.physical136;n&&a.isMeshStandardMaterial&&(Number.isFinite(n.roughness)&&(a.roughness=n.roughness),Number.isFinite(n.metalness)&&(a.metalness=n.metalness)),a.userData.irState={...a.userData.irState,...o}}export{x as applyPhysical136,M as finishPhysical136};
