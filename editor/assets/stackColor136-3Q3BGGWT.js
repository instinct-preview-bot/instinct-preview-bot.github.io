import{a as z,b as w,c as H,d as j,e as ee,f as ne,h as te}from"./chunk-FHBL6EXM.js";import{a as oe,b as B,c as ie}from"./chunk-VS6ADEUX.js";import{a as Y}from"./chunk-BS7RWCPA.js";import"./chunk-E66R5KV2.js";import"./chunk-T72IW7ZN.js";import"./chunk-C77CTDP2.js";var u=p=>Number.isFinite(p)?p.toFixed(6):"0.0",D=p=>`vec3( ${u(p[0])}, ${u(p[1])}, ${u(p[2])} )`,ae=`vec3 scBlend136( vec3 a, vec3 b, float al, int mo ) {
  if ( mo == 0 ) return mix( a, b, al );
  if ( mo == 1 ) return mix( a, a * b, al );
  if ( mo == 2 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  if ( mo == 3 ) {
    vec3 t = mix( vec3(1.0) - 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, step( a, vec3( 0.5 ) ) );
    return clamp( mix( a, t, al ), 0.0, 1.0 );
  }
  return vec3( 1.0 );
}
`;function se(p,i){let r=p.ramp,g=r.colors||[],x=r.steps||[],S=Math.max(1,Math.min(10,g.length)),C=_=>D(g[_]||g[g.length-1]||[0,0,0]),A=r.gradientType===1?`length( p - ${D(r.origin)} )`:`dot( normalize( ${D(r.direction)} ), p - ${D(r.origin)} )`,M=r.far-r.near,c=[];for(let _=1;_<S;_++){let l=Number.isFinite(x[_-1])?x[_-1]:1,v=Number.isFinite(x[_])?x[_]:1,N=Math.abs(v-l)<1e-6?1e-6:v-l,V=`clamp( ( s - ${u(l)} ) / ${u(N)}, 0.0, 1.0 )`;c.push(`  m = mix( m, ${C(_)}, ${r.smooth?`smoothstep( 0.0, 1.0, ${V} )`:V} );`)}return`vec3 scDepth136_${i}( vec3 p ) {
  float r = ${A};
  float s = ( r - ${u(r.near)} ) / ${u(Math.abs(M)<1e-6?1e-6:M)};
  vec3 m = ${C(0)};
${c.join(`
`)}
  return m;
}`}var ce="any( notEqual( diffuseColor.rgb, gl_FragColor.rgb ) )";function _e(p,i){return Array.isArray(p)&&Array.isArray(i)&&p.length===3&&i.length===3&&p.every((r,g)=>r===i[g])}function ge(p,i){return`
  if ( ${ce} ) gl_FragColor.rgb = scBlend136( diffuseColor.rgb, gl_FragColor.rgb, ${u(p)}, ${i} );
`}function be(p,i,r){if(oe(p),ee(i),!i||!r||!Array.isArray(r.layers)||i.userData.stackColor136)return{ok:!0};let g=[...r.layers].reverse(),x=typeof globalThis.__SCMC136=="string"?globalThis.__SCMC136.split(",").map(e=>e.trim()===""?NaN:Number(e)):[],S=Number.isFinite(globalThis.__SCSOLO136)?globalThis.__SCSOLO136:-1,C=g.findIndex(e=>e.kind===0),A=C<0&&g.length>0&&g[0]&&g[0].kind===1&&!!i.map,M=C>=0?g[C]:{kind:0,rgb:[i.color.r,i.color.g,i.color.b],alpha:1,mode:0,synthetic:!0},c=[],_=[],l=[],v=0,N=[];l.push(A?"vec3 comp136 = diffuseColor.rgb;":`vec3 comp136 = ${D(M.rgb)};`);let V=null;globalThis.__SCSEED136!=="zero"&&(v=v+(1-v)*M.alpha),l.push(`float acc136 = ${u(v)};`);let F=!1,X=!1,G=!1,O=!1,K=[],P=-1,E=Number.isFinite(globalThis.__MCPIDX136)?globalThis.__MCPIDX136:0,W=null,q=null,J=null;for(let e=A?1:C+1;e<g.length;e++){let n=g[e];if(n.kind===3){G=!0,l.push(te(n,"n"+e));continue}let h=n.kind===2&&Number.isFinite(x[c.length])?Math.min(1,Math.max(0,x[c.length])):n.alpha,m=h/Math.min(1,Math.max(1e-5,h+v)),a=m,t=Math.round(n.mode),o=null;if(n.kind===2){P++,globalThis.__MCAPA136===!0&&(a=Math.min(1,Math.max(0,n.alpha)),o="rawAlpha"),Number.isFinite(globalThis.__MCAPW136)&&(a=Math.min(1,Math.max(0,globalThis.__MCAPW136)),o="weight"),Number.isFinite(globalThis.__MCAPMODE136)&&(t=Math.round(globalThis.__MCAPMODE136),o=(o?o+"+":"")+"mode");let s=globalThis.__MCAPMODEI136?.[P];Number.isFinite(s)&&(t=Math.round(s),o=(o?o+"+":"")+"mode#"+P)}let d=v+(1-v)*h,b;if(n.kind===0)b=D(n.rgb);else if(n.kind===1){let T=`uSC136_${c.length}`;c.push(T);let f=B(n.image,n.wrapping,void 0,void 0,"none",1001);_.push(f),X=!0,b=`texture2D( ${T}, uvTex136 ).rgb`}else if(n.kind===2){let T=`uSC136_${c.length}`;c.push(T);let f=B(n.image,n.wrapping,void 0,void 0,"none",1001);_.push(f);let $=(Number.isFinite(n.rotation)?n.rotation:0)*Math.PI/180,k=Math.cos($),I=Math.sin($);F=!0,b=`texture2D( ${T}, mat2( ${u(k)}, ${u(I)}, ${u(-I)}, ${u(k)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb`}else if(n.kind===4){if(globalThis.__DEPTH136==="off")continue;O=!0;let s="d"+e;K.push(se(n,s)),b=`scDepth136_${s}( vObj136 )`,l.push(`scDepthOut136 = ${b};`)}else continue;N.push({kind:n.kind,alpha:n.alpha,la:h,calpha:+a.toFixed(6),calphaLaw:+m.toFixed(6),accIn:+v.toFixed(6),accOut:+d.toFixed(6),mode:t,modeLaw:Math.round(n.mode),knob:o,weightExpr:u(a)}),(n.kind===1||n.kind===2)&&(l.push(`vec3 scSmp136_${c.length-1} = ${b};`),b=`scSmp136_${c.length-1}`),n.kind===2&&P===E&&(W=`scSmp136_${c.length-1}`,J=n.image??null,globalThis.__MCPIN136===!0&&l.push("mcpProbe136 = "+W+";")),n.kind===2&&P===E&&globalThis.__MCPPRE136===!0&&(l.push("mcpProbe136 = comp136;"),q="mcpProbe136"),l.push(`comp136 = scBlend136( comp136, ${b}, ${u(a)}, ${t} );`),n.kind===2&&P===E&&globalThis.__MCPOUT136===!0&&(l.push("mcpProbe136 = comp136;"),q="mcpProbe136"),l.push(`acc136 = ${u(d)};`),v=d}if(typeof globalThis.__SEED136=="number"&&(l.length=Math.min(l.length,2+globalThis.__SEED136*2)),S===97)l.length=0,l.push("vec3 comp136 = normal * 0.5 + 0.5;"),F=!1;else if(S===99)l.length=0,l.push("vec3 comp136 = vec3( uvBase136, 0.0 );"),F=!0;else if(S>=0){let n=g.filter(h=>h.kind===2)[S];if(n){let m=`uSC136_${c.length}`,a=B(n.image,n.wrapping,void 0,void 0,"none",1001);c.push(m),_.push(a);let t=(Number.isFinite(n.rotation)?n.rotation:0)*Math.PI/180,o=Math.cos(t),d=Math.sin(t);l.length=0,l.push(`vec3 comp136 = texture2D( ${m}, mat2( ${u(o)}, ${u(d)}, ${u(-d)}, ${u(o)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb;`),F=!0}}let R=globalThis.__SCLIT136===!0;R||l.push("diffuseColor.rgb = comp136;");let Z=()=>`vec3 vd136 = normalize( vViewPosition );
  vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
  vec3 ya136 = cross( vd136, xa136 );
  vec2 uvBase136 = ${globalThis.__SCUVC136?"vec2( 0.5 )":"vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5"};
`,re=F?Z():"",Q=globalThis.__LIGHTA136,y=Number.isFinite(Q)?Q:Number.isFinite(r.light?.alpha)?r.light.alpha:1,L=Number.isFinite(globalThis.__LIGHTM136)?Math.round(globalThis.__LIGHTM136):Number.isFinite(r.light?.mode)?Math.round(r.light.mode):0,le=i.onBeforeCompile,U=null;i.onBeforeCompile=(e,n)=>{le?.call(i,e,n),U=e,c.forEach((o,d)=>{e.uniforms[o]={value:_[d].texture}}),e.fragmentShader=(globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`vec3 mcpProbe136 = vec3( 0.0 );
`:"")+"uniform sampler2D "+c.join("; uniform sampler2D ")+`;
`+ae+(G?ne:"")+e.fragmentShader;let h=!1;if(X){let o=e.fragmentShader.includes("vMapUv")?"#define uvTex136 vMapUv":e.fragmentShader.includes("vUv")?"#define uvTex136 vUv":"#define uvTex136 ( uvBase136 )";h=!e.fragmentShader.includes("vMapUv")&&!e.fragmentShader.includes("vUv"),e.fragmentShader=o+`
`+e.fragmentShader}O&&(e.fragmentShader=`vec3 scDepthOut136 = vec3( 0.0 );
`+K.join(`
`)+`
`+e.fragmentShader),(G||O)&&(e.vertexShader=`varying vec3 vObj136;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vObj136 = transformed;`),e.fragmentShader=`varying vec3 vObj136;
`+e.fragmentShader),w(i,e,"#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {
`+(h&&!F?Z():re)+l.join(`
    `)+`
  }`,"sc1");let m=globalThis.__NZDBG136===!0,a=globalThis.__DEPTHOUT136===!0&&O,t=globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`
  gl_FragColor.rgb = mcpProbe136;
`:r.unlit===!0?`
  gl_FragColor.rgb = diffuseColor.rgb;
`:globalThis.__COMP136===!0?`
  gl_FragColor.rgb = comp136;
`:globalThis.__CAL136===!0?`
  gl_FragColor.rgb = vec3( ${Number.isFinite(globalThis.__CALV136)?globalThis.__CALV136.toFixed(6):"0.25"} );
`:m?`
  gl_FragColor.rgb = vObj136 * 0.01;
`:R?`
`:ge(y,L);globalThis.__MCPIN136===!0&&j(i,"MCPIN136",30),globalThis.__MCPPRE136===!0&&j(i,"MCPPRE136",30),globalThis.__MCPOUT136===!0&&j(i,"MCPOUT136",30),i.userData.mcpProbe136={target:E,image:J,inputVar:W,outputVar:q,blend:"scBlend136(comp136, texel, calphaW, modeW)",mode:"record"},i.userData.__stackFrag136=H(i,e,"stackFrag",z("#include <opaque_fragment>")),i.userData.__ins136={hadOpaque:e.fragmentShader.includes("#include <opaque_fragment>"),hadOutput:e.fragmentShader.includes("#include <output_fragment>"),lightLineLen:t.length,lightAlpha:y,lightMode:L},e.fragmentShader.includes("#include <opaque_fragment>")?w(i,e,"#include <opaque_fragment>","#include <opaque_fragment>"+(a?`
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
`:""),"sc2"):w(i,e,"#include <output_fragment>","#include <output_fragment>"+t,"sc3"),i.userData.__stackFragPost136=H(i,e,"stackFragPost",z("#include <dithering_fragment>"))};{let e=(t,o,d,b)=>{let s=(f,$)=>f+($-f)*d;return b===0?[s(t[0],o[0]),s(t[1],o[1]),s(t[2],o[2])]:b===1?[s(t[0],t[0]*o[0]),s(t[1],t[1]*o[1]),s(t[2],t[2]*o[2])]:b===2?[s(t[0],1-(1-t[0])*(1-o[0])),s(t[1],1-(1-t[1])*(1-o[1])),s(t[2],1-(1-t[2])*(1-o[2]))]:t.map((f,$)=>{let k=o[$],I=f<=.5?2*f*k:1-2*(1-f)*(1-k),ue=1-2*(1-f)*(1-k);return Math.min(1,Math.max(0,f+(I-f)*d))})},n=t=>Array.isArray(t)?t.map(o=>+o.toFixed(4)):t,h=[],m=M.rgb.slice(),a=0;h.push({step:"base(colour)",value:n(m),alpha:M.alpha,mode:M.mode??0,acc:0}),globalThis.__SCSEED136!=="zero"&&(a=a+(1-a)*M.alpha);for(let t=C+1;t<g.length;t++){let o=g[t];if(o.kind===1){let T=o.alpha,f=T/Math.min(1,Math.max(1e-5,T+a));h.push({step:"kind1(texture "+(o.image||"?")+")",value:"texture",alpha:T,calpha:+f.toFixed(4),mode:o.mode,acc:+a.toFixed(4)}),a=a+(1-a)*T;continue}let d=o.alpha,b=d/Math.min(1,Math.max(1e-5,d+a)),s=o.kind===0?o.rgb||[0,0,0]:o.kind===2?"matcap-texture":o.kind===4?"depth-ramp":"noise";o.kind===0&&(m=e(m,s,b,o.mode)),h.push({step:"kind"+o.kind+(o.kind===2?"("+(o.image||"?")+")":""),value:Array.isArray(s)?n(s):s,after:Array.isArray(s)?n(m):"(texture sample unknown here)",alpha:d,calpha:+b.toFixed(4),mode:o.mode,acc:+a.toFixed(4)}),a=a+(1-a)*d}i.userData.__chainTrace136={stored:(r.all??[]).map(t=>({i:t.i,type:t.type,alpha:t.alpha,mode:t.mode,visible:t.visible,rgb:t.rgb?n(t.rgb):null,image:t.image??null})),walk:g.map(t=>"kind"+t.kind+"/a"+t.alpha+"/m"+t.mode),baseIdx:C,steps:h,light:r.light??null}}return i.userData.__stackWalk136=N,i.userData.stackColor136={layers:g.length,matcaps:c.length,lightAlpha:y,lightMode:L,probe:[S,R?"lit":"",globalThis.__SCUVC136?"uvc":"",String(globalThis.__SCMC136??""),String(globalThis.__SCSEED136??"")].join("/")},typeof window<"u"&&(window.__stackList136=window.__stackList136||[]).push({mesh:i.name||i.uuid,matType:i.type,layers:r.layers.map(e=>({kind:e.kind,alpha:e.alpha,mode:e.mode,image:e.image??null,rotation:e.rotation??null,rgb:e.rgb??null})),record:r.all??null,lightAlphaUsed:y,calphas:g.map((e,n)=>(n<=C,null)),light:{alpha:y,mode:L}}),_.forEach((e,n)=>ie(e,h=>{let m=c[n];m&&U?.uniforms?.[m]&&(U.uniforms[m].value=h),i.needsUpdate=!0})),globalThis.__STACKDIAG136===!0&&(i.userData.__samplerDims=()=>c.map(e=>{let n=U?.uniforms?.[e]?.value;return n?n.image?n.image.width+"x"+n.image.height:"no-image":"no-shader"})),Y(i),i.needsUpdate=!0,{ok:!0}}export{be as applyStackColor136,ce as lightFoldGuard136,_e as lightFoldSkips136,ge as stackLightLine136};
