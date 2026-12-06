import{a as r}from"./chunk-DX2QSCLL.js";import{c as g,d as m}from"./chunk-7GAPNSTQ.js";import"./chunk-NDZ3Z3TC.js";import"./chunk-WOT6VMZA.js";function s(o,a,n){a.onBeforeCompile=e=>{if(typeof window<"u"&&(window.__aoCompiles=(window.__aoCompiles??0)+1),typeof window<"u"){let t=a.isMeshPhongMaterial?"phong":"other";(window.__frag136=window.__frag136||{})[t]=e.fragmentShader,window.__uni136=window.__uni136||{},window.__uni136[t]=e.uniforms}if((typeof window>"u"||window.__envPresent136)&&(e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
	irradiance = vec3( 0.0 );`)),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.directDiffuse *= PI;
      reflectedLight.directSpecular *= PI;`),a.isMeshPhongMaterial){e.uniforms.aoMap136=r.aoMap136,e.uniforms.aoOn136=r.aoOn136,e.uniforms.aoColor136=r.aoColor136,e.uniforms.aoRes136=r.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec3 aoColor136;
uniform vec2 aoRes136;
`+e.fragmentShader;let t=Number.isFinite(n.alphaMix138)?Math.min(Math.max(n.alphaMix138,0),1):1;if(t<1){let l=new o.Color(n.color??"#cccccc");e.uniforms.uAlphaMix136={value:t},typeof window<"u"&&(window.__mixList136=window.__mixList136||[]).push({f:e.fragmentShader,u:e.uniforms}),e.uniforms.uUnlit136={value:new o.Vector3(l.r,l.g,l.b)},e.fragmentShader=`uniform float uAlphaMix136;
uniform vec3 uUnlit136;
`+e.fragmentShader;let u=`
 vec3 alb136 = diffuseColor.rgb;
`;e.fragmentShader.includes("#include <map_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>"+u):e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>"+u);let f=`
 gl_FragColor.rgb = mix( alb136, gl_FragColor.rgb, uAlphaMix136 );
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+f):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+f)}let i=n.transmission136;if(i&&Number.isFinite(i.alpha)&&i.alpha>0){e.uniforms.tMixA136={value:Math.min(1,i.alpha)};let l=f=>f<=.04045?f/12.92:Math.pow((f+.055)/1.055,2.4);e.uniforms.tMixC136={value:new o.Vector3(...(Array.isArray(i.target)&&i.target.length===3?i.target:[0,0,0]).map(l))},e.fragmentShader=`uniform float tMixA136;
uniform vec3 tMixC136;
`+e.fragmentShader;let u=`
 if ( tMixA136 > 0.0 ) gl_FragColor.rgb = clamp( mix( gl_FragColor.rgb, tMixC136, tMixA136 ), 0.0, 1.0 );
`;e.fragmentShader.includes("#include <colorspace_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <colorspace_fragment>","#include <colorspace_fragment>"+u):e.fragmentShader.includes("#include <encodings_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <encodings_fragment>","#include <encodings_fragment>"+u):m("phongTransmission136",new Error("no colour-space include to anchor the transmission mix"))}let c=`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; reflectedLight.indirectDiffuse *= aoC136; gl_FragColor.rgb *= mix( aoColor136, vec3( 1.0 ), aoC136 ); }
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+c):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+c)}if(a.isMeshStandardMaterial){e.uniforms.aoMap136=r.aoMap136,e.uniforms.aoOn136=r.aoOn136,e.uniforms.aoColor136=r.aoColor136,e.uniforms.aoRes136=r.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec3 aoColor136;
uniform vec2 aoRes136;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= RECIPROCAL_PI;
        float aoF136 = aoOn136 > 0.5 ? texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r : 1.0;
        float dotNV136 = clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 );
        reflectedLight.indirectDiffuse *= aoF136;
        reflectedLight.indirectSpecular *= clamp( pow( dotNV136 + aoF136, exp2( -16.0 * material.roughness - 1.0 ) ) - 1.0 + aoF136, 0.0, 1.0 );`);let t=`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; gl_FragColor.rgb *= mix( aoColor136, vec3( 1.0 ), aoC136 ); }
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+t):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+t)}},n.matcap136&&import("./matcap136-P6P7P4HS.js").then(({applyMatcap136:e})=>{(a.userData.matcap136Result=e(o,a,n.matcap136)).ok||g("lightingFailed")}).catch(e=>m("matcap136",e)),n.texture136&&import("./textureStandard136-VOOETTPY.js").then(({applyTextureStd136:e})=>{let t=a.userData.texture136Result=e(o,a,n.texture136);g(t.ok?"applied":"anchorFailed")}).catch(()=>g("anchorFailed")),n.fresnel136&&import("./fresnel136-VYFEHZZT.js").then(({applyFresnel136:e})=>{(a.userData.fresnel136Result=e(o,a,n.fresnel136)).ok||g("lightingFailed")}).catch(e=>m("fresnel136",e))}function _(o,a={}){a.color!==void 0&&o.color.set(a.color);let n=a.physical136;n&&o.isMeshStandardMaterial&&(Number.isFinite(n.roughness)&&(o.roughness=n.roughness),Number.isFinite(n.metalness)&&(o.metalness=n.metalness)),o.userData.irState={...o.userData.irState,...a}}export{_ as applyPhysical136,s as finishPhysical136};
