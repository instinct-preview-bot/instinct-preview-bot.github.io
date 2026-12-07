import{a as d,b as U,c as b}from"./chunk-P5HBCNFO.js";import"./chunk-LWCJJVCI.js";import{a as u,c as g,e as p}from"./chunk-JP7IZYDR.js";import"./chunk-WOT6VMZA.js";function h(o,e){return new o.Matrix3().setUvTransform(e.offset[0],e.offset[1],e.repeat[0],e.repeat[1],0,0,0).premultiply(new o.Matrix3().makeRotation((e.rotation||0)*Math.PI/180))}var S="vec2 tUv136(vec2 p, vec2 s){ return (triM136 * vec3((p * 2.0 - 1.0) / (s * 0.5), 1.0) / 2.0 + 0.5).xy; }",y=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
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
	diffuseColor.rgb = mix(diffuseColor.rgb, tS.rgb, tA);`,A=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
	vec2 tUvB = tUv136((1.0 + vTriPos136.zy) / 2.0, triSize136);
	vec2 tUvC = tUv136((1.0 + vTriPos136.xz) / 2.0, triSize136);
	vec3 tW = abs(normalize(vTriNrm136));
	tW = pow(tW, vec3((1.0 - triB136) * 125.0 + 3.0));
	tW /= dot(tW, vec3(1.0));
	vec4 tS = texture2D(map, tUvA) * tW.z + texture2D(map, tUvB) * tW.x + texture2D(map, tUvC) * tW.y;
	diffuseColor.rgb = tS.rgb;`;var i="#include <map_fragment>",P={MeshStandardMaterial:"standard",MeshPhysicalMaterial:"physical",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong"},$="vec4 texel136 = texture2D( map, vMapUv ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, texA136 );",z="vec4 texel136 = texture2D( map, vMapUv ); float aCrop136 = ( vMapUv.x < 0.0 || vMapUv.x > 1.0 || vMapUv.y < 0.0 || vMapUv.y > 1.0 ) ? 0.0 : texA136; diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, aCrop136 );",D=(o,e,t,n)=>o===1?`mix(${e}, ${e}*${t}, ${n})`:o===2?`mix(${e}, 1.0-(1.0-${e})*(1.0-${t}), ${n})`:o===3?`clamp(mix(${e}, mix(1.0-2.0*(1.0-${e})*(1.0-${t}), 2.0*${e}*${t}, step(vec3(0.5), ${e})), ${n}), 0.0, 1.0)`:`mix(${e}, ${t}, ${n})`,W=o=>o.map((e,t)=>{let n=`vec3(${e.colour.map(a=>a.toFixed(6)).join(",")})`;return`	diffuseColor.rgb = ${D(e.mode,"diffuseColor.rgb",n,e.alpha.toFixed(6))};`}).join(`
`);function I(o,e,t){d(o);let n=P[e?.type];if(!n||!o.ShaderLib[n]?.fragmentShader.includes(i))return{ok:!1,reason:"lit material kind or map chunk not supported, texture not applied"};if(e.userData.texture136)return g("repatch136"),{ok:!0};let a=U(t.image,t.wrapping,t.minFilter,t.magFilter,"srgb"),l=r=>{r.offset.set(...t.offset),r.repeat.set(...t.repeat),r.rotation=t.rotation,r.center.set(0,0),r.updateMatrix(),e.map=r,e.needsUpdate=!1};l(a.texture);let f={value:t.alpha};e.userData.texA136U=f;let T=e.onBeforeCompile,v=t.projection===4,M=v?{triM136:{value:h(o,t)},triSize136:{value:new o.Vector2(t.size[0],t.size[1])},triB136:{value:t.blending},triCrop136:{value:t.crop?1:0}}:null,c=t.ops??[],x=c.map(r=>r.mode+":"+r.alpha.toFixed(4)+":"+r.colour.map(s=>s.toFixed(4)).join("_")).join("|");e.onBeforeCompile=(r,s)=>{if(T?.call(e,r,s),r.uniforms.texA136=f,v){if(!r.vertexShader.includes("#include <begin_vertex>")||!r.vertexShader.includes("#include <beginnormal_vertex>")||!r.fragmentShader.includes(i)){p("anchorFailed",u.anchorFailed+1);return}Object.assign(r.uniforms,M),r.vertexShader=`varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vTriNrm136 = objectNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vTriPos136 = transformed;`);let C=t.base?A+(c.length?`
`+W(c):""):y;r.fragmentShader=`uniform mat3 triM136;
uniform vec2 triSize136;
uniform float triB136;
uniform float triCrop136;
uniform float texA136;
varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+S+`
`+r.fragmentShader.replace(i,C);return}r.fragmentShader=`uniform float texA136;
`+r.fragmentShader.replace(i,t.crop?z:$),typeof window<"u"&&(window.__fragTex136=r.fragmentShader)};let m=e.customProgramCacheKey;return e.customProgramCacheKey=()=>(m?m()+"+":"")+(v?e.userData.matcap136?"tri136+matcap136":"tri136":(e.userData.matcap136?"tex136+matcap136":"tex136")+(t.crop?"+crop136":""))+(e.userData.fresnel136?"+fr136":"")+(x?"+op"+x:""),b(a,r=>{l(r),e.needsUpdate=!1}),e.needsUpdate=!0,e.userData.texture136={image:t.image,alpha:t.alpha},p("applied",u.applied+1),{ok:!0}}export{I as applyTextureStd136};
