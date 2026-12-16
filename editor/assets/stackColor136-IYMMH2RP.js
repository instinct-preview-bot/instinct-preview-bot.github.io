import{a as G,b as I,c as H,d as j,e as ee,f as ne,h as te}from"./chunk-FHBL6EXM.js";import{a as Y}from"./chunk-BS7RWCPA.js";import{a as oe,b as B,c as ie}from"./chunk-VS6ADEUX.js";import"./chunk-E66R5KV2.js";import"./chunk-T72IW7ZN.js";import"./chunk-C77CTDP2.js";var u=C=>Number.isFinite(C)?C.toFixed(6):"0.0",k=C=>`vec3( ${u(C[0])}, ${u(C[1])}, ${u(C[2])} )`,re=`vec3 scBlend136( vec3 a, vec3 b, float al, int mo ) {
  if ( mo == 0 ) return mix( a, b, al );
  if ( mo == 1 ) return mix( a, a * b, al );
  if ( mo == 2 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  if ( mo == 3 ) {
    vec3 t = mix( vec3(1.0) - 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, step( a, vec3( 0.5 ) ) );
    return clamp( mix( a, t, al ), 0.0, 1.0 );
  }
  return vec3( 1.0 );
}
`;function se(C,i){let a=C.ramp,g=a.colors||[],S=a.steps||[],x=Math.max(1,Math.min(10,g.length)),T=d=>k(g[d]||g[g.length-1]||[0,0,0]),A=a.gradientType===1?`length( p - ${k(a.origin)} )`:`dot( normalize( ${k(a.direction)} ), p - ${k(a.origin)} )`,M=a.far-a.near,c=[];for(let d=1;d<x;d++){let l=Number.isFinite(S[d-1])?S[d-1]:1,f=Number.isFinite(S[d])?S[d]:1,O=Math.abs(f-l)<1e-6?1e-6:f-l,V=`clamp( ( s - ${u(l)} ) / ${u(O)}, 0.0, 1.0 )`;c.push(`  m = mix( m, ${T(d)}, ${a.smooth?`smoothstep( 0.0, 1.0, ${V} )`:V} );`)}return`vec3 scDepth136_${i}( vec3 p ) {
  float r = ${A};
  float s = ( r - ${u(a.near)} ) / ${u(Math.abs(M)<1e-6?1e-6:M)};
  vec3 m = ${T(0)};
${c.join(`
`)}
  return m;
}`}function pe(C,i,a){if(oe(C),ee(i),!i||!a||!Array.isArray(a.layers)||i.userData.stackColor136)return{ok:!0};let g=[...a.layers].reverse(),S=typeof globalThis.__SCMC136=="string"?globalThis.__SCMC136.split(",").map(e=>e.trim()===""?NaN:Number(e)):[],x=Number.isFinite(globalThis.__SCSOLO136)?globalThis.__SCSOLO136:-1,T=g.findIndex(e=>e.kind===0),A=T<0&&g.length>0&&g[0]&&g[0].kind===1&&!!i.map,M=T>=0?g[T]:{kind:0,rgb:[i.color.r,i.color.g,i.color.b],alpha:1,mode:0,synthetic:!0},c=[],d=[],l=[],f=0,O=[];l.push(A?"vec3 comp136 = diffuseColor.rgb;":`vec3 comp136 = ${k(M.rgb)};`);let V=null;globalThis.__SCSEED136!=="zero"&&(f=f+(1-f)*M.alpha),l.push(`float acc136 = ${u(f)};`);let F=!1,X=!1,W=!1,N=!1,K=[],P=-1,E=Number.isFinite(globalThis.__MCPIDX136)?globalThis.__MCPIDX136:0,R=null,q=null,J=null;for(let e=A?1:T+1;e<g.length;e++){let n=g[e];if(n.kind===3){W=!0,l.push(te(n,"n"+e));continue}let h=n.kind===2&&Number.isFinite(S[c.length])?Math.min(1,Math.max(0,S[c.length])):n.alpha,m=h/Math.min(1,Math.max(1e-5,h+f)),r=m,t=Math.round(n.mode),o=null;if(n.kind===2){P++,globalThis.__MCAPA136===!0&&(r=Math.min(1,Math.max(0,n.alpha)),o="rawAlpha"),Number.isFinite(globalThis.__MCAPW136)&&(r=Math.min(1,Math.max(0,globalThis.__MCAPW136)),o="weight"),Number.isFinite(globalThis.__MCAPMODE136)&&(t=Math.round(globalThis.__MCAPMODE136),o=(o?o+"+":"")+"mode");let s=globalThis.__MCAPMODEI136?.[P];Number.isFinite(s)&&(t=Math.round(s),o=(o?o+"+":"")+"mode#"+P)}let p=f+(1-f)*h,_;if(n.kind===0)_=k(n.rgb);else if(n.kind===1){let v=`uSC136_${c.length}`;c.push(v);let b=B(n.image,n.wrapping,void 0,void 0,"none",1001);d.push(b),X=!0,_=`texture2D( ${v}, uvTex136 ).rgb`}else if(n.kind===2){let v=`uSC136_${c.length}`;c.push(v);let b=B(n.image,n.wrapping,void 0,void 0,"none",1001);d.push(b);let $=(Number.isFinite(n.rotation)?n.rotation:0)*Math.PI/180,D=Math.cos($),w=Math.sin($);F=!0,_=`texture2D( ${v}, mat2( ${u(D)}, ${u(w)}, ${u(-w)}, ${u(D)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb`}else if(n.kind===4){if(globalThis.__DEPTH136==="off")continue;N=!0;let s="d"+e;K.push(se(n,s)),_=`scDepth136_${s}( vObj136 )`,l.push(`scDepthOut136 = ${_};`)}else continue;O.push({kind:n.kind,alpha:n.alpha,la:h,calpha:+r.toFixed(6),calphaLaw:+m.toFixed(6),accIn:+f.toFixed(6),accOut:+p.toFixed(6),mode:t,modeLaw:Math.round(n.mode),knob:o,weightExpr:u(r)}),(n.kind===1||n.kind===2)&&(l.push(`vec3 scSmp136_${c.length-1} = ${_};`),_=`scSmp136_${c.length-1}`),n.kind===2&&P===E&&(R=`scSmp136_${c.length-1}`,J=n.image??null,globalThis.__MCPIN136===!0&&l.push("mcpProbe136 = "+R+";")),n.kind===2&&P===E&&globalThis.__MCPPRE136===!0&&(l.push("mcpProbe136 = comp136;"),q="mcpProbe136"),l.push(`comp136 = scBlend136( comp136, ${_}, ${u(r)}, ${t} );`),n.kind===2&&P===E&&globalThis.__MCPOUT136===!0&&(l.push("mcpProbe136 = comp136;"),q="mcpProbe136"),l.push(`acc136 = ${u(p)};`),f=p}if(typeof globalThis.__SEED136=="number"&&(l.length=Math.min(l.length,2+globalThis.__SEED136*2)),x===97)l.length=0,l.push("vec3 comp136 = normal * 0.5 + 0.5;"),F=!1;else if(x===99)l.length=0,l.push("vec3 comp136 = vec3( uvBase136, 0.0 );"),F=!0;else if(x>=0){let n=g.filter(h=>h.kind===2)[x];if(n){let m=`uSC136_${c.length}`,r=B(n.image,n.wrapping,void 0,void 0,"none",1001);c.push(m),d.push(r);let t=(Number.isFinite(n.rotation)?n.rotation:0)*Math.PI/180,o=Math.cos(t),p=Math.sin(t);l.length=0,l.push(`vec3 comp136 = texture2D( ${m}, mat2( ${u(o)}, ${u(p)}, ${u(-p)}, ${u(o)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb;`),F=!0}}let z=globalThis.__SCLIT136===!0;z||l.push("diffuseColor.rgb = comp136;");let Z=()=>`vec3 vd136 = normalize( vViewPosition );
  vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
  vec3 ya136 = cross( vd136, xa136 );
  vec2 uvBase136 = ${globalThis.__SCUVC136?"vec2( 0.5 )":"vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5"};
`,le=F?Z():"",Q=globalThis.__LIGHTA136,y=Number.isFinite(Q)?Q:Number.isFinite(a.light?.alpha)?a.light.alpha:1,U=Number.isFinite(a.light?.mode)?Math.round(a.light.mode):0,ae=i.onBeforeCompile,L=null;i.onBeforeCompile=(e,n)=>{ae?.call(i,e,n),L=e,c.forEach((o,p)=>{e.uniforms[o]={value:d[p].texture}}),e.fragmentShader=(globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`vec3 mcpProbe136 = vec3( 0.0 );
`:"")+"uniform sampler2D "+c.join("; uniform sampler2D ")+`;
`+re+(W?ne:"")+e.fragmentShader;let h=!1;if(X){let o=e.fragmentShader.includes("vMapUv")?"#define uvTex136 vMapUv":e.fragmentShader.includes("vUv")?"#define uvTex136 vUv":"#define uvTex136 ( uvBase136 )";h=!e.fragmentShader.includes("vMapUv")&&!e.fragmentShader.includes("vUv"),e.fragmentShader=o+`
`+e.fragmentShader}N&&(e.fragmentShader=`vec3 scDepthOut136 = vec3( 0.0 );
`+K.join(`
`)+`
`+e.fragmentShader),(W||N)&&(e.vertexShader=`varying vec3 vObj136;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vObj136 = transformed;`),e.fragmentShader=`varying vec3 vObj136;
`+e.fragmentShader),I(i,e,"#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {
`+(h&&!F?Z():le)+l.join(`
    `)+`
  }`,"sc1");let m=globalThis.__NZDBG136===!0,r=globalThis.__DEPTHOUT136===!0&&N,t=globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`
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
  gl_FragColor.rgb = scBlend136( diffuseColor.rgb, gl_FragColor.rgb, ${u(y)}, ${U} );
`;globalThis.__MCPIN136===!0&&j(i,"MCPIN136",30),globalThis.__MCPPRE136===!0&&j(i,"MCPPRE136",30),globalThis.__MCPOUT136===!0&&j(i,"MCPOUT136",30),i.userData.mcpProbe136={target:E,image:J,inputVar:R,outputVar:q,blend:"scBlend136(comp136, texel, calphaW, modeW)",mode:"record"},i.userData.__stackFrag136=H(i,e,"stackFrag",G("#include <opaque_fragment>")),i.userData.__ins136={hadOpaque:e.fragmentShader.includes("#include <opaque_fragment>"),hadOutput:e.fragmentShader.includes("#include <output_fragment>"),lightLineLen:t.length,lightAlpha:y,lightMode:U},e.fragmentShader.includes("#include <opaque_fragment>")?I(i,e,"#include <opaque_fragment>","#include <opaque_fragment>"+(r?`
  gl_FragColor.rgb = scDepthOut136;
`:"")+t+(globalThis.__GUARD136===!0?`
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
`:""),"sc2"):I(i,e,"#include <output_fragment>","#include <output_fragment>"+t,"sc3"),i.userData.__stackFragPost136=H(i,e,"stackFragPost",G("#include <dithering_fragment>"))};{let e=(t,o,p,_)=>{let s=(b,$)=>b+($-b)*p;return _===0?[s(t[0],o[0]),s(t[1],o[1]),s(t[2],o[2])]:_===1?[s(t[0],t[0]*o[0]),s(t[1],t[1]*o[1]),s(t[2],t[2]*o[2])]:_===2?[s(t[0],1-(1-t[0])*(1-o[0])),s(t[1],1-(1-t[1])*(1-o[1])),s(t[2],1-(1-t[2])*(1-o[2]))]:t.map((b,$)=>{let D=o[$],w=b<=.5?2*b*D:1-2*(1-b)*(1-D),ce=1-2*(1-b)*(1-D);return Math.min(1,Math.max(0,b+(w-b)*p))})},n=t=>Array.isArray(t)?t.map(o=>+o.toFixed(4)):t,h=[],m=M.rgb.slice(),r=0;h.push({step:"base(colour)",value:n(m),alpha:M.alpha,mode:M.mode??0,acc:0}),globalThis.__SCSEED136!=="zero"&&(r=r+(1-r)*M.alpha);for(let t=T+1;t<g.length;t++){let o=g[t];if(o.kind===1){let v=o.alpha,b=v/Math.min(1,Math.max(1e-5,v+r));h.push({step:"kind1(texture "+(o.image||"?")+")",value:"texture",alpha:v,calpha:+b.toFixed(4),mode:o.mode,acc:+r.toFixed(4)}),r=r+(1-r)*v;continue}let p=o.alpha,_=p/Math.min(1,Math.max(1e-5,p+r)),s=o.kind===0?o.rgb||[0,0,0]:o.kind===2?"matcap-texture":o.kind===4?"depth-ramp":"noise";o.kind===0&&(m=e(m,s,_,o.mode)),h.push({step:"kind"+o.kind+(o.kind===2?"("+(o.image||"?")+")":""),value:Array.isArray(s)?n(s):s,after:Array.isArray(s)?n(m):"(texture sample unknown here)",alpha:p,calpha:+_.toFixed(4),mode:o.mode,acc:+r.toFixed(4)}),r=r+(1-r)*p}i.userData.__chainTrace136={stored:(a.all??[]).map(t=>({i:t.i,type:t.type,alpha:t.alpha,mode:t.mode,visible:t.visible,rgb:t.rgb?n(t.rgb):null,image:t.image??null})),walk:g.map(t=>"kind"+t.kind+"/a"+t.alpha+"/m"+t.mode),baseIdx:T,steps:h,light:a.light??null}}return i.userData.__stackWalk136=O,i.userData.stackColor136={layers:g.length,matcaps:c.length,lightAlpha:y,lightMode:U,probe:[x,z?"lit":"",globalThis.__SCUVC136?"uvc":"",String(globalThis.__SCMC136??""),String(globalThis.__SCSEED136??"")].join("/")},typeof window<"u"&&(window.__stackList136=window.__stackList136||[]).push({mesh:i.name||i.uuid,matType:i.type,layers:a.layers.map(e=>({kind:e.kind,alpha:e.alpha,mode:e.mode,image:e.image??null,rotation:e.rotation??null,rgb:e.rgb??null})),record:a.all??null,lightAlphaUsed:y,calphas:g.map((e,n)=>(n<=T,null)),light:{alpha:y,mode:U}}),d.forEach((e,n)=>ie(e,h=>{let m=c[n];m&&L?.uniforms?.[m]&&(L.uniforms[m].value=h),i.needsUpdate=!0})),globalThis.__STACKDIAG136===!0&&(i.userData.__samplerDims=()=>c.map(e=>{let n=L?.uniforms?.[e]?.value;return n?n.image?n.image.width+"x"+n.image.height:"no-image":"no-shader"})),Y(i),i.needsUpdate=!0,{ok:!0}}export{pe as applyStackColor136};
