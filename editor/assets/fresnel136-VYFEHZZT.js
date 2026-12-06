import"./chunk-WOT6VMZA.js";var r="#include <color_fragment>",i=`float fTerm136 = fBias136 + fScale136 * pow( abs( fFactor136 + dot( normalize( vWPos136 - cameraPosition ), normalize( inverseTransformDirection( vNormal, viewMatrix ) ) ) ), fInt136 );
	float fLa136 = clamp( fTerm136, 0.0, 1.0 ) * fAlpha136;
	float fCa136 = fLa136 / clamp( fLa136 + fAccum136, 0.00001, 1.0 );
	diffuseColor.rgb = mix( diffuseColor.rgb, fColour136, fCa136 );`;function v(l,e,o){if(!e||!(e.isMeshStandardMaterial||e.isMeshPhysicalMaterial||e.isMeshPhongMaterial||e.isMeshLambertMaterial))return{ok:!1,reason:"fresnel: material kind not supported"};let c=e.onBeforeCompile,f=e.customProgramCacheKey,s={fColour136:{value:new l.Color(o.colour)},fBias136:{value:o.bias},fScale136:{value:o.scale},fInt136:{value:o.intensity},fFactor136:{value:o.factor},fAlpha136:{value:o.alpha},fAccum136:{value:o.accum}},a=!1;return e.onBeforeCompile=(n,t)=>{if(c?.call(e,n,t),!n.fragmentShader.includes(r)||!n.vertexShader.includes("#include <begin_vertex>")){a=!0;return}Object.assign(n.uniforms,s),n.vertexShader=`varying vec3 vWPos136;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vWPos136 = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),n.fragmentShader=`uniform vec3 fColour136;
uniform float fBias136;
uniform float fScale136;
uniform float fInt136;
uniform float fFactor136;
uniform float fAlpha136;
uniform float fAccum136;
varying vec3 vWPos136;
`+n.fragmentShader.replace(r,r+`
`+i),(globalThis.__F136LOG??=[]).push({type:e.type,has:n.fragmentShader.includes("fTerm136"),vtx:n.vertexShader.includes("vWPos136 ="),key:e.customProgramCacheKey?.()})},e.customProgramCacheKey=()=>"fresnel136+"+(f?f():""),e.needsUpdate=!0,e.userData.fresnel136={bias:o.bias,scale:o.scale,alpha:o.alpha,accum:o.accum},{ok:!a,reason:a?"fresnel: shader anchors missing":void 0}}export{v as applyFresnel136};
