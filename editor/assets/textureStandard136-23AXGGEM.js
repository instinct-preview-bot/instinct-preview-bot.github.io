import{a as l,b as f,c as p}from"./chunk-5PLA6Z4D.js";import"./chunk-LWCJJVCI.js";import{a as i,e as c}from"./chunk-BMBULMGN.js";import"./chunk-WOT6VMZA.js";function m(a,t){return new a.Matrix3().setUvTransform(t.offset[0],t.offset[1],t.repeat[0],t.repeat[1],0,0,0).premultiply(new a.Matrix3().makeRotation((t.rotation||0)*Math.PI/180))}var x=`vec2 tUv136(vec2 p, vec2 s){ return (triM136 * vec3((p * 2.0 - 1.0) / (s * 0.5), 1.0) / 2.0 + 0.5).xy; }
	vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
	vec2 tUvB = tUv136((1.0 + vTriPos136.zy) / 2.0, triSize136);
	vec2 tUvC = tUv136((1.0 + vTriPos136.xz) / 2.0, triSize136);
	vec3 tW = abs(normalize(vTriNrm136));
	tW = pow(tW, vec3((1.0 - triB136) * 125.0 + 3.0));
	tW /= dot(tW, vec3(1.0));
	vec4 tS = texture2D(map, tUvA) * tW.z + texture2D(map, tUvB) * tW.x + texture2D(map, tUvC) * tW.y;
	float tA = texA136 * tS.a;
	if (triCrop136 > 0.5) {
		if (any(lessThan(tUvA, vec2(0.0))) || any(greaterThan(tUvA, vec2(1.0))) ||
			any(lessThan(tUvB, vec2(0.0))) || any(greaterThan(tUvB, vec2(1.0))) ||
			any(lessThan(tUvC, vec2(0.0))) || any(greaterThan(tUvC, vec2(1.0)))) tA = 0.0;
	}
	diffuseColor.rgb = mix(diffuseColor.rgb, tS.rgb, tA);`;var n="#include <map_fragment>",U={MeshStandardMaterial:"standard",MeshPhysicalMaterial:"physical",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong"},M="vec4 texel136 = texture2D( map, vMapUv ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, texA136 );";function C(a,t,r){l(a);let s=U[t?.type];if(!s||!a.ShaderLib[s]?.fragmentShader.includes(n))return{ok:!1,reason:"lit material kind or map chunk not supported, texture not applied"};if(t.userData.texture136)return{ok:!0};let v=f(r.image,r.wrapping),u=e=>{e.offset.set(...r.offset),e.repeat.set(...r.repeat),e.rotation=r.rotation,e.center.set(0,0),e.updateMatrix(),t.map=e,t.needsUpdate=!1};u(v.texture);let d={value:r.alpha},g=t.onBeforeCompile,o=r.projection===4,h=o?{triM136:{value:m(a,r)},triSize136:{value:new a.Vector2(r.size[0],r.size[1])},triB136:{value:r.blending},triCrop136:{value:r.crop?1:0}}:null;return t.onBeforeCompile=(e,S)=>{if(g?.call(t,e,S),e.uniforms.texA136=d,o){if(!e.vertexShader.includes("#include <begin_vertex>")||!e.vertexShader.includes("#include <beginnormal_vertex>")||!e.fragmentShader.includes(n)){c("anchorFailed",i.anchorFailed+1);return}Object.assign(e.uniforms,h),e.vertexShader=`varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+e.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vTriNrm136 = objectNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vTriPos136 = transformed;`),e.fragmentShader=`uniform mat3 triM136;
uniform vec2 triSize136;
uniform float triB136;
uniform float triCrop136;
uniform float texA136;
varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+e.fragmentShader.replace(n,x);return}e.fragmentShader=`uniform float texA136;
`+e.fragmentShader.replace(n,M)},t.customProgramCacheKey=()=>(o?t.userData.matcap136?"tri136+matcap136":"tri136":t.userData.matcap136?"tex136+matcap136":"tex136")+(t.userData.fresnel136?"+fr136":""),p(v,e=>{u(e),t.needsUpdate=!1}),t.needsUpdate=!0,t.userData.texture136={image:r.image,alpha:r.alpha},c("applied",i.applied+1),{ok:!0}}export{C as applyTextureStd136};
