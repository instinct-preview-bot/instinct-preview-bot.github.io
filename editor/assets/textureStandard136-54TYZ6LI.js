import{a as C}from"./chunk-PMETDVZV.js";import{a as M,b as T,c as $}from"./chunk-2I2WYVRM.js";import"./chunk-LWCJJVCI.js";import{a as p,c as S,e as x}from"./chunk-JP7IZYDR.js";import"./chunk-WOT6VMZA.js";function _(a,t){return new a.Matrix3().setUvTransform(t.offset[0],t.offset[1],t.repeat[0],t.repeat[1],0,0,0).premultiply(new a.Matrix3().makeRotation((t.rotation||0)*Math.PI/180))}var w="vec2 tUv136(vec2 p, vec2 s){ return (triM136 * vec3((p * 2.0 - 1.0) / (s * 0.5), 1.0) / 2.0 + 0.5).xy; }",P=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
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
	diffuseColor.rgb = mix(diffuseColor.rgb, tS.rgb, tA);`,D=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
	vec2 tUvB = tUv136((1.0 + vTriPos136.zy) / 2.0, triSize136);
	vec2 tUvC = tUv136((1.0 + vTriPos136.xz) / 2.0, triSize136);
	vec3 tW = abs(normalize(vTriNrm136));
	tW = pow(tW, vec3((1.0 - triB136) * 125.0 + 3.0));
	tW /= dot(tW, vec3(1.0));
	vec4 tS = texture2D(map, tUvA) * tW.z + texture2D(map, tUvB) * tW.x + texture2D(map, tUvC) * tW.y;
	diffuseColor.rgb = tS.rgb;`;var u="#include <map_fragment>",k={MeshStandardMaterial:"standard",MeshPhysicalMaterial:"physical",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong"},I="vec4 texel136 = texture2D( map, vMapUv ); float lA136 = lalpha136 * texel136.a; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 );",R="vec4 texel136 = texture2D( map, vMapUv ); float lA136 = lalpha136 * texel136.a; if ( vMapUv.x < 0.0 || vMapUv.x > 1.0 || vMapUv.y < 0.0 || vMapUv.y > 1.0 ) lA136 = 0.0; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 ); float aA136 = accum136 + ( 1.0 - accum136 ) * lA136;",z=(a,t,e,n)=>a===1?`mix(${t}, ${t}*${e}, ${n})`:a===2?`mix(${t}, 1.0-(1.0-${t})*(1.0-${e}), ${n})`:a===3?`clamp(mix(${t}, mix(1.0-2.0*(1.0-${t})*(1.0-${e}), 2.0*${t}*${e}, step(vec3(0.5), ${t})), ${n}), 0.0, 1.0)`:`mix(${t}, ${e}, ${n})`,j=a=>a.map((t,e)=>{let n=`vec3(${t.colour.map(i=>i.toFixed(6)).join(",")})`;return`	diffuseColor.rgb = ${z(t.mode,"diffuseColor.rgb",n,t.alpha.toFixed(6))};`}).join(`
`);function J(a,t,e){M(a);let n=k[t?.type];if(!n||!a.ShaderLib[n]?.fragmentShader.includes(u))return{ok:!1,reason:"lit material kind or map chunk not supported, texture not applied"};if(t.userData.texture136&&!t.userData.cropPending136)return S("repatch136"),{ok:!0};let i=T(e.image,e.wrapping,e.minFilter,e.magFilter,"srgb"),d=r=>{r.offset.set(...e.offset),r.repeat.set(...e.repeat),r.rotation=e.rotation,r.center.set(e.crop?.5:0,e.crop?.5:0),r.updateMatrix(),t.map=r,t.needsUpdate=!1};d(i.texture);let g={value:e.alpha},h={value:Number.isFinite(e.lalpha)?e.lalpha:e.alpha},l={value:Number.isFinite(e.accum)?e.accum:0};t.userData.texLalpha136U=h,t.userData.texAccum136U=l,t.userData.texA136U=g;let W=t.onBeforeCompile,s=e.projection===4,N=s?{triM136:{value:_(a,e)},triSize136:{value:new a.Vector2(e.size[0],e.size[1])},triB136:{value:e.blending},triCrop136:{value:e.crop?1:0}}:null,f=e.ops??[],B=f.map(r=>r.mode+":"+r.alpha.toFixed(4)+":"+r.colour.map(v=>v.toFixed(4)).join("_")).join("|");return t.onBeforeCompile=(r,v)=>{if(W?.call(t,r,v),r.uniforms.texA136=g,r.uniforms.lalpha136=h,r.uniforms.accum136=l,s){if(!r.vertexShader.includes("#include <begin_vertex>")||!r.vertexShader.includes("#include <beginnormal_vertex>")||!r.fragmentShader.includes(u)){x("anchorFailed",p.anchorFailed+1);return}Object.assign(r.uniforms,N),r.vertexShader=`varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vTriNrm136 = objectNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vTriPos136 = transformed;`);let U=e.base?D+(f.length?`
`+j(f):""):P;r.fragmentShader=`uniform mat3 triM136;
uniform vec2 triSize136;
uniform float triB136;
uniform float triCrop136;
uniform float texA136;
uniform float lalpha136;
uniform float accum136;
varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+w+`
`+r.fragmentShader.replace(u,U);return}let A=e.crop?R:I;if(Array.isArray(e.stack)&&e.stack.length>1){let b="vec4 texel136 = texture2D( map, vMapUv ); float aA136 = accum136;"+`
`,m=0;for(let o of e.stack){let L=o.primary?"lalpha136":o.lalpha.toFixed(6),F=o.primary?"accum136":o.accum.toFixed(6),c="lA"+m+"136",y="cA"+m+"136";b+=` float ${c} = ${L} * texel136.a; float ${y} = ${c} / clamp( ${c} + ${F}, 0.00001, 1.0 ); diffuseColor.rgb = ${z(o.mode,"diffuseColor.rgb","texel136.rgb",y)}; aA136 += ( 1.0 - aA136 ) * ${c};
`,m++}A=b,typeof window<"u"&&(window.__texStack136??=[]).push({mat:t.name||t.uuid,layers:e.stack.length,modes:e.stack.map(o=>o.mode)})}r.fragmentShader=`uniform float texA136;
uniform float lalpha136;
uniform float accum136;
`+r.fragmentShader.replace(u,A),e.crop&&(r.fragmentShader=r.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
	gl_FragColor.a = aA136;`)),typeof window<"u"&&(window.__fragTex136=r.fragmentShader,(window.__fragByMat136??={})[t.uuid]=r.fragmentShader)},e.crop&&!(l&&l.value>=1)&&(t.transparent=!0),delete t.userData.cropPending136,t.userData.texture136={image:e.image,alpha:e.alpha,tri:s,crop:!!e.crop,ops:B},C(t),$(i,r=>{d(r),t.needsUpdate=!1}),t.needsUpdate=!0,x("applied",p.applied+1),{ok:!0}}export{J as applyTextureStd136};
