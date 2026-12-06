import{a as x,b as g,c as d}from"./chunk-3MX72XGW.js";import"./chunk-LWCJJVCI.js";import{a as u,e as l}from"./chunk-7GAPNSTQ.js";import"./chunk-WOT6VMZA.js";function h(n,e){return new n.Matrix3().setUvTransform(e.offset[0],e.offset[1],e.repeat[0],e.repeat[1],0,0,0).premultiply(new n.Matrix3().makeRotation((e.rotation||0)*Math.PI/180))}var S="vec2 tUv136(vec2 p, vec2 s){ return (triM136 * vec3((p * 2.0 - 1.0) / (s * 0.5), 1.0) / 2.0 + 0.5).xy; }",U=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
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
	diffuseColor.rgb = mix(diffuseColor.rgb, tS.rgb, tA);`,b=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
	vec2 tUvB = tUv136((1.0 + vTriPos136.zy) / 2.0, triSize136);
	vec2 tUvC = tUv136((1.0 + vTriPos136.xz) / 2.0, triSize136);
	vec3 tW = abs(normalize(vTriNrm136));
	tW = pow(tW, vec3((1.0 - triB136) * 125.0 + 3.0));
	tW /= dot(tW, vec3(1.0));
	vec4 tS = texture2D(map, tUvA) * tW.z + texture2D(map, tUvB) * tW.x + texture2D(map, tUvC) * tW.y;
	diffuseColor.rgb = tS.rgb;`;var i="#include <map_fragment>",C={MeshStandardMaterial:"standard",MeshPhysicalMaterial:"physical",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong"},P="vec4 texel136 = texture2D( map, vMapUv ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, texA136 );",$=(n,e,r,o)=>n===1?`mix(${e}, ${e}*${r}, ${o})`:n===2?`mix(${e}, 1.0-(1.0-${e})*(1.0-${r}), ${o})`:n===3?`clamp(mix(${e}, mix(1.0-2.0*(1.0-${e})*(1.0-${r}), 2.0*${e}*${r}, step(vec3(0.5), ${e})), ${o}), 0.0, 1.0)`:`mix(${e}, ${r}, ${o})`,z=n=>n.map((e,r)=>{let o=`vec3(${e.colour.map(a=>a.toFixed(6)).join(",")})`;return`	diffuseColor.rgb = ${$(e.mode,"diffuseColor.rgb",o,e.alpha.toFixed(6))};`}).join(`
`);function L(n,e,r){x(n);let o=C[e?.type];if(!o||!n.ShaderLib[o]?.fragmentShader.includes(i))return{ok:!1,reason:"lit material kind or map chunk not supported, texture not applied"};if(e.userData.texture136)return{ok:!0};let a=g(r.image,r.wrapping,r.minFilter,r.magFilter),f=t=>{t.offset.set(...r.offset),t.repeat.set(...r.repeat),t.rotation=r.rotation,t.center.set(0,0),t.updateMatrix(),e.map=t,e.needsUpdate=!1};f(a.texture);let y={value:r.alpha},A=e.onBeforeCompile,c=r.projection===4,T=c?{triM136:{value:h(n,r)},triSize136:{value:new n.Vector2(r.size[0],r.size[1])},triB136:{value:r.blending},triCrop136:{value:r.crop?1:0}}:null,s=r.ops??[],p=s.map(t=>t.mode+":"+t.alpha.toFixed(4)+":"+t.colour.map(v=>v.toFixed(4)).join("_")).join("|");e.onBeforeCompile=(t,v)=>{if(A?.call(e,t,v),t.uniforms.texA136=y,c){if(!t.vertexShader.includes("#include <begin_vertex>")||!t.vertexShader.includes("#include <beginnormal_vertex>")||!t.fragmentShader.includes(i)){l("anchorFailed",u.anchorFailed+1);return}Object.assign(t.uniforms,T),t.vertexShader=`varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+t.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vTriNrm136 = objectNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vTriPos136 = transformed;`);let M=r.base?b+(s.length?`
`+z(s):""):U;t.fragmentShader=`uniform mat3 triM136;
uniform vec2 triSize136;
uniform float triB136;
uniform float triCrop136;
uniform float texA136;
varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+S+`
`+t.fragmentShader.replace(i,M);return}t.fragmentShader=`uniform float texA136;
`+t.fragmentShader.replace(i,P),typeof window<"u"&&(window.__fragTex136=t.fragmentShader)};let m=e.customProgramCacheKey;return e.customProgramCacheKey=()=>(m?m()+"+":"")+(c?e.userData.matcap136?"tri136+matcap136":"tri136":e.userData.matcap136?"tex136+matcap136":"tex136")+(e.userData.fresnel136?"+fr136":"")+(p?"+op"+p:""),d(a,t=>{f(t),e.needsUpdate=!1}),e.needsUpdate=!0,e.userData.texture136={image:r.image,alpha:r.alpha},l("applied",u.applied+1),{ok:!0}}export{L as applyTextureStd136};
