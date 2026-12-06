import{a as r}from"./chunk-DX2QSCLL.js";import{c as g,d as m}from"./chunk-7GAPNSTQ.js";import"./chunk-NDZ3Z3TC.js";import"./chunk-WOT6VMZA.js";function S(n,o,a){o.onBeforeCompile=e=>{if(typeof window<"u"&&(window.__aoCompiles=(window.__aoCompiles??0)+1),typeof window<"u"){let t=o.isMeshPhongMaterial?"phong":"other";(window.__frag136=window.__frag136||{})[t]=e.fragmentShader,window.__uni136=window.__uni136||{},window.__uni136[t]=e.uniforms}if((typeof window>"u"||window.__envPresent136)&&(e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
	irradiance = vec3( 0.0 );`)),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.directDiffuse *= PI;
      reflectedLight.directSpecular *= PI;`),o.isMeshPhongMaterial){e.uniforms.aoMap136=r.aoMap136,e.uniforms.aoOn136=r.aoOn136,e.uniforms.aoColor136=r.aoColor136,e.uniforms.aoRes136=r.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec3 aoColor136;
uniform vec2 aoRes136;
`+e.fragmentShader;let t=Number.isFinite(a.alphaMix138)?Math.min(Math.max(a.alphaMix138,0),1):1;if(t<1){let u=new n.Color(a.color??"#cccccc");e.uniforms.uAlphaMix136={value:t},typeof window<"u"&&(window.__mixList136=window.__mixList136||[]).push({f:e.fragmentShader,u:e.uniforms}),e.uniforms.uUnlit136={value:new n.Vector3(u.r,u.g,u.b)},e.fragmentShader=`uniform float uAlphaMix136;
uniform vec3 uUnlit136;
`+e.fragmentShader;let c=`
 vec3 alb136 = diffuseColor.rgb;
`;e.fragmentShader.includes("#include <map_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>"+c):e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>"+c);let f=`
 gl_FragColor.rgb = mix( alb136, gl_FragColor.rgb, uAlphaMix136 );
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+f):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+f)}let i=a.transmission136;if(i&&Number.isFinite(i.alpha)&&i.alpha>0){e.uniforms.tMixA136={value:Math.min(1,i.alpha)};let u=f=>f<=.04045?f/12.92:Math.pow((f+.055)/1.055,2.4);e.uniforms.tMixC136={value:new n.Vector3(...(Array.isArray(i.target)&&i.target.length===3?i.target:[0,0,0]).map(u))},e.fragmentShader=`uniform float tMixA136;
uniform vec3 tMixC136;
`+e.fragmentShader;let c=`
 if ( tMixA136 > 0.0 ) gl_FragColor.rgb = clamp( mix( gl_FragColor.rgb, tMixC136, tMixA136 ), 0.0, 1.0 );
`;e.fragmentShader.includes("#include <colorspace_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <colorspace_fragment>","#include <colorspace_fragment>"+c):e.fragmentShader.includes("#include <encodings_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <encodings_fragment>","#include <encodings_fragment>"+c):m("phongTransmission136",new Error("no colour-space include to anchor the transmission mix"))}let p=`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; reflectedLight.indirectDiffuse *= aoC136; gl_FragColor.rgb *= mix( aoColor136, vec3( 1.0 ), aoC136 ); }
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+p):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+p)}if(o.isMeshStandardMaterial){e.uniforms.aoMap136=r.aoMap136,e.uniforms.aoOn136=r.aoOn136,e.uniforms.aoColor136=r.aoColor136,e.uniforms.aoRes136=r.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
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
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+t):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+t)}},a.matcap136&&d(import("./matcap136-P6P7P4HS.js").then(({applyMatcap136:e})=>{(o.userData.matcap136Result=e(n,o,a.matcap136)).ok||g("lightingFailed")}).catch(e=>m("matcap136",e))),a.texture136&&d(import("./textureStandard136-NWGX2EAV.js").then(({applyTextureStd136:e})=>{let t=o.userData.texture136Result=e(n,o,a.texture136);g(t.ok?"applied":"anchorFailed")}).catch(()=>g("anchorFailed"))),a.fresnel136&&d(import("./fresnel136-VYFEHZZT.js").then(({applyFresnel136:e})=>{(o.userData.fresnel136Result=e(n,o,a.fresnel136)).ok||g("lightingFailed")}).catch(e=>m("fresnel136",e)))}var l=new Set,d=n=>(l.add(n),n.finally(()=>l.delete(n)),n);typeof window<"u"&&(window.__patch136Pending136=l,window.__patch136Ready=async()=>{let n=0;for(;l.size&&n++<50;)await Promise.allSettled([...l]);return l.size});function h(n,o={}){o.color!==void 0&&n.color.set(o.color);let a=o.physical136;a&&n.isMeshStandardMaterial&&(Number.isFinite(a.roughness)&&(n.roughness=a.roughness),Number.isFinite(a.metalness)&&(n.metalness=a.metalness)),n.userData.irState={...n.userData.irState,...o}}export{h as applyPhysical136,S as finishPhysical136};
