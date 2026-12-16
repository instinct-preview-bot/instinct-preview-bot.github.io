import{a as G,b as w,c as X,d as I,e as ee,f as ne,h as te}from"./chunk-FHBL6EXM.js";import{a as Y}from"./chunk-BS7RWCPA.js";import{a as oe,b as j,c as ie}from"./chunk-VS6ADEUX.js";import"./chunk-E66R5KV2.js";import"./chunk-T72IW7ZN.js";import"./chunk-C77CTDP2.js";var g=C=>Number.isFinite(C)?C.toFixed(6):"0.0",D=C=>`vec3( ${g(C[0])}, ${g(C[1])}, ${g(C[2])} )`,re=`vec3 scBlend136( vec3 a, vec3 b, float al, int mo ) {
  if ( mo == 0 ) return mix( a, b, al );
  if ( mo == 1 ) return mix( a, a * b, al );
  if ( mo == 2 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  if ( mo == 3 ) {
    vec3 t = mix( vec3(1.0) - 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, step( a, vec3( 0.5 ) ) );
    return clamp( mix( a, t, al ), 0.0, 1.0 );
  }
  return vec3( 1.0 );
}
`;function se(C,i){let a=C.ramp,u=a.colors||[],S=a.steps||[],x=Math.max(1,Math.min(10,u.length)),T=p=>D(u[p]||u[u.length-1]||[0,0,0]),A=a.gradientType===1?`length( p - ${D(a.origin)} )`:`dot( normalize( ${D(a.direction)} ), p - ${D(a.origin)} )`,M=a.far-a.near,c=[];for(let p=1;p<x;p++){let r=Number.isFinite(S[p-1])?S[p-1]:1,f=Number.isFinite(S[p])?S[p]:1,N=Math.abs(f-r)<1e-6?1e-6:f-r,B=`clamp( ( s - ${g(r)} ) / ${g(N)}, 0.0, 1.0 )`;c.push(`  m = mix( m, ${T(p)}, ${a.smooth?`smoothstep( 0.0, 1.0, ${B} )`:B} );`)}return`vec3 scDepth136_${i}( vec3 p ) {
  float r = ${A};
  float s = ( r - ${g(a.near)} ) / ${g(Math.abs(M)<1e-6?1e-6:M)};
  vec3 m = ${T(0)};
${c.join(`
`)}
  return m;
}`}function pe(C,i,a){if(oe(C),ee(i),!i||!a||!Array.isArray(a.layers)||i.userData.stackColor136)return{ok:!0};let u=[...a.layers].reverse(),S=typeof globalThis.__SCMC136=="string"?globalThis.__SCMC136.split(",").map(e=>e.trim()===""?NaN:Number(e)):[],x=Number.isFinite(globalThis.__SCSOLO136)?globalThis.__SCSOLO136:-1,T=u.findIndex(e=>e.kind===0),A=T<0&&u.length>0&&u[0]&&u[0].kind===1&&!!i.map,M=T>=0?u[T]:{kind:0,rgb:[i.color.r,i.color.g,i.color.b],alpha:1,mode:0,synthetic:!0},c=[],p=[],r=[],f=0,N=[];r.push(A?"vec3 comp136 = diffuseColor.rgb;":`vec3 comp136 = ${D(M.rgb)};`);let B=null;globalThis.__SCSEED136!=="zero"&&(f=f+(1-f)*M.alpha),r.push(`float acc136 = ${g(f)};`);let F=!1,H=!1,V=!1,W=!1,K=[],P=-1,E=Number.isFinite(globalThis.__MCPIDX136)?globalThis.__MCPIDX136:0,R=null,q=null,J=null;for(let e=A?1:T+1;e<u.length;e++){let n=u[e];if(n.kind===3){V=!0,r.push(te(n,"n"+e));continue}let h=n.kind===2&&Number.isFinite(S[c.length])?Math.min(1,Math.max(0,S[c.length])):n.alpha,m=h/Math.min(1,Math.max(1e-5,h+f)),l=m,t=Math.round(n.mode),o=null;if(n.kind===2){P++,globalThis.__MCAPA136===!0&&(l=Math.min(1,Math.max(0,n.alpha)),o="rawAlpha"),Number.isFinite(globalThis.__MCAPW136)&&(l=Math.min(1,Math.max(0,globalThis.__MCAPW136)),o="weight"),Number.isFinite(globalThis.__MCAPMODE136)&&(t=Math.round(globalThis.__MCAPMODE136),o=(o?o+"+":"")+"mode");let s=globalThis.__MCAPMODEI136?.[P];Number.isFinite(s)&&(t=Math.round(s),o=(o?o+"+":"")+"mode#"+P)}let _=f+(1-f)*h,b;if(n.kind===0)b=D(n.rgb);else if(n.kind===1){let v=`uSC136_${c.length}`;c.push(v);let d=j(n.image,n.wrapping,void 0,void 0,"none",1001);p.push(d),H=!0,b=`texture2D( ${v}, uvTex136 ).rgb`}else if(n.kind===2){let v=`uSC136_${c.length}`;c.push(v);let d=j(n.image,n.wrapping,void 0,void 0,"none",1001);p.push(d);let $=(Number.isFinite(n.rotation)?n.rotation:0)*Math.PI/180,k=Math.cos($),L=Math.sin($);F=!0,b=`texture2D( ${v}, mat2( ${g(k)}, ${g(L)}, ${g(-L)}, ${g(k)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb`}else if(n.kind===4){if(globalThis.__DEPTH136==="off")continue;W=!0;let s="d"+e;K.push(se(n,s)),b=`scDepth136_${s}( vObj136 )`}else continue;N.push({kind:n.kind,alpha:n.alpha,la:h,calpha:+l.toFixed(6),calphaLaw:+m.toFixed(6),accIn:+f.toFixed(6),accOut:+_.toFixed(6),mode:t,modeLaw:Math.round(n.mode),knob:o,weightExpr:g(l)}),(n.kind===1||n.kind===2)&&(r.push(`vec3 scSmp136_${c.length-1} = ${b};`),b=`scSmp136_${c.length-1}`),n.kind===2&&P===E&&(R=`scSmp136_${c.length-1}`,J=n.image??null,globalThis.__MCPIN136===!0&&r.push("mcpProbe136 = "+R+";")),n.kind===2&&P===E&&globalThis.__MCPPRE136===!0&&(r.push("mcpProbe136 = comp136;"),q="mcpProbe136"),r.push(`comp136 = scBlend136( comp136, ${b}, ${g(l)}, ${t} );`),n.kind===2&&P===E&&globalThis.__MCPOUT136===!0&&(r.push("mcpProbe136 = comp136;"),q="mcpProbe136"),r.push(`acc136 = ${g(_)};`),f=_}if(typeof globalThis.__SEED136=="number"&&(r.length=Math.min(r.length,2+globalThis.__SEED136*2)),x===97)r.length=0,r.push("vec3 comp136 = normal * 0.5 + 0.5;"),F=!1;else if(x===99)r.length=0,r.push("vec3 comp136 = vec3( uvBase136, 0.0 );"),F=!0;else if(x>=0){let n=u.filter(h=>h.kind===2)[x];if(n){let m=`uSC136_${c.length}`,l=j(n.image,n.wrapping,void 0,void 0,"none",1001);c.push(m),p.push(l);let t=(Number.isFinite(n.rotation)?n.rotation:0)*Math.PI/180,o=Math.cos(t),_=Math.sin(t);r.length=0,r.push(`vec3 comp136 = texture2D( ${m}, mat2( ${g(o)}, ${g(_)}, ${g(-_)}, ${g(o)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb;`),F=!0}}let z=globalThis.__SCLIT136===!0;z||r.push("diffuseColor.rgb = comp136;");let Z=()=>`vec3 vd136 = normalize( vViewPosition );
  vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
  vec3 ya136 = cross( vd136, xa136 );
  vec2 uvBase136 = ${globalThis.__SCUVC136?"vec2( 0.5 )":"vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5"};
`,le=F?Z():"",Q=globalThis.__LIGHTA136,y=Number.isFinite(Q)?Q:Number.isFinite(a.light?.alpha)?a.light.alpha:1,O=Number.isFinite(a.light?.mode)?Math.round(a.light.mode):0,ae=i.onBeforeCompile,U=null;i.onBeforeCompile=(e,n)=>{ae?.call(i,e,n),U=e,c.forEach((t,o)=>{e.uniforms[t]={value:p[o].texture}}),e.fragmentShader=(globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`vec3 mcpProbe136 = vec3( 0.0 );
`:"")+"uniform sampler2D "+c.join("; uniform sampler2D ")+`;
`+re+(V?ne:"")+e.fragmentShader;let h=!1;if(H){let t=e.fragmentShader.includes("vMapUv")?"#define uvTex136 vMapUv":e.fragmentShader.includes("vUv")?"#define uvTex136 vUv":"#define uvTex136 ( uvBase136 )";h=!e.fragmentShader.includes("vMapUv")&&!e.fragmentShader.includes("vUv"),e.fragmentShader=t+`
`+e.fragmentShader}W&&(e.fragmentShader=K.join(`
`)+`
`+e.fragmentShader),(V||W)&&(e.vertexShader=`varying vec3 vObj136;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vObj136 = transformed;`),e.fragmentShader=`varying vec3 vObj136;
`+e.fragmentShader),w(i,e,"#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {
`+(h&&!F?Z():le)+r.join(`
    `)+`
  }`,"sc1");let m=globalThis.__NZDBG136===!0,l=globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`
  gl_FragColor.rgb = mcpProbe136;
`:a.unlit===!0?`
  gl_FragColor.rgb = diffuseColor.rgb;
`:globalThis.__COMP136===!0?`
  gl_FragColor.rgb = comp136;
`:globalThis.__CAL136===!0?`
  gl_FragColor.rgb = vec3( ${Number.isFinite(globalThis.__CALV136)?globalThis.__CALV136.toFixed(6):"0.25"} );
`:m?`
  gl_FragColor.rgb = vObj136 * 0.01;
`:z?`
`:`
  gl_FragColor.rgb = scBlend136( diffuseColor.rgb, gl_FragColor.rgb, ${g(y)}, ${O} );
`;globalThis.__MCPIN136===!0&&I(i,"MCPIN136",30),globalThis.__MCPPRE136===!0&&I(i,"MCPPRE136",30),globalThis.__MCPOUT136===!0&&I(i,"MCPOUT136",30),i.userData.mcpProbe136={target:E,image:J,inputVar:R,outputVar:q,blend:"scBlend136(comp136, texel, calphaW, modeW)",mode:"record"},i.userData.__stackFrag136=X(i,e,"stackFrag",G("#include <opaque_fragment>")),i.userData.__ins136={hadOpaque:e.fragmentShader.includes("#include <opaque_fragment>"),hadOutput:e.fragmentShader.includes("#include <output_fragment>"),lightLineLen:l.length,lightAlpha:y,lightMode:O},e.fragmentShader.includes("#include <opaque_fragment>")?w(i,e,"#include <opaque_fragment>","#include <opaque_fragment>"+l+(globalThis.__GUARD136===!0?`
  gl_FragColor.rgb = ( gl_FragColor.rgb == diffuseColor.rgb ) ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
`:"")+(globalThis.__OUTL136===!0?`
  gl_FragColor.rgb = outgoingLight;
`:"")+(globalThis.__GUARDT136===!0?`
  gl_FragColor.rgb = ( outgoingLight == diffuseColor.rgb ) ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
`:"")+(globalThis.__TEXEL136===!0&&c.length?`
  gl_FragColor.rgb = texture2D( uSC136_0, vec2( 0.5 ) ).rgb;
`:"")+(globalThis.__DUAL136===!0&&c.length?`
  gl_FragColor.rgb = vec3( comp136.r, comp136.g, scSmp136_0.b );
`:"")+(globalThis.__SENT136===!0?`
  gl_FragColor.rgb = vec3( comp136.r, comp136.g, 1.0 );
`:"")+(globalThis.__SMP136!==void 0&&e.fragmentShader.includes("scSmp136_")?`
  gl_FragColor.rgb = scSmp136_${Number(globalThis.__SMP136)};
`:"")+(globalThis.__UVP136===!0&&e.fragmentShader.includes("uvBase136")?`
  gl_FragColor.rgb = vec3( uvBase136, 0.0 );
`:""),"sc2"):w(i,e,"#include <output_fragment>","#include <output_fragment>"+l,"sc3"),i.userData.__stackFragPost136=X(i,e,"stackFragPost",G("#include <dithering_fragment>"))};{let e=(t,o,_,b)=>{let s=(d,$)=>d+($-d)*_;return b===0?[s(t[0],o[0]),s(t[1],o[1]),s(t[2],o[2])]:b===1?[s(t[0],t[0]*o[0]),s(t[1],t[1]*o[1]),s(t[2],t[2]*o[2])]:b===2?[s(t[0],1-(1-t[0])*(1-o[0])),s(t[1],1-(1-t[1])*(1-o[1])),s(t[2],1-(1-t[2])*(1-o[2]))]:t.map((d,$)=>{let k=o[$],L=d<=.5?2*d*k:1-2*(1-d)*(1-k),ce=1-2*(1-d)*(1-k);return Math.min(1,Math.max(0,d+(L-d)*_))})},n=t=>Array.isArray(t)?t.map(o=>+o.toFixed(4)):t,h=[],m=M.rgb.slice(),l=0;h.push({step:"base(colour)",value:n(m),alpha:M.alpha,mode:M.mode??0,acc:0}),globalThis.__SCSEED136!=="zero"&&(l=l+(1-l)*M.alpha);for(let t=T+1;t<u.length;t++){let o=u[t];if(o.kind===1){let v=o.alpha,d=v/Math.min(1,Math.max(1e-5,v+l));h.push({step:"kind1(texture "+(o.image||"?")+")",value:"texture",alpha:v,calpha:+d.toFixed(4),mode:o.mode,acc:+l.toFixed(4)}),l=l+(1-l)*v;continue}let _=o.alpha,b=_/Math.min(1,Math.max(1e-5,_+l)),s=o.kind===0?o.rgb||[0,0,0]:o.kind===2?"matcap-texture":o.kind===4?"depth-ramp":"noise";o.kind===0&&(m=e(m,s,b,o.mode)),h.push({step:"kind"+o.kind+(o.kind===2?"("+(o.image||"?")+")":""),value:Array.isArray(s)?n(s):s,after:Array.isArray(s)?n(m):"(texture sample unknown here)",alpha:_,calpha:+b.toFixed(4),mode:o.mode,acc:+l.toFixed(4)}),l=l+(1-l)*_}i.userData.__chainTrace136={stored:(a.all??[]).map(t=>({i:t.i,type:t.type,alpha:t.alpha,mode:t.mode,visible:t.visible,rgb:t.rgb?n(t.rgb):null,image:t.image??null})),walk:u.map(t=>"kind"+t.kind+"/a"+t.alpha+"/m"+t.mode),baseIdx:T,steps:h,light:a.light??null}}return i.userData.__stackWalk136=N,i.userData.stackColor136={layers:u.length,matcaps:c.length,lightAlpha:y,lightMode:O,probe:[x,z?"lit":"",globalThis.__SCUVC136?"uvc":"",String(globalThis.__SCMC136??""),String(globalThis.__SCSEED136??"")].join("/")},typeof window<"u"&&(window.__stackList136=window.__stackList136||[]).push({mesh:i.name||i.uuid,matType:i.type,layers:a.layers.map(e=>({kind:e.kind,alpha:e.alpha,mode:e.mode,image:e.image??null,rotation:e.rotation??null,rgb:e.rgb??null})),record:a.all??null,lightAlphaUsed:y,calphas:u.map((e,n)=>(n<=T,null)),light:{alpha:y,mode:O}}),p.forEach((e,n)=>ie(e,h=>{let m=c[n];m&&U?.uniforms?.[m]&&(U.uniforms[m].value=h),i.needsUpdate=!0})),globalThis.__STACKDIAG136===!0&&(i.userData.__samplerDims=()=>c.map(e=>{let n=U?.uniforms?.[e]?.value;return n?n.image?n.image.width+"x"+n.image.height:"no-image":"no-shader"})),Y(i),i.needsUpdate=!0,{ok:!0}}export{pe as applyStackColor136};
