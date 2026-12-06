import{a as o,b as u,c as x}from"./chunk-5PLA6Z4D.js";import"./chunk-LWCJJVCI.js";import"./chunk-BMBULMGN.js";import"./chunk-WOT6VMZA.js";var i="vec3 x = (E + vec3(sp)) * albLin",a="void main(){",p=`uniform sampler2D tex136; uniform mat3 texM136; uniform float texA136; uniform float texSrgb136; varying vec2 vUv136;
vec3 l2s136(vec3 c){ c=clamp(c,0.0,1.0); return mix(c*12.92, 1.055*pow(c,vec3(1.0/2.4))-0.055, step(vec3(0.0031308), c)); }
vec3 s2l136(vec3 c){ return mix(c/12.92, pow((c+0.055)/1.055, vec3(2.4)), step(vec3(0.04045), c)); }
vec3 alb136(vec3 a){ vec3 t = texture2D(tex136, (texM136 * vec3(vUv136, 1.0)).xy).rgb;
  return texSrgb136 > 0.5 ? s2l136(mix(l2s136(a), l2s136(t), texA136)) : mix(a, t, texA136); }
`;function g(c,t,e,l=!1){o(c);let n=t.vertexShader,r=t.fragmentShader;if(!n?.includes(a)||!r?.includes(i)||r.includes("alb136"))return{ok:!1,reason:"measured shader changed, texture not applied"};t.vertexShader=`varying vec2 vUv136;
`+n.replace(a,a+" vUv136 = uv;"),t.fragmentShader=r.replace("precision highp float;",`precision highp float;
`+p).replace(i,"vec3 x = (E + vec3(sp)) * alb136(albLin)");let s=u(e.image,e.wrapping),v=new c.Matrix3;return v.setUvTransform(e.offset[0],e.offset[1],e.repeat[0],e.repeat[1],e.rotation,0,0),Object.assign(t.uniforms,{tex136:{value:s.texture},texM136:{value:v},texA136:{value:e.alpha},texSrgb136:{value:l?1:0}}),x(s,f=>{t.uniforms.tex136.value=f}),t.needsUpdate=!0,t.userData.texture136={image:e.image,alpha:e.alpha},{ok:!0}}export{g as applyTexture136};
