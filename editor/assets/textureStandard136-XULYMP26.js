import{a as C}from"./chunk-PMETDVZV.js";import{a as M,b as T,c as $}from"./chunk-2I2WYVRM.js";import"./chunk-LWCJJVCI.js";import{a as m,c as S,e as p}from"./chunk-JP7IZYDR.js";import"./chunk-WOT6VMZA.js";function w(a,e){return new a.Matrix3().setUvTransform(e.offset[0],e.offset[1],e.repeat[0],e.repeat[1],0,0,0).premultiply(new a.Matrix3().makeRotation((e.rotation||0)*Math.PI/180))}var _="vec2 tUv136(vec2 p, vec2 s){ return (triM136 * vec3((p * 2.0 - 1.0) / (s * 0.5), 1.0) / 2.0 + 0.5).xy; }",P=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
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
	diffuseColor.rgb = mix(diffuseColor.rgb, tS.rgb, tA);`,z=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
	vec2 tUvB = tUv136((1.0 + vTriPos136.zy) / 2.0, triSize136);
	vec2 tUvC = tUv136((1.0 + vTriPos136.xz) / 2.0, triSize136);
	vec3 tW = abs(normalize(vTriNrm136));
	tW = pow(tW, vec3((1.0 - triB136) * 125.0 + 3.0));
	tW /= dot(tW, vec3(1.0));
	vec4 tS = texture2D(map, tUvA) * tW.z + texture2D(map, tUvB) * tW.x + texture2D(map, tUvC) * tW.y;
	diffuseColor.rgb = tS.rgb;`;var l="#include <map_fragment>",k={MeshStandardMaterial:"standard",MeshPhysicalMaterial:"physical",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong"},I="vec4 texel136 = texture2D( map, vMapUv ); float lA136 = lalpha136 * texel136.a; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 );",R="vec4 texel136 = texture2D( map, vMapUv ); float lA136 = lalpha136 * texel136.a; if ( vMapUv.x < 0.0 || vMapUv.x > 1.0 || vMapUv.y < 0.0 || vMapUv.y > 1.0 ) lA136 = 0.0; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 );",D=(a,e,t,o)=>a===1?`mix(${e}, ${e}*${t}, ${o})`:a===2?`mix(${e}, 1.0-(1.0-${e})*(1.0-${t}), ${o})`:a===3?`clamp(mix(${e}, mix(1.0-2.0*(1.0-${e})*(1.0-${t}), 2.0*${e}*${t}, step(vec3(0.5), ${e})), ${o}), 0.0, 1.0)`:`mix(${e}, ${t}, ${o})`,j=a=>a.map((e,t)=>{let o=`vec3(${e.colour.map(i=>i.toFixed(6)).join(",")})`;return`	diffuseColor.rgb = ${D(e.mode,"diffuseColor.rgb",o,e.alpha.toFixed(6))};`}).join(`
`);function J(a,e,t){M(a);let o=k[e?.type];if(!o||!a.ShaderLib[o]?.fragmentShader.includes(l))return{ok:!1,reason:"lit material kind or map chunk not supported, texture not applied"};if(e.userData.texture136)return S("repatch136"),{ok:!0};let i=T(t.image,t.wrapping,t.minFilter,t.magFilter,"srgb"),x=r=>{r.offset.set(...t.offset),r.repeat.set(...t.repeat),r.rotation=t.rotation,r.center.set(0,0),r.updateMatrix(),e.map=r,e.needsUpdate=!1};x(i.texture);let d={value:t.alpha},h={value:Number.isFinite(t.lalpha)?t.lalpha:t.alpha},g={value:Number.isFinite(t.accum)?t.accum:0};e.userData.texLalpha136U=h,e.userData.texAccum136U=g,e.userData.texA136U=d;let W=e.onBeforeCompile,c=t.projection===4,N=c?{triM136:{value:w(a,t)},triSize136:{value:new a.Vector2(t.size[0],t.size[1])},triB136:{value:t.blending},triCrop136:{value:t.crop?1:0}}:null,u=t.ops??[],B=u.map(r=>r.mode+":"+r.alpha.toFixed(4)+":"+r.colour.map(s=>s.toFixed(4)).join("_")).join("|");return e.onBeforeCompile=(r,s)=>{if(W?.call(e,r,s),r.uniforms.texA136=d,r.uniforms.lalpha136=h,r.uniforms.accum136=g,c){if(!r.vertexShader.includes("#include <begin_vertex>")||!r.vertexShader.includes("#include <beginnormal_vertex>")||!r.fragmentShader.includes(l)){p("anchorFailed",m.anchorFailed+1);return}Object.assign(r.uniforms,N),r.vertexShader=`varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vTriNrm136 = objectNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vTriPos136 = transformed;`);let U=t.base?z+(u.length?`
`+j(u):""):P;r.fragmentShader=`uniform mat3 triM136;
uniform vec2 triSize136;
uniform float triB136;
uniform float triCrop136;
uniform float texA136;
uniform float lalpha136;
uniform float accum136;
varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+_+`
`+r.fragmentShader.replace(l,U);return}let A=t.crop?R:I;if(Array.isArray(t.stack)&&t.stack.length>1){let b="vec4 texel136 = texture2D( map, vMapUv );"+`
`,v=0;for(let n of t.stack){let L=n.primary?"lalpha136":n.lalpha.toFixed(6),F=n.primary?"accum136":n.accum.toFixed(6),f="lA"+v+"136",y="cA"+v+"136";b+=` float ${f} = ${L} * texel136.a; float ${y} = ${f} / clamp( ${f} + ${F}, 0.00001, 1.0 ); diffuseColor.rgb = ${D(n.mode,"diffuseColor.rgb","texel136.rgb",y)};
`,v++}A=b,typeof window<"u"&&(window.__texStack136??=[]).push({mat:e.name||e.uuid,layers:t.stack.length,modes:t.stack.map(n=>n.mode)})}r.fragmentShader=`uniform float texA136;
uniform float lalpha136;
uniform float accum136;
`+r.fragmentShader.replace(l,A),typeof window<"u"&&(window.__fragTex136=r.fragmentShader,(window.__fragByMat136??={})[e.uuid]=r.fragmentShader)},e.userData.texture136={image:t.image,alpha:t.alpha,tri:c,crop:!!t.crop,ops:B},C(e),$(i,r=>{x(r),e.needsUpdate=!1}),e.needsUpdate=!0,p("applied",m.applied+1),{ok:!0}}export{J as applyTextureStd136};
