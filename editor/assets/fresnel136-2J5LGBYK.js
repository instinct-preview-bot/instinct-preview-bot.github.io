import{a}from"./chunk-6GSXCE72.js";import"./chunk-C77CTDP2.js";var o="#include <color_fragment>",u=`float fTerm136 = fBias136 + fScale136 * pow( abs( fFactor136 + dot( normalize( vWPos136 - cameraPosition ), normalize( inverseTransformDirection( vNormal, viewMatrix ) ) ) ), fInt136 );
	float fLa136 = clamp( fTerm136, 0.0, 1.0 ) * fAlpha136;
	float fCa136 = fLa136 / clamp( fLa136 + fAccum136, 0.00001, 1.0 );
	diffuseColor.rgb = mix( diffuseColor.rgb, fColour136, fCa136 );`;function m(f,e,r){if(!e||!(e.isMeshStandardMaterial||e.isMeshPhysicalMaterial||e.isMeshPhongMaterial||e.isMeshLambertMaterial))return{ok:!1,reason:"fresnel: material kind not supported"};let l=e.onBeforeCompile,s={fColour136:{value:new f.Color(r.colour)},fBias136:{value:r.bias},fScale136:{value:r.scale},fInt136:{value:r.intensity},fFactor136:{value:r.factor},fAlpha136:{value:r.alpha},fAccum136:{value:r.accum}},t=!1;return e.onBeforeCompile=(n,c)=>{if(l?.call(e,n,c),!n.fragmentShader.includes(o)||!n.vertexShader.includes("#include <begin_vertex>")){t=!0,e.userData.fresnel136Seen=!1,e.userData.fresnel136Error="fresnel: shader anchors missing";return}Object.assign(n.uniforms,s),n.vertexShader=`varying vec3 vWPos136;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vWPos136 = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),n.fragmentShader=`uniform vec3 fColour136;
uniform float fBias136;
uniform float fScale136;
uniform float fInt136;
uniform float fFactor136;
uniform float fAlpha136;
uniform float fAccum136;
varying vec3 vWPos136;
`+n.fragmentShader.replace(o,o+`
`+u),e.userData.fresnel136Seen=!0,delete e.userData.fresnel136Error,(globalThis.__F136LOG??=[]).push({type:e.type,has:n.fragmentShader.includes("fTerm136"),vtx:n.vertexShader.includes("vWPos136 ="),key:e.customProgramCacheKey?.()})},e.userData.fresnel136={bias:r.bias,scale:r.scale,alpha:r.alpha,accum:r.accum},a(e),e.needsUpdate=!0,{ok:!0,pending:!0}}export{m as applyFresnel136};
