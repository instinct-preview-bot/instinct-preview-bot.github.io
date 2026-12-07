import{a as b}from"./chunk-PMETDVZV.js";import{a as x,b as C,c as _}from"./chunk-2I2WYVRM.js";import"./chunk-LWCJJVCI.js";import{a as M,e as d}from"./chunk-JP7IZYDR.js";import"./chunk-WOT6VMZA.js";var S=`vec3 lce136( vec3 a, vec3 b, float al, float mo ) {
  if ( mo < 0.5 ) return mix( a, b, al );
  if ( mo < 1.5 ) return mix( a, a * b, al );
  if ( mo < 2.5 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  vec3 e = step( a, vec3( 0.5 ) );
  vec3 n = mix( 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, e );
  return clamp( mix( a, n, al ), 0.0, 1.0 );
}
vec3 gMc136 = vec3( 1.0 );
`,F=`#include <normal_fragment_begin>
  {
    vec3 vd136 = normalize( vViewPosition );
    vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
    vec3 ya136 = cross( vd136, xa136 );
    vec2 uv136 = vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5;
    float cs136 = cos( uMatcapRot136 ), sn136 = sin( uMatcapRot136 );
    uv136 = vec2( uv136.x * cs136 - uv136.y * sn136, uv136.x * sn136 + uv136.y * cs136 ) + vec2( 0.5 - ( 0.5 * cs136 - 0.5 * sn136 ), 0.5 - ( 0.5 * sn136 + 0.5 * cs136 ) );
    gMc136 = texture2D( uMatcap136, uv136 ).rgb;
    if ( uMcapPost136 < 0.5 ) diffuseColor.rgb *= gMc136;
  }`;function V(n,e,u){if(x(n),!e||e.userData.matcap136)return{ok:!0};let r=C(u.image,u.wrapping),l={value:r.texture},P={value:u.alpha},T={value:(Number.isFinite(u.rotation)?u.rotation:0)*Math.PI/180},w=e.onBeforeCompile;return e.onBeforeCompile=(o,A)=>{w?.call(e,o,A),o.uniforms.uMatcap136=l,o.uniforms.uMatcapA136=P,o.uniforms.uMatcapRot136=T;let c={value:1},a={value:0},f={value:0},i={value:new n.Vector3(...u.colour||[1,1,1])},m={value:1},s={value:0},p={value:Number.isFinite(u.colAlpha)?u.colAlpha:1},g={value:0};o.uniforms.uMcapPost136=c,o.uniforms.uTexPost136=a,o.uniforms.uColPost136=f,a.value=e.map&&!e.userData.texture136?1:0,o.uniforms.uColVal136=i,o.uniforms.uTexA136=m,o.uniforms.uTexM136=s,o.uniforms.uColA136=p,o.uniforms.uColM136=g,typeof window<"u"&&(window.__factList136=window.__factList136||[]).push({mat:e.name||e.uuid,u:{uMcapPost:c,uTexPost:a,uColPost:f,uColVal:i,uTexA:m,uTexM:s,uColA:p,uColM:g},hasTex:!!e.userData.texture136,alpha:u.alpha,mode:u.mode});let t={value:Number.isFinite(u.mode)?u.mode:0};o.uniforms.uMatcapMode136=t,typeof window<"u"&&(window.__mcapList136=window.__mcapList136||[]).push({u:t,alpha:u.alpha,mode:t.value,mat:e.name||e.uuid}),o.fragmentShader=`uniform float uMcapPost136; uniform float uTexPost136; uniform float uColPost136; uniform vec3 uColVal136; uniform float uTexA136; uniform float uTexM136; uniform float uColA136; uniform float uColM136;
uniform sampler2D uMatcap136; uniform float uMatcapA136; uniform float uMatcapRot136; uniform float uMatcapMode136;
`+S+o.fragmentShader.replace("#include <normal_fragment_begin>",F),o.fragmentShader.includes("#include <map_fragment>")&&(o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix( diffuseColor.rgb, vec3(1.0), uTexPost136 ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3(1.0), uColPost136 );`));let v=`
 gl_FragColor.rgb = mix( gl_FragColor.rgb, lce136( gl_FragColor.rgb, gMc136, uMatcapA136, uMatcapMode136 ), uMcapPost136 );
${e.map?" if ( uTexPost136 > 0.5 ) { vec3 t136 = texture2D( map, vMapUv ).rgb; gl_FragColor.rgb = lce136( gl_FragColor.rgb, t136, uTexA136, uTexM136 ); }":""}
 if ( uColPost136 > 0.5 ) { gl_FragColor.rgb = lce136( gl_FragColor.rgb, uColVal136, uColA136, uColM136 ); }
`;o.fragmentShader.includes("#include <opaque_fragment>")?o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>","#include <opaque_fragment>"+v):o.fragmentShader=o.fragmentShader.replace("#include <output_fragment>","#include <output_fragment>"+v)},e.userData.matcap136={image:u.image,alpha:u.alpha,texPost:!!e.map},b(e),_(r,o=>{l.value=o,e.needsUpdate=!0}),e.needsUpdate=!0,d("applied",M.applied+1),{ok:!0}}export{V as applyMatcap136};
