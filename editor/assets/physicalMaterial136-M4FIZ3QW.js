import{a as m}from"./chunk-DKDC2EFK.js";import{c as s,d}from"./chunk-JP7IZYDR.js";import"./chunk-KMVUD5WP.js";import"./chunk-WOT6VMZA.js";function M(a,i,n){i.onBeforeCompile=e=>{if(typeof window<"u"&&(window.__aoCompiles=(window.__aoCompiles??0)+1),typeof window<"u"){let r=i.isMeshPhongMaterial?"phong":"other";(window.__frag136=window.__frag136||{})[r]=e.fragmentShader,window.__uni136=window.__uni136||{},window.__uni136[r]=e.uniforms}(typeof window>"u"||window.__envPresent136)&&(e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
	irradiance = vec3( 0.0 );`)),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.directDiffuse *= PI;
      reflectedLight.directSpecular *= PI;`);let l=n.postStack136;if(l&&Array.isArray(l.layers)&&l.layers.length){let r=l.layers.slice(0,4);for(;r.length<4;)r.push({kind:0,alpha:0,mode:0,rgb:[0,0,0]});e.uniforms.uPsN136={value:l.layers.length},e.uniforms.uPsLA136={value:Math.min(1,Math.max(0,l.lightAlpha))},e.uniforms.uPsLM136={value:l.lightMode},e.uniforms.uPsK136={value:r.map(t=>t.kind)},e.uniforms.uPsA136={value:r.map(t=>Math.min(1,Math.max(0,t.alpha)))},e.uniforms.uPsM136={value:r.map(t=>t.mode)},e.uniforms.uPsC136={value:r.map(t=>new a.Vector3(...t.rgb||[0,0,0]))},e.fragmentShader=`uniform float uPsN136; uniform float uPsLA136; uniform float uPsLM136;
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
 diffuseColor.rgb = vec3(1.0);`);let o=`
 { vec3 h136 = gl_FragColor.rgb; h136 = lce2_136( vec3(1.0), h136, uPsLA136, uPsLM136 );
`;for(let t=0;t<4;t++){let f=n.texture136?"texture2D( map, vMapUv ).rgb":"vec3(1.0)",u=n.matcap136?"gMc136":"vec3(1.0)";o+=` if ( uPsN136 > ${t}.5 ) { vec3 s136 = uPsK136[${t}] < 0.5 ? uPsC136[${t}] : ( uPsK136[${t}] < 1.5 ? ${f} : ${u} ); h136 = lce2_136( h136, s136, uPsA136[${t}], uPsM136[${t}] ); }
`}o+=` gl_FragColor.rgb = h136; }
`,e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+o):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+o)}if(i.isMeshPhongMaterial){e.uniforms.aoMap136=m.aoMap136,e.uniforms.aoOn136=m.aoOn136,e.uniforms.aoRes136=m.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec2 aoRes136;
`+e.fragmentShader;let r=Number.isFinite(n.alphaMix138)?Math.min(Math.max(n.alphaMix138,0),1):1;if(r<1){let f=new a.Color(n.color??"#cccccc");e.uniforms.uAlphaMix136={value:r},typeof window<"u"&&(window.__mixList136=window.__mixList136||[]).push({f:e.fragmentShader,u:e.uniforms}),e.uniforms.uUnlit136={value:new a.Vector3(f.r,f.g,f.b)};let u=Number.isFinite(n.lightMode136)?n.lightMode136:0;e.uniforms.uLightMode136={value:u},typeof window<"u"&&(window.__modeList136=window.__modeList136||[]).push({mesh:i.name||i.uuid,u:e.uniforms,lMode:u}),e.fragmentShader=`uniform float uAlphaMix136;
uniform float uLightMode136;
uniform vec3 uUnlit136;
`+e.fragmentShader;let c=`
 vec3 alb136 = diffuseColor.rgb;
`;e.fragmentShader.includes("#include <map_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>"+c):e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>"+c);let _=`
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
`:"");e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+_):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+_)}let o=n.transmission136;if(o&&Number.isFinite(o.alpha)&&o.alpha>0){e.uniforms.tMixA136={value:Math.min(1,o.alpha)};let f=c=>c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);e.uniforms.tMixC136={value:new a.Vector3(...(Array.isArray(o.target)&&o.target.length===3?o.target:[0,0,0]).map(f))},e.fragmentShader=`uniform float tMixA136;
uniform vec3 tMixC136;
`+e.fragmentShader;let u=`
 if ( tMixA136 > 0.0 ) gl_FragColor.rgb = clamp( mix( gl_FragColor.rgb, tMixC136, tMixA136 ), 0.0, 1.0 );
`;e.fragmentShader.includes("#include <colorspace_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <colorspace_fragment>","#include <colorspace_fragment>"+u):e.fragmentShader.includes("#include <encodings_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <encodings_fragment>","#include <encodings_fragment>"+u):d("phongTransmission136",new Error("no colour-space include to anchor the transmission mix"))}let t=n.lightOcclusion136?"":`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb -= ( reflectedLight.directDiffuse + reflectedLight.indirectDiffuse ) * ( 1.0 - aoC136 ); }
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+t):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+t)}if(i.isMeshStandardMaterial){e.uniforms.aoMap136=m.aoMap136,e.uniforms.aoOn136=m.aoOn136,e.uniforms.aoRes136=m.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec2 aoRes136;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= RECIPROCAL_PI;
        // 834q: the runtime does not scale the indirect terms by AO here - it subtracts the whole diffuse term once,
        // after lighting (the aoC136 line at opaque_fragment). Anchor kept, scaling dropped.`);let r=`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb -= ( reflectedLight.directDiffuse + reflectedLight.indirectDiffuse ) * ( 1.0 - aoC136 ); }
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+r):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+r)}},n.matcap136&&p(import("./matcap136-65BNWP5L.js").then(({applyMatcap136:e})=>{(i.userData.matcap136Result=e(a,i,{...n.matcap136,colour:n.colorRGB136||null,colAlpha:Number.isFinite(n.colorCalpha136)?n.colorCalpha136:1})).ok||s("lightingFailed")}).catch(e=>d("matcap136",e))),n.texture136&&p(import("./textureStandard136-XULYMP26.js").then(({applyTextureStd136:e})=>{let l=i.userData.texture136Result=e(a,i,n.texture136);s(l.ok?"applied":"anchorFailed")}).catch(()=>s("anchorFailed"))),n.fresnel136&&p(import("./fresnel136-RWJRGORC.js").then(({applyFresnel136:e})=>{(i.userData.fresnel136Result=e(a,i,n.fresnel136)).ok||s("lightingFailed")}).catch(e=>d("fresnel136",e)))}var g=new Set,p=a=>(g.add(a),a.finally(()=>g.delete(a)),a);typeof window<"u"&&(window.__patch136Pending136=g,window.__patch136Ready=async()=>{let a=0;for(;g.size&&a++<50;)await Promise.allSettled([...g]);return g.size});function b(a,i={}){i.color!==void 0&&a.color.set(i.color);let n=i.physical136;n&&a.isMeshStandardMaterial&&(Number.isFinite(n.roughness)&&(a.roughness=n.roughness),Number.isFinite(n.metalness)&&(a.metalness=n.metalness)),a.userData.irState={...a.userData.irState,...i}}export{b as applyPhysical136,M as finishPhysical136};
