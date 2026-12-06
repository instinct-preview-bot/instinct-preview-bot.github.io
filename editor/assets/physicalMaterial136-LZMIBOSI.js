import{a as i}from"./chunk-DX2QSCLL.js";import{c as r,d as m}from"./chunk-BMBULMGN.js";import"./chunk-NDZ3Z3TC.js";import"./chunk-WOT6VMZA.js";function p(a,n,o){n.onBeforeCompile=e=>{if(typeof window<"u"&&(window.__aoCompiles=(window.__aoCompiles??0)+1),typeof window<"u"){let t=n.isMeshPhongMaterial?"phong":"other";(window.__frag136=window.__frag136||{})[t]=e.fragmentShader,window.__uni136=window.__uni136||{},window.__uni136[t]=e.uniforms}if((typeof window>"u"||window.__envPresent136)&&(e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
	irradiance = vec3( 0.0 );`)),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.directDiffuse *= PI;
      reflectedLight.directSpecular *= PI;`),n.isMeshPhongMaterial){e.uniforms.aoMap136=i.aoMap136,e.uniforms.aoOn136=i.aoOn136,e.uniforms.aoColor136=i.aoColor136,e.uniforms.aoRes136=i.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
uniform float aoOn136;
uniform vec3 aoColor136;
uniform vec2 aoRes136;
`+e.fragmentShader;let t=Number.isFinite(o.alphaMix138)?Math.min(Math.max(o.alphaMix138,0),1):1;if(t<1){let f=new a.Color(o.color??"#cccccc");e.uniforms.uAlphaMix136={value:t},typeof window<"u"&&(window.__mixList136=window.__mixList136||[]).push({f:e.fragmentShader,u:e.uniforms}),e.uniforms.uUnlit136={value:new a.Vector3(f.r,f.g,f.b)},e.fragmentShader=`uniform float uAlphaMix136;
uniform vec3 uUnlit136;
`+e.fragmentShader;let l=`
 gl_FragColor.rgb = mix( uUnlit136, gl_FragColor.rgb, uAlphaMix136 );
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+l):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+l)}let u=`
 if ( aoOn136 > 0.5 ) { float aoC136 = texture2D( aoMap136, gl_FragCoord.xy / aoRes136 ).r; reflectedLight.indirectDiffuse *= aoC136; gl_FragColor.rgb *= mix( aoColor136, vec3( 1.0 ), aoC136 ); }
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+u):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+u)}if(n.isMeshStandardMaterial){e.uniforms.aoMap136=i.aoMap136,e.uniforms.aoOn136=i.aoOn136,e.uniforms.aoColor136=i.aoColor136,e.uniforms.aoRes136=i.aoRes136,e.fragmentShader=`uniform sampler2D aoMap136;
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
`;e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+t):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+t)}},o.matcap136&&import("./matcap136-Q2JXZEOB.js").then(({applyMatcap136:e})=>{(n.userData.matcap136Result=e(a,n,o.matcap136)).ok||r("lightingFailed")}).catch(e=>m("matcap136",e)),o.texture136&&import("./textureStandard136-QPURL6NC.js").then(({applyTextureStd136:e})=>{let t=n.userData.texture136Result=e(a,n,o.texture136);r(t.ok?"applied":"anchorFailed")}).catch(()=>r("anchorFailed"))}function d(a,n={}){n.color!==void 0&&a.color.set(n.color);let o=n.physical136;o&&a.isMeshStandardMaterial&&(Number.isFinite(o.roughness)&&(a.roughness=o.roughness),Number.isFinite(o.metalness)&&(a.metalness=o.metalness)),a.userData.irState={...a.userData.irState,...n}}export{d as applyPhysical136,p as finishPhysical136};
