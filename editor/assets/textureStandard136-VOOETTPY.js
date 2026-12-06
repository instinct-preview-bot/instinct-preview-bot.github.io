import{a as x,b as g,c as d}from"./chunk-3MX72XGW.js";import"./chunk-LWCJJVCI.js";import{a as u,e as l}from"./chunk-7GAPNSTQ.js";import"./chunk-WOT6VMZA.js";function h(n,e){return new n.Matrix3().setUvTransform(e.offset[0],e.offset[1],e.repeat[0],e.repeat[1],0,0,0).premultiply(new n.Matrix3().makeRotation((e.rotation||0)*Math.PI/180))}var U="vec2 tUv136(vec2 p, vec2 s){ return (triM136 * vec3((p * 2.0 - 1.0) / (s * 0.5), 1.0) / 2.0 + 0.5).xy; }",S=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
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
	diffuseColor.rgb = tS.rgb;`;var i="#include <map_fragment>",C={MeshStandardMaterial:"standard",MeshPhysicalMaterial:"physical",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong"},P="vec4 texel136 = texture2D( map, vMapUv ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, texA136 );",$=(n,e,t,o)=>n===1?`mix(${e}, ${e}*${t}, ${o})`:n===2?`mix(${e}, 1.0-(1.0-${e})*(1.0-${t}), ${o})`:n===3?`clamp(mix(${e}, mix(1.0-2.0*(1.0-${e})*(1.0-${t}), 2.0*${e}*${t}, step(vec3(0.5), ${e})), ${o}), 0.0, 1.0)`:`mix(${e}, ${t}, ${o})`,z=n=>n.map((e,t)=>{let o=`vec3(${e.colour.map(a=>a.toFixed(6)).join(",")})`;return`	diffuseColor.rgb = ${$(e.mode,"diffuseColor.rgb",o,e.alpha.toFixed(6))};`}).join(`
`);function L(n,e,t){x(n);let o=C[e?.type];if(!o||!n.ShaderLib[o]?.fragmentShader.includes(i))return{ok:!1,reason:"lit material kind or map chunk not supported, texture not applied"};if(e.userData.texture136)return{ok:!0};let a=g(t.image,t.wrapping,t.minFilter,t.magFilter),p=r=>{r.offset.set(...t.offset),r.repeat.set(...t.repeat),r.rotation=t.rotation,r.center.set(0,0),r.updateMatrix(),e.map=r,e.needsUpdate=!1};p(a.texture);let A={value:t.alpha},y=e.onBeforeCompile,c=t.projection===4,T=c?{triM136:{value:h(n,t)},triSize136:{value:new n.Vector2(t.size[0],t.size[1])},triB136:{value:t.blending},triCrop136:{value:t.crop?1:0}}:null,s=t.ops??[],f=s.map(r=>r.mode+":"+r.alpha.toFixed(4)+":"+r.colour.map(v=>v.toFixed(4)).join("_")).join("|");e.onBeforeCompile=(r,v)=>{if(y?.call(e,r,v),r.uniforms.texA136=A,c){if(!r.vertexShader.includes("#include <begin_vertex>")||!r.vertexShader.includes("#include <beginnormal_vertex>")||!r.fragmentShader.includes(i)){l("anchorFailed",u.anchorFailed+1);return}Object.assign(r.uniforms,T),r.vertexShader=`varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vTriNrm136 = objectNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vTriPos136 = transformed;`);let M=t.base?b+(s.length?`
`+z(s):""):S;r.fragmentShader=`uniform mat3 triM136;
uniform vec2 triSize136;
uniform float triB136;
uniform float triCrop136;
uniform float texA136;
varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+U+`
`+r.fragmentShader.replace(i,M);return}r.fragmentShader=`uniform float texA136;
`+r.fragmentShader.replace(i,P)};let m=e.customProgramCacheKey;return e.customProgramCacheKey=()=>(m?m()+"+":"")+(c?e.userData.matcap136?"tri136+matcap136":"tri136":e.userData.matcap136?"tex136+matcap136":"tex136")+(e.userData.fresnel136?"+fr136":"")+(f?"+op"+f:""),d(a,r=>{p(r),e.needsUpdate=!1}),e.needsUpdate=!0,e.userData.texture136={image:t.image,alpha:t.alpha},l("applied",u.applied+1),{ok:!0}}export{L as applyTextureStd136};
