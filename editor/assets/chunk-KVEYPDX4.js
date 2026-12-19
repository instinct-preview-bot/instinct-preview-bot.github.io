import{a as z,b as T,c as b}from"./chunk-VS6ADEUX.js";import{a as S}from"./chunk-6GSXCE72.js";import{a as f,b as w,g as v}from"./chunk-T72IW7ZN.js";function $(r,t){return new r.Matrix3().setUvTransform(t.offset[0],t.offset[1],t.repeat[0],t.repeat[1],0,0,0).premultiply(new r.Matrix3().makeRotation((t.rotation||0)*Math.PI/180))}var D="vec2 tUv136(vec2 p, vec2 s){ return (triM136 * vec3((p * 2.0 - 1.0) / (s * 0.5), 1.0) / 2.0 + 0.5).xy; }",B=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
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
	diffuseColor.rgb = mix(diffuseColor.rgb, tS.rgb, tA);`,j=`vec2 tUvA = tUv136((1.0 + vTriPos136.xy) / 2.0, triSize136);
	vec2 tUvB = tUv136((1.0 + vTriPos136.zy) / 2.0, triSize136);
	vec2 tUvC = tUv136((1.0 + vTriPos136.xz) / 2.0, triSize136);
	vec3 tW = abs(normalize(vTriNrm136));
	tW = pow(tW, vec3((1.0 - triB136) * 125.0 + 3.0));
	tW /= dot(tW, vec3(1.0));
	vec4 tS = texture2D(map, tUvA) * tW.z + texture2D(map, tUvB) * tW.x + texture2D(map, tUvC) * tW.y;
	diffuseColor.rgb = tS.rgb;`;var p="#include <map_fragment>",R={MeshStandardMaterial:"standard",MeshPhysicalMaterial:"physical",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong"},O="vec4 texel136 = texture2D( map, vMapUv ); float lA136 = lalpha136 * texel136.a; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 );",V="vec2 proj136 = ( 1.0 + POSPAIR136 ) / 2.0; vec2 uvs136 = ( planarMat136 * vec3( ( proj136 * 2.0 - 1.0 ) / ( planarSize136 * 0.5 ), 1.0 ) / 2.0 + 0.5 ).xy;",X=[["y","z","x"],["z","x","y"],["x","y","z"]],K="vec3 n136 = normalize( vPos136 ); vec2 sph136 = vec2( 0.5 + atan( n136.A136, n136.B136 ) / 6.28318530718, 0.5 + asin( clamp( n136.P136, -1.0, 1.0 ) ) / 3.14159265359 ); vec2 uvs136 = ( planarMat136 * vec3( sph136 * 2.0 - 1.0, 1.0 ) / 2.0 + 0.5 ).xy;",G="vec3 n136 = normalize( vPos136 ); float u136 = 0.5 + atan( n136.A136, n136.B136 ) / 6.28318530718; float h136 = vPos136.P136 / ( planarSize136.y * 0.5 ); vec2 cyl136 = vec2( u136, h136 / 2.0 + 0.5 ); vec2 uvs136 = ( planarMat136 * vec3( cyl136 * 2.0 - 1.0, 1.0 ) / 2.0 + 0.5 ).xy;",Y="vec4 texel136 = texture2D( map, uvs136 ); float lA136 = lalpha136 * texel136.a; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 ); float aA136 = accum136 + ( 1.0 - accum136 ) * lA136;",q="vec4 texel136 = texture2D( map, uvs136 ); float lA136 = lalpha136 * texel136.a; if ( uvs136.x < 0.0 || uvs136.x > 1.0 || uvs136.y < 0.0 || uvs136.y > 1.0 ) lA136 = 0.0; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 ); float aA136 = accum136 + ( 1.0 - accum136 ) * lA136;",J="vec4 texel136 = texture2D( map, vMapUv ); float lA136 = lalpha136 * texel136.a; if ( vMapUv.x < 0.0 || vMapUv.x > 1.0 || vMapUv.y < 0.0 || vMapUv.y > 1.0 ) lA136 = 0.0; float cA136 = lA136 / clamp( lA136 + accum136, 0.00001, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, texel136.rgb, cA136 ); float aA136 = accum136 + ( 1.0 - accum136 ) * lA136;",W=(r,t,e,n)=>r===1?`mix(${t}, ${t}*${e}, ${n})`:r===2?`mix(${t}, 1.0-(1.0-${t})*(1.0-${e}), ${n})`:r===3?`clamp(mix(${t}, mix(1.0-2.0*(1.0-${t})*(1.0-${e}), 2.0*${t}*${e}, step(${t}, vec3(0.5))), ${n}), 0.0, 1.0)`:`mix(${t}, ${e}, ${n})`,Q=r=>r.map((t,e)=>{let n=`vec3(${t.colour.map(l=>l.toFixed(6)).join(",")})`;return`	diffuseColor.rgb = ${W(t.mode,"diffuseColor.rgb",n,t.alpha.toFixed(6))};`}).join(`
`);function re(r,t,e){z(r);let n=R[t?.type];if(!n||!r.ShaderLib[n]?.fragmentShader.includes(p))return{ok:!1,reason:"lit material kind or map chunk not supported, texture not applied"};if(t.userData.texture136&&!t.userData.cropPending136)return w("repatch136"),{ok:!0};let l=T(e.image,e.wrapping,e.minFilter,e.magFilter,"none"),d=a=>{a.offset.set(...e.offset),a.repeat.set(...e.repeat),a.rotation=e.rotation,a.center.set(e.crop?.5:0,e.crop?.5:0),a.updateMatrix(),t.map=a,t.needsUpdate=!1};d(l.texture);let U={value:e.alpha},P={value:Number.isFinite(e.lalpha)?e.lalpha:e.alpha},i={value:Number.isFinite(e.accum)?e.accum:0};t.userData.texLalpha136U=P,t.userData.texAccum136U=i,t.userData.texA136U=U;let I=t.onBeforeCompile,m=e.projection===4,N=m?{triM136:{value:$(r,e)},triSize136:{value:new r.Vector2(e.size[0],e.size[1])},triB136:{value:e.blending},triCrop136:{value:e.crop?1:0}}:null,g=e.projection===1||e.projection===2||e.projection===3,F=g?new r.Matrix3().setUvTransform(e.offset[0],e.offset[1],e.repeat[0],e.repeat[1],0,0,0).premultiply(new r.Matrix3().makeRotation((e.rotation??0)*Math.PI/180)):null,L=g?{planarMat136:{value:F},planarSize136:{value:new r.Vector2(e.size?.[0]??128,e.size?.[1]??128)}}:null,A=e.ops??[],M=A.map(a=>a.mode+":"+a.alpha.toFixed(4)+":"+a.colour.map(h=>h.toFixed(4)).join("_")).join("|");return t.onBeforeCompile=(a,h)=>{if(I?.call(t,a,h),a.uniforms.texA136=U,a.uniforms.lalpha136=P,a.uniforms.accum136=i,m){if(!a.vertexShader.includes("#include <begin_vertex>")||!a.vertexShader.includes("#include <beginnormal_vertex>")||!a.fragmentShader.includes(p)){v("anchorFailed",f.anchorFailed+1);return}Object.assign(a.uniforms,N),a.vertexShader=`varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vTriNrm136 = objectNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vTriPos136 = transformed;`);let u=e.base?j+(A.length?`
`+Q(A):""):B;a.fragmentShader=`uniform mat3 triM136;
uniform vec2 triSize136;
uniform float triB136;
uniform float triCrop136;
uniform float texA136;
uniform float lalpha136;
uniform float accum136;
varying vec3 vTriPos136;
varying vec3 vTriNrm136;
`+D+`
`+a.fragmentShader.replace(p,u);return}if(g){if(!a.vertexShader.includes("#include <begin_vertex>")){v("anchorFailed",f.anchorFailed+1);return}Object.assign(a.uniforms,L);let u=e.axis===1?"vPos136.xz":e.axis===2?"vPos136.xy":"vPos136.zy",o=X[e.projAxis===0||e.projAxis===2?e.projAxis:1],s=e.projection===2?K.replace(/A136/g,o[0]).replace(/B136/g,o[1]).replace(/P136/g,o[2]):e.projection===3?G.replace(/A136/g,o[0]).replace(/B136/g,o[1]).replace(/P136/g,o[2]):V.replace(/POSPAIR136/g,u);a.vertexShader=`varying vec3 vPos136;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPos136 = transformed;`);let c=(e.crop?q:Y).replace(/POSPAIR136/g,u);return a.fragmentShader=`uniform mat3 planarMat136;
uniform vec2 planarSize136;
varying vec3 vPos136;
uniform float texA136;
uniform float lalpha136;
uniform float accum136;
`+a.fragmentShader.replace(p,s+" "+c),e.crop&&(a.fragmentShader=a.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
	gl_FragColor.a = aA136;`)),typeof window<"u"&&(window.__fragTex136=a.fragmentShader,(window.__fragByMat136??={})[t.uuid]=a.fragmentShader),e.crop&&!(i&&i.value>=1)&&(t.transparent=!0),delete t.userData.cropPending136,t.userData.texture136={image:e.image,alpha:e.alpha,tri:m,crop:!!e.crop,ops:M,planar:!0,projection:e.projection},S(t),b(l,y=>{d(y),t.needsUpdate=!1}),t.needsUpdate=!0,v("applied",f.applied+1),{ok:!0}}let _=e.crop?J:O;if(Array.isArray(e.stack)&&e.stack.length>1){let o="vec4 texel136 = texture2D( map, vMapUv ); float aA136 = accum136;"+`
`,s=0;for(let c of e.stack){let y=c.primary?"lalpha136":c.lalpha.toFixed(6),k=c.primary?"accum136":c.accum.toFixed(6),x="lA"+s+"136",C="cA"+s+"136";o+=` float ${x} = ${y} * texel136.a; float ${C} = ${x} / clamp( ${x} + ${k}, 0.00001, 1.0 ); diffuseColor.rgb = ${W(c.mode,"diffuseColor.rgb","texel136.rgb",C)}; aA136 += ( 1.0 - aA136 ) * ${x};
`,s++}_=o,typeof window<"u"&&(window.__texStack136??=[]).push({mat:t.name||t.uuid,layers:e.stack.length,modes:e.stack.map(c=>c.mode)})}a.fragmentShader=`uniform float texA136;
uniform float lalpha136;
uniform float accum136;
`+a.fragmentShader.replace(p,_),e.crop&&(a.fragmentShader=a.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
	gl_FragColor.a = aA136;`)),typeof window<"u"&&(window.__fragTex136=a.fragmentShader,(window.__fragByMat136??={})[t.uuid]=a.fragmentShader)},e.crop&&!(i&&i.value>=1)&&(t.transparent=!0),delete t.userData.cropPending136,t.userData.texture136={image:e.image,alpha:e.alpha,tri:m,crop:!!e.crop,ops:M},S(t),b(l,a=>{d(a),t.needsUpdate=!1}),t.needsUpdate=!0,v("applied",f.applied+1),{ok:!0}}export{W as a,re as b};
