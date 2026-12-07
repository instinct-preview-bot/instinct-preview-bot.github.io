import{a as S}from"./chunk-PMETDVZV.js";import{a as w,b as T,c as b}from"./chunk-2I2WYVRM.js";import"./chunk-LWCJJVCI.js";import{a as f,c as C,e as s}from"./chunk-JP7IZYDR.js";import"./chunk-WOT6VMZA.js";function $(r,t){return new r.Matrix3().setUvTransform(t.offset[0],t.offset[1],t.repeat[0],t.repeat[1],0,0,0).premultiply(new r.Matrix3().makeRotation((t.rotation||0)*Math.PI/180))}var z="vec2 tUv136(vec2 p, vec2 s){ return (triM136 * vec3((p * 2.0 - 1.0) / (s * 0.5), 1.0) / 2.0 + 0.5).xy; }",D=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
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
	diffuseColor.rgb = mix(diffuseColor.rgb, tS.rgb, tA);`,N=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
	vec2 tUvB = tUv136((1.0 + vTriPos136.zy) / 2.0, triSize136);
	vec2 tUvC = tUv136((1.0 + vTriPos136.xz) / 2.0, triSize136);
	vec3 tW = abs(normalize(vTriNrm136));
	tW = pow(tW, vec3((1.0 - triB136) * 125.0 + 3.0));
	tW /= dot(tW, vec3(1.0));
	vec4 tS = texture2D(map, tUvA) * tW.z + texture2D(map, tUvB) * tW.x + texture2D(map, tUvC) * tW.y;
	diffuseColor.rgb = tS.rgb;`;var v="#include <map_fragment>",R={MeshStandardMaterial:"standard",MeshPhysicalMaterial:"physical",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong"},O="vec4 texel136 = texture2D( map, vMapUv ); float lA136 = lalpha136 * texel136.a; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 );",K="vec2 proj136 = ( 1.0 + POSPAIR136 ) / 2.0; vec2 uvs136 = ( planarMat136 * vec3( ( proj136 * 2.0 - 1.0 ) / ( planarSize136 * 0.5 ), 1.0 ) / 2.0 + 0.5 ).xy;",X="vec4 texel136 = texture2D( map, uvs136 ); float lA136 = lalpha136 * texel136.a; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 ); float aA136 = accum136 + ( 1.0 - accum136 ) * lA136;",V="vec4 texel136 = texture2D( map, uvs136 ); float lA136 = lalpha136 * texel136.a; if ( uvs136.x < 0.0 || uvs136.x > 1.0 || uvs136.y < 0.0 || uvs136.y > 1.0 ) lA136 = 0.0; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 ); float aA136 = accum136 + ( 1.0 - accum136 ) * lA136;",G="vec4 texel136 = texture2D( map, vMapUv ); float lA136 = lalpha136 * texel136.a; if ( vMapUv.x < 0.0 || vMapUv.x > 1.0 || vMapUv.y < 0.0 || vMapUv.y > 1.0 ) lA136 = 0.0; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 ); float aA136 = accum136 + ( 1.0 - accum136 ) * lA136;",W=(r,t,e,n)=>r===1?`mix(${t}, ${t}*${e}, ${n})`:r===2?`mix(${t}, 1.0-(1.0-${t})*(1.0-${e}), ${n})`:r===3?`clamp(mix(${t}, mix(1.0-2.0*(1.0-${t})*(1.0-${e}), 2.0*${t}*${e}, step(vec3(0.5), ${t})), ${n}), 0.0, 1.0)`:`mix(${t}, ${e}, ${n})`,q=r=>r.map((t,e)=>{let n=`vec3(${t.colour.map(l=>l.toFixed(6)).join(",")})`;return`	diffuseColor.rgb = ${W(t.mode,"diffuseColor.rgb",n,t.alpha.toFixed(6))};`}).join(`
`);function ee(r,t,e){w(r);let n=R[t?.type];if(!n||!r.ShaderLib[n]?.fragmentShader.includes(v))return{ok:!1,reason:"lit material kind or map chunk not supported, texture not applied"};if(t.userData.texture136&&!t.userData.cropPending136)return C("repatch136"),{ok:!0};let l=T(e.image,e.wrapping,e.minFilter,e.magFilter,"srgb"),d=a=>{a.offset.set(...e.offset),a.repeat.set(...e.repeat),a.rotation=e.rotation,a.center.set(e.crop?.5:0,e.crop?.5:0),a.updateMatrix(),t.map=a,t.needsUpdate=!1};d(l.texture);let y={value:e.alpha},U={value:Number.isFinite(e.lalpha)?e.lalpha:e.alpha},i={value:Number.isFinite(e.accum)?e.accum:0};t.userData.texLalpha136U=U,t.userData.texAccum136U=i,t.userData.texA136U=y;let B=t.onBeforeCompile,m=e.projection===4,F=m?{triM136:{value:$(r,e)},triSize136:{value:new r.Vector2(e.size[0],e.size[1])},triB136:{value:e.blending},triCrop136:{value:e.crop?1:0}}:null,g=e.projection===1,I=g?new r.Matrix3().setUvTransform(e.offset[0],e.offset[1],e.repeat[0],e.repeat[1],0,0,0).premultiply(new r.Matrix3().makeRotation((e.rotation??0)*Math.PI/180)):null,L=g?{planarMat136:{value:I},planarSize136:{value:new r.Vector2(e.size?.[0]??128,e.size?.[1]??128)}}:null,A=e.ops??[],M=A.map(a=>a.mode+":"+a.alpha.toFixed(4)+":"+a.colour.map(h=>h.toFixed(4)).join("_")).join("|");return t.onBeforeCompile=(a,h)=>{if(B?.call(t,a,h),a.uniforms.texA136=y,a.uniforms.lalpha136=U,a.uniforms.accum136=i,m){if(!a.vertexShader.includes("#include <begin_vertex>")||!a.vertexShader.includes("#include <beginnormal_vertex>")||!a.fragmentShader.includes(v)){s("anchorFailed",f.anchorFailed+1);return}Object.assign(a.uniforms,F),a.vertexShader=`varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vTriNrm136 = objectNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vTriPos136 = transformed;`);let c=e.base?N+(A.length?`
`+q(A):""):D;a.fragmentShader=`uniform mat3 triM136;
uniform vec2 triSize136;
uniform float triB136;
uniform float triCrop136;
uniform float texA136;
uniform float lalpha136;
uniform float accum136;
varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+z+`
`+a.fragmentShader.replace(v,c);return}if(g){if(!a.vertexShader.includes("#include <begin_vertex>")){s("anchorFailed",f.anchorFailed+1);return}Object.assign(a.uniforms,L);let c=e.axis===1?"vPos136.xz":e.axis===2?"vPos136.xy":"vPos136.zy";a.vertexShader=`varying vec3 vPos136;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPos136 = transformed;`);let p=(e.crop?V:X).replace(/POSPAIR136/g,c);return a.fragmentShader=`uniform mat3 planarMat136;
uniform vec2 planarSize136;
varying vec3 vPos136;
uniform float texA136;
uniform float lalpha136;
uniform float accum136;
`+a.fragmentShader.replace(v,K.replace(/POSPAIR136/g,c)+" "+p),e.crop&&(a.fragmentShader=a.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
	gl_FragColor.a = aA136;`)),typeof window<"u"&&(window.__fragTex136=a.fragmentShader,(window.__fragByMat136??={})[t.uuid]=a.fragmentShader),e.crop&&!(i&&i.value>=1)&&(t.transparent=!0),delete t.userData.cropPending136,t.userData.texture136={image:e.image,alpha:e.alpha,tri:m,crop:!!e.crop,ops:M,planar:!0},S(t),b(l,u=>{d(u),t.needsUpdate=!1}),t.needsUpdate=!0,s("applied",f.applied+1),{ok:!0}}let P=e.crop?G:O;if(Array.isArray(e.stack)&&e.stack.length>1){let p="vec4 texel136 = texture2D( map, vMapUv ); float aA136 = accum136;"+`
`,u=0;for(let o of e.stack){let k=o.primary?"lalpha136":o.lalpha.toFixed(6),j=o.primary?"accum136":o.accum.toFixed(6),x="lA"+u+"136",_="cA"+u+"136";p+=` float ${x} = ${k} * texel136.a; float ${_} = ${x} / clamp( ${x} + ${j}, 0.00001, 1.0 ); diffuseColor.rgb = ${W(o.mode,"diffuseColor.rgb","texel136.rgb",_)}; aA136 += ( 1.0 - aA136 ) * ${x};
`,u++}P=p,typeof window<"u"&&(window.__texStack136??=[]).push({mat:t.name||t.uuid,layers:e.stack.length,modes:e.stack.map(o=>o.mode)})}a.fragmentShader=`uniform float texA136;
uniform float lalpha136;
uniform float accum136;
`+a.fragmentShader.replace(v,P),e.crop&&(a.fragmentShader=a.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
	gl_FragColor.a = aA136;`)),typeof window<"u"&&(window.__fragTex136=a.fragmentShader,(window.__fragByMat136??={})[t.uuid]=a.fragmentShader)},e.crop&&!(i&&i.value>=1)&&(t.transparent=!0),delete t.userData.cropPending136,t.userData.texture136={image:e.image,alpha:e.alpha,tri:m,crop:!!e.crop,ops:M},S(t),b(l,a=>{d(a),t.needsUpdate=!1}),t.needsUpdate=!0,s("applied",f.applied+1),{ok:!0}}export{ee as applyTextureStd136};
