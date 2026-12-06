import{a as r,b as s,c as p}from"./chunk-D5FTIH5Y.js";import"./chunk-LWCJJVCI.js";import{a as n,e as c}from"./chunk-7GAPNSTQ.js";import"./chunk-WOT6VMZA.js";var g=`#include <normal_fragment_begin>
  {
    vec3 vd136 = normalize( vViewPosition );
    vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
    vec3 ya136 = cross( vd136, xa136 );
    vec2 uv136 = vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5;
    float cs136 = cos( uMatcapRot136 ), sn136 = sin( uMatcapRot136 );
    uv136 = vec2( uv136.x * cs136 - uv136.y * sn136, uv136.x * sn136 + uv136.y * cs136 ) + vec2( 0.5 - ( 0.5 * cs136 - 0.5 * sn136 ), 0.5 - ( 0.5 * sn136 + 0.5 * cs136 ) );
    vec3 mc136 = texture2D( uMatcap136, uv136 ).rgb;
    diffuseColor.rgb *= mc136; // the bundle's law is a bare multiply: diffuseColor.rgb.mulAssign( matcap.rgb ), no alpha weight
  }`;function M(i,e,t){if(r(i),!e||e.userData.matcap136)return{ok:!0};let o=s(t.image,t.wrapping),u={value:o.texture},m={value:t.alpha},l={value:(Number.isFinite(t.rotation)?t.rotation:0)*Math.PI/180},v=e.onBeforeCompile;return e.onBeforeCompile=(a,f)=>{v?.call(e,a,f),a.uniforms.uMatcap136=u,a.uniforms.uMatcapA136=m,a.uniforms.uMatcapRot136=l,a.fragmentShader=`uniform sampler2D uMatcap136; uniform float uMatcapA136; uniform float uMatcapRot136;
`+a.fragmentShader.replace("#include <normal_fragment_begin>",g)},e.customProgramCacheKey=()=>e.userData.texture136?"tex136+matcap136":"matcap136",p(o,a=>{u.value=a,e.needsUpdate=!0}),e.needsUpdate=!0,e.userData.matcap136={image:t.image,alpha:t.alpha},c("applied",n.applied+1),{ok:!0}}export{M as applyMatcap136};
