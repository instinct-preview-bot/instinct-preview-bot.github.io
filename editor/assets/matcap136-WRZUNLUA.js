import{a as S}from"./chunk-O4TABBIP.js";import{a as T,b as h,c as F}from"./chunk-2YFH7NKU.js";import"./chunk-235PDX6F.js";import{a as P,h as A}from"./chunk-YZMETEII.js";import"./chunk-WOT6VMZA.js";var N=`vec3 lce136( vec3 a, vec3 b, float al, float mo ) {
  if ( mo < 0.5 ) return mix( a, b, al );
  if ( mo < 1.5 ) return mix( a, a * b, al );
  if ( mo < 2.5 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  // spe_blend mode 3, compiled: a < 0.5 takes 1-2(1-a)(1-b), else 2ab, with the clamp on the MIXED result.
  // step(a,0.5) is 1 when a<=0.5, so the a>=0.5 arm (2ab) is the FIRST operand. Ours was inverted at every site.
  vec3 e = step( a, vec3( 0.5 ) );
  vec3 n = mix( 2.0 * a * b, 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), e );
  return clamp( mix( a, n, al ), 0.0, 1.0 );
}
vec3 gMc136 = vec3( 1.0 );
`,y=`#include <normal_fragment_begin>
  {
    vec3 vd136 = normalize( vViewPosition );
    vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
    vec3 ya136 = cross( vd136, xa136 );
    vec2 uv136 = vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5;
    float cs136 = cos( uMatcapRot136 ), sn136 = sin( uMatcapRot136 );
    uv136 = vec2( uv136.x * cs136 - uv136.y * sn136, uv136.x * sn136 + uv136.y * cs136 ) + vec2( 0.5 - ( 0.5 * cs136 - 0.5 * sn136 ), 0.5 - ( 0.5 * sn136 + 0.5 * cs136 ) );
    gMc136 = texture2D( uMatcap136, uv136 ).rgb;
    if ( uMcapPost136 < 0.5 ) diffuseColor.rgb *= gMc136;
  }`;function R(g,o,a){if(T(g),!o||o.userData.matcap136)return{ok:!0};let p=h(a.image,a.wrapping,void 0,void 0,"none",1001),l={value:p.texture},t=Number.isFinite(a.alpha)?a.alpha:1,v=Number.isFinite(globalThis.__MCAPW136)?globalThis.__MCAPW136:globalThis.__MCAPA136===!0?t/Math.min(1,Math.max(1e-5,t+1)):t,M={value:v};o.userData&&(o.userData.__mcapW136={calpha:v,lalpha:t,accum:globalThis.__MCAPA136===!0?1:0,accumSource:"assumed",mode:Number.isFinite(a.mode)?a.mode:null,rot:Number.isFinite(a.rotation)?a.rotation:0});let d={value:(Number.isFinite(a.rotation)?a.rotation:0)*Math.PI/180},D=o.onBeforeCompile;return o.onBeforeCompile=(e,w)=>{D?.call(o,e,w),e.uniforms.uMatcap136=l,e.uniforms.uMatcapA136=M,e.uniforms.uMatcapRot136=d;let r={value:1},n={value:0},c={value:0},u={value:new g.Vector3(...a.colour||[1,1,1])},i={value:1},_={value:0},m={value:Number.isFinite(a.colAlpha)?a.colAlpha:1},b={value:0};e.uniforms.uMcapPost136=r,e.uniforms.uTexPost136=n,e.uniforms.uColPost136=c,n.value=o.map&&!o.userData.texture136?1:0,e.uniforms.uColVal136=u,e.uniforms.uTexA136=i,e.uniforms.uTexM136=_,e.uniforms.uColA136=m,e.uniforms.uColM136=b,typeof window<"u"&&(window.__factList136=window.__factList136||[]).push({mat:o.name||o.uuid,u:{uMcapPost:r,uTexPost:n,uColPost:c,uColVal:u,uTexA:i,uTexM:_,uColA:m,uColM:b,uMatcapA136:M,rot:d,tex:l},hasTex:!!o.userData.texture136,alpha:a.alpha,mode:a.mode});let s={value:Number.isFinite(globalThis.__MCAPMODE136)?Number(globalThis.__MCAPMODE136):Number.isFinite(a.mode)?a.mode:0};e.uniforms.uMatcapMode136=s,o.userData&&(o.userData.__mcapU136={post:r.value,texPost:n.value,colPost:c.value,texA:i.value,colA:m.value,col:[u.value.x,u.value.y,u.value.z],hasMap:!!o.map,hasTex136:!!(o.userData&&o.userData.texture136)}),typeof window<"u"&&(window.__mcapList136=window.__mcapList136||[]).push({u:s,alpha:a.alpha,mode:s.value,mat:o.name||o.uuid}),e.fragmentShader=`uniform float uMcapPost136; uniform float uTexPost136; uniform float uColPost136; uniform vec3 uColVal136; uniform float uTexA136; uniform float uTexM136; uniform float uColA136; uniform float uColM136;
uniform sampler2D uMatcap136; uniform float uMatcapA136; uniform float uMatcapRot136; uniform float uMatcapMode136;
`+N+e.fragmentShader.replace("#include <normal_fragment_begin>",y),e.fragmentShader.includes("#include <map_fragment>")&&(e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix( diffuseColor.rgb, vec3(1.0), uTexPost136 ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3(1.0), uColPost136 );`));let x=Number(globalThis.__MCPROBE136||0),C=x===1?`
 gl_FragColor.rgb = mcPre136;
`:x===2?`
 gl_FragColor.rgb = gMc136;
`:"",f=`
 vec3 mcPre136 = gl_FragColor.rgb;
 gl_FragColor.rgb = mix( gl_FragColor.rgb, lce136( gl_FragColor.rgb, gMc136, uMatcapA136, uMatcapMode136 ), uMcapPost136 );
${o.map?" if ( uTexPost136 > 0.5 ) { vec3 t136 = texture2D( map, vMapUv ).rgb; gl_FragColor.rgb = lce136( gl_FragColor.rgb, t136, uTexA136, uTexM136 ); }":""}
 if ( uColPost136 > 0.5 ) { gl_FragColor.rgb = lce136( gl_FragColor.rgb, uColVal136, uColA136, uColM136 ); }
`;e.fragmentShader.includes("/*SEAM136_END*/")?e.fragmentShader=e.fragmentShader.replace("/*SEAM136_END*/","/*SEAM136_END*/"+f+C+(e.fragmentShader.includes("seamB136")?`
 gl_FragColor.rgb = seamB136;
`:"")):e.fragmentShader.includes("#include <opaque_fragment>")?e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+f+C):e.fragmentShader=e.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+f)},o.userData.matcap136={image:a.image,alpha:a.alpha,texPost:!!o.map},S(o),F(p,e=>{l.value=e,o.needsUpdate=!0}),o.needsUpdate=!0,A("applied",P.applied+1),{ok:!0}}export{R as applyMatcap136};
