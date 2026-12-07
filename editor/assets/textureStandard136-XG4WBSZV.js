import{a as U}from"./chunk-PMETDVZV.js";import{a as g,b as d,c as A}from"./chunk-2I2WYVRM.js";import"./chunk-LWCJJVCI.js";import{a as v,c as h,e as s}from"./chunk-JP7IZYDR.js";import"./chunk-WOT6VMZA.js";function b(a,e){return new a.Matrix3().setUvTransform(e.offset[0],e.offset[1],e.repeat[0],e.repeat[1],0,0,0).premultiply(new a.Matrix3().makeRotation((e.rotation||0)*Math.PI/180))}var S="vec2 tUv136(vec2 p, vec2 s){ return (triM136 * vec3((p * 2.0 - 1.0) / (s * 0.5), 1.0) / 2.0 + 0.5).xy; }",y=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
	vec2 tUvB = tUv136((1.0 + vTriPos136.zy) / 2.0, triSize136);
	vec2 tUvC = tUv136((1.0 + vTriPos136.xz) / 2.0, triSize136);
	vec3 tW = abs(normalize(vTriNrm136));
	tW = pow(tW, vec3((1.0 - triB136) * 125.0 + 3.0));
	tW /= dot(tW, vec3(1.0));
	vec4 tS = texture2D(map, tUvA) * tW.z + texture2D(map, tUvB) * tW.x + texture2D(map, tUvC) * tW.y;
	// 834n: the runtime forms the triplanar weight from the layer's own alpha and the accumulated alpha, with the
	// texture's own alpha channel folded in: calpha = lalpha * texel.a / clamp(lalpha * texel.a + accumAlpha, 1e-5, 1).
	float lA136 = lalpha136 * tS.a;
	float tA = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 );
	if (triCrop136 > 0.5) {
		if (any(lessThan(tUvA, vec2(0.0))) || any(greaterThan(tUvA, vec2(1.0))) ||
			any(lessThan(tUvB, vec2(0.0))) || any(greaterThan(tUvB, vec2(1.0))) ||
			any(lessThan(tUvC, vec2(0.0))) || any(greaterThan(tUvC, vec2(1.0)))) tA = 0.0;
	}
	diffuseColor.rgb = mix(diffuseColor.rgb, tS.rgb, tA);`,M=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
	vec2 tUvB = tUv136((1.0 + vTriPos136.zy) / 2.0, triSize136);
	vec2 tUvC = tUv136((1.0 + vTriPos136.xz) / 2.0, triSize136);
	vec3 tW = abs(normalize(vTriNrm136));
	tW = pow(tW, vec3((1.0 - triB136) * 125.0 + 3.0));
	tW /= dot(tW, vec3(1.0));
	vec4 tS = texture2D(map, tUvA) * tW.z + texture2D(map, tUvB) * tW.x + texture2D(map, tUvC) * tW.y;
	diffuseColor.rgb = tS.rgb;`;var i="#include <map_fragment>",_={MeshStandardMaterial:"standard",MeshPhysicalMaterial:"physical",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong"},w="vec4 texel136 = texture2D( map, vMapUv ); float lA136 = lalpha136 * texel136.a; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 );",z="vec4 texel136 = texture2D( map, vMapUv ); float lA136 = lalpha136 * texel136.a; if ( vMapUv.x < 0.0 || vMapUv.x > 1.0 || vMapUv.y < 0.0 || vMapUv.y > 1.0 ) lA136 = 0.0; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 );",W=(a,e,t,n)=>a===1?`mix(${e}, ${e}*${t}, ${n})`:a===2?`mix(${e}, 1.0-(1.0-${e})*(1.0-${t}), ${n})`:a===3?`clamp(mix(${e}, mix(1.0-2.0*(1.0-${e})*(1.0-${t}), 2.0*${e}*${t}, step(vec3(0.5), ${e})), ${n}), 0.0, 1.0)`:`mix(${e}, ${t}, ${n})`,D=a=>a.map((e,t)=>{let n=`vec3(${e.colour.map(o=>o.toFixed(6)).join(",")})`;return`	diffuseColor.rgb = ${W(e.mode,"diffuseColor.rgb",n,e.alpha.toFixed(6))};`}).join(`
`);function j(a,e,t){g(a);let n=_[e?.type];if(!n||!a.ShaderLib[n]?.fragmentShader.includes(i))return{ok:!1,reason:"lit material kind or map chunk not supported, texture not applied"};if(e.userData.texture136)return h("repatch136"),{ok:!0};let o=d(t.image,t.wrapping,t.minFilter,t.magFilter,"srgb"),f=r=>{r.offset.set(...t.offset),r.repeat.set(...t.repeat),r.rotation=t.rotation,r.center.set(0,0),r.updateMatrix(),e.map=r,e.needsUpdate=!1};f(o.texture);let m={value:t.alpha},p={value:Number.isFinite(t.lalpha)?t.lalpha:t.alpha},x={value:Number.isFinite(t.accum)?t.accum:0};e.userData.texLalpha136U=p,e.userData.texAccum136U=x,e.userData.texA136U=m;let T=e.onBeforeCompile,l=t.projection===4,C=l?{triM136:{value:b(a,t)},triSize136:{value:new a.Vector2(t.size[0],t.size[1])},triB136:{value:t.blending},triCrop136:{value:t.crop?1:0}}:null,c=t.ops??[],$=c.map(r=>r.mode+":"+r.alpha.toFixed(4)+":"+r.colour.map(u=>u.toFixed(4)).join("_")).join("|");return e.onBeforeCompile=(r,u)=>{if(T?.call(e,r,u),r.uniforms.texA136=m,r.uniforms.lalpha136=p,r.uniforms.accum136=x,l){if(!r.vertexShader.includes("#include <begin_vertex>")||!r.vertexShader.includes("#include <beginnormal_vertex>")||!r.fragmentShader.includes(i)){s("anchorFailed",v.anchorFailed+1);return}Object.assign(r.uniforms,C),r.vertexShader=`varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vTriNrm136 = objectNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vTriPos136 = transformed;`);let P=t.base?M+(c.length?`
`+D(c):""):y;r.fragmentShader=`uniform mat3 triM136;
uniform vec2 triSize136;
uniform float triB136;
uniform float triCrop136;
uniform float texA136;
uniform float lalpha136;
uniform float accum136;
varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+S+`
`+r.fragmentShader.replace(i,P);return}r.fragmentShader=`uniform float texA136;
uniform float lalpha136;
uniform float accum136;
`+r.fragmentShader.replace(i,t.crop?z:w),typeof window<"u"&&(window.__fragTex136=r.fragmentShader,(window.__fragByMat136??={})[e.uuid]=r.fragmentShader)},e.userData.texture136={image:t.image,alpha:t.alpha,tri:l,crop:!!t.crop,ops:$},U(e),A(o,r=>{f(r),e.needsUpdate=!1}),e.needsUpdate=!0,s("applied",v.applied+1),{ok:!0}}export{j as applyTextureStd136};
