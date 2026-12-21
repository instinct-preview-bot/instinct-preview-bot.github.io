import{a as le,c as ae}from"./chunk-HZAQSJDL.js";import{a as oe,b as I,d as te}from"./chunk-5ZTH2WJT.js";import{a as ie}from"./chunk-6GSXCE72.js";import{a as H,b as j,c as X,d as B,e as re}from"./chunk-3JNOXPGI.js";import"./chunk-G2265MUM.js";import"./chunk-T72IW7ZN.js";import"./chunk-C77CTDP2.js";var u=_=>Number.isFinite(_)?_.toFixed(6):"0.0",A=_=>`vec3( ${u(_[0])}, ${u(_[1])}, ${u(_[2])} )`,me=`vec3 scBlend136( vec3 a, vec3 b, float al, int mo ) {
  if ( mo == 0 ) return mix( a, b, al );
  if ( mo == 1 ) return mix( a, a * b, al );
  if ( mo == 2 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  if ( mo == 3 ) {
    vec3 t = mix( vec3(1.0) - 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, step( a, vec3( 0.5 ) ) );
    return clamp( mix( a, t, al ), 0.0, 1.0 );
  }
  return vec3( 1.0 );
}
`;function de(_,i){let r=_.ramp,c=r.colors||[],x=r.steps||[],F=Math.max(1,Math.min(10,c.length)),C=b=>A(c[b]||c[c.length-1]||[0,0,0]),N=r.gradientType===1?`length( p - ${A(r.origin)} )`:`dot( normalize( ${A(r.direction)} ), p - ${A(r.origin)} )`,M=r.far-r.near,g=[];for(let b=1;b<F;b++){let l=Number.isFinite(x[b-1])?x[b-1]:1,v=Number.isFinite(x[b])?x[b]:1,O=Math.abs(v-l)<1e-6?1e-6:v-l,V=`clamp( ( s - ${u(l)} ) / ${u(O)}, 0.0, 1.0 )`;g.push(`  m = mix( m, ${C(b)}, ${r.smooth?`smoothstep( 0.0, 1.0, ${V} )`:V} );`)}return`vec3 scDepth136_${i}( vec3 p ) {
  float r = ${N};
  float s = ( r - ${u(r.near)} ) / ${u(Math.abs(M)<1e-6?1e-6:M)};
  vec3 m = ${C(0)};
${g.join(`
`)}
  return m;
}`}var se="any( notEqual( diffuseColor.rgb, gl_FragColor.rgb ) )";function Me(_,i){return Array.isArray(_)&&Array.isArray(i)&&_.length===3&&i.length===3&&_.every((r,c)=>r===i[c])}function _e(_,i){return`
  if ( ${se} ) gl_FragColor.rgb = scBlend136( diffuseColor.rgb, gl_FragColor.rgb, ${u(_)}, ${i} );
`}function xe(_,i,r){if(oe(_),re(i),!i||!r||!Array.isArray(r.layers)||i.userData.stackColor136)return{ok:!0};let c=[...r.layers].reverse(),x=typeof globalThis.__SCMC136=="string"?globalThis.__SCMC136.split(",").map(e=>e.trim()===""?NaN:Number(e)):[],F=Number.isFinite(globalThis.__SCSOLO136)?globalThis.__SCSOLO136:-1,C=c.findIndex(e=>e.kind===0),N=C<0&&c.length>0&&c[0]&&c[0].kind===1&&!!i.map,M=C>=0?c[C]:{kind:0,rgb:[i.color.r,i.color.g,i.color.b],alpha:1,mode:0,synthetic:!0},g=[],b=[],l=[],v=0,O=[];l.push(N?"vec3 comp136 = diffuseColor.rgb;":`vec3 comp136 = ${A(M.rgb)};`);let V=null;globalThis.__SCSEED136!=="zero"&&(v=v+(1-v)*M.alpha),l.push(`float acc136 = ${u(v)};`);let $=!1,K=!1,R=!1,E=!1,J=[],P=-1,L=Number.isFinite(globalThis.__MCPIDX136)?globalThis.__MCPIDX136:0,G=null,W=null,Z=null;for(let e=N?1:C+1;e<c.length;e++){ne&&e===ge+1&&l.push(ue);let n=c[e];if(n.kind===3){R=!0,l.push(ae(n,"n"+e));continue}let p=n.kind===2&&Number.isFinite(x[g.length])?Math.min(1,Math.max(0,x[g.length])):n.alpha,m=p/Math.min(1,Math.max(1e-5,p+v)),a=n.isMask===!0?p:m,o=Math.round(n.mode),t=n.isMask===!0?"isMaskRawAlpha":null;if(n.kind===2){P++,globalThis.__MCAPA136===!0&&(a=Math.min(1,Math.max(0,n.alpha)),t="rawAlpha"),Number.isFinite(globalThis.__MCAPW136)&&(a=Math.min(1,Math.max(0,globalThis.__MCAPW136)),t="weight"),Number.isFinite(globalThis.__MCAPMODE136)&&(o=Math.round(globalThis.__MCAPMODE136),t=(t?t+"+":"")+"mode");let s=globalThis.__MCAPMODEI136?.[P];Number.isFinite(s)&&(o=Math.round(s),t=(t?t+"+":"")+"mode#"+P)}let h=v+(1-v)*p,d;if(n.kind===0)d=A(n.rgb);else if(n.kind===1){let T=`uSC136_${g.length}`;g.push(T);let f=I(n.image,n.wrapping,void 0,void 0,"none",1001);b.push(f),K=!0,d=`texture2D( ${T}, uvTex136 ).rgb`}else if(n.kind===2){let T=`uSC136_${g.length}`;g.push(T);let f=I(n.image,n.wrapping,void 0,void 0,"none",1001);b.push(f);let D=(Number.isFinite(n.rotation)?n.rotation:0)*Math.PI/180,y=Math.cos(D),w=Math.sin(D);$=!0,d=`texture2D( ${T}, mat2( ${u(y)}, ${u(w)}, ${u(-w)}, ${u(y)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb`}else if(n.kind===4){if(globalThis.__DEPTH136==="off")continue;E=!0;let s="d"+e;J.push(de(n,s)),d=`scDepth136_${s}( vObj136 )`,l.push(`scDepthOut136 = ${d};`)}else continue;O.push({kind:n.kind,alpha:n.alpha,la:p,calpha:+a.toFixed(6),calphaLaw:+m.toFixed(6),accIn:+v.toFixed(6),accOut:+h.toFixed(6),mode:o,modeLaw:Math.round(n.mode),knob:t,weightExpr:u(a)}),(n.kind===1||n.kind===2)&&(l.push(`vec3 scSmp136_${g.length-1} = ${d};`),d=`scSmp136_${g.length-1}`),n.kind===2&&P===L&&(G=`scSmp136_${g.length-1}`,Z=n.image??null,globalThis.__MCPIN136===!0&&l.push("mcpProbe136 = "+G+";")),n.kind===2&&P===L&&globalThis.__MCPPRE136===!0&&(l.push("mcpProbe136 = comp136;"),W="mcpProbe136"),l.push(`comp136 = scBlend136( comp136, ${d}, ${u(a)}, ${o} );`),n.kind===2&&P===L&&globalThis.__MCPOUT136===!0&&(l.push("mcpProbe136 = comp136;"),W="mcpProbe136"),l.push(`acc136 = ${u(h)};`),v=h}if(typeof globalThis.__SEED136=="number"&&(l.length=Math.min(l.length,2+globalThis.__SEED136*2)),F===97)l.length=0,l.push("vec3 comp136 = normal * 0.5 + 0.5;"),$=!1;else if(F===99)l.length=0,l.push("vec3 comp136 = vec3( uvBase136, 0.0 );"),$=!0;else if(F>=0){let n=c.filter(p=>p.kind===2)[F];if(n){let m=`uSC136_${g.length}`,a=I(n.image,n.wrapping,void 0,void 0,"none",1001);g.push(m),b.push(a);let o=(Number.isFinite(n.rotation)?n.rotation:0)*Math.PI/180,t=Math.cos(o),h=Math.sin(o);l.length=0,l.push(`vec3 comp136 = texture2D( ${m}, mat2( ${u(t)}, ${u(h)}, ${u(-h)}, ${u(t)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb;`),$=!0}}let q=globalThis.__SCLIT136===!0;q||l.push("diffuseColor.rgb = comp136;");let Q=()=>`vec3 vd136 = normalize( vViewPosition );
  vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
  vec3 ya136 = cross( vd136, xa136 );
  vec2 uvBase136 = ${globalThis.__SCUVC136?"vec2( 0.5 )":"vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5"};
`,ce=$?Q():"",Y=globalThis.__LIGHTA136,S=Number.isFinite(Y)?Y:Number.isFinite(r.light?.alpha)?r.light.alpha:1,k=Number.isFinite(globalThis.__LIGHTM136)?Math.round(globalThis.__LIGHTM136):Number.isFinite(r.light?.mode)?Math.round(r.light.mode):0,z=c.length,ee=Number.isFinite(r.light?.index)?Math.max(0,Math.min(z-1,r.light.index)):0,ge=z-1-ee,ne=ee>0&&z>1,ue=`
    if ( ${se} ) comp136 = scBlend136( diffuseColor.rgb, comp136, ${u(S)}, ${k} );
`,he=i.onBeforeCompile,U=null;i.onBeforeCompile=(e,n)=>{he?.call(i,e,n),U=e,g.forEach((h,d)=>{e.uniforms[h]={value:b[d].texture}});let p=g.length?"uniform sampler2D "+g.join("; uniform sampler2D ")+`;
`:"";e.fragmentShader=(globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`vec3 mcpProbe136 = vec3( 0.0 );
`:"")+p+me+(R?le:"")+e.fragmentShader;let m=!1;if(K){let h=e.fragmentShader.includes("vMapUv")?"#define uvTex136 vMapUv":e.fragmentShader.includes("vUv")?"#define uvTex136 vUv":"#define uvTex136 ( uvBase136 )";m=!e.fragmentShader.includes("vMapUv")&&!e.fragmentShader.includes("vUv"),e.fragmentShader=h+`
`+e.fragmentShader}E&&(e.fragmentShader=`vec3 scDepthOut136 = vec3( 0.0 );
`+J.join(`
`)+`
`+e.fragmentShader),(R||E)&&(e.vertexShader=`varying vec3 vObj136;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vObj136 = transformed;`),e.fragmentShader=`varying vec3 vObj136;
`+e.fragmentShader),j(i,e,"#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {
`+(m&&!$?Q():ce)+l.join(`
    `)+`
  }`,"sc1");let a=globalThis.__NZDBG136===!0,o=globalThis.__DEPTHOUT136===!0&&E,t=globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`
  gl_FragColor.rgb = mcpProbe136;
`:r.unlit===!0?`
  gl_FragColor.rgb = diffuseColor.rgb;
`:globalThis.__COMP136===!0?`
  gl_FragColor.rgb = comp136;
`:globalThis.__CAL136===!0?`
  gl_FragColor.rgb = vec3( ${Number.isFinite(globalThis.__CALV136)?globalThis.__CALV136.toFixed(6):"0.25"} );
`:a?`
  gl_FragColor.rgb = vObj136 * 0.01;
`:q||ne?`
`:_e(S,k);globalThis.__MCPIN136===!0&&B(i,"MCPIN136",30),globalThis.__MCPPRE136===!0&&B(i,"MCPPRE136",30),globalThis.__MCPOUT136===!0&&B(i,"MCPOUT136",30),i.userData.mcpProbe136={target:L,image:Z,inputVar:G,outputVar:W,blend:"scBlend136(comp136, texel, calphaW, modeW)",mode:"record"},i.userData.__stackFrag136=X(i,e,"stackFrag",H("#include <opaque_fragment>")),i.userData.__ins136={hadOpaque:e.fragmentShader.includes("#include <opaque_fragment>"),hadOutput:e.fragmentShader.includes("#include <output_fragment>"),lightLineLen:t.length,lightAlpha:S,lightMode:k},e.fragmentShader.includes("#include <opaque_fragment>")?j(i,e,"#include <opaque_fragment>","#include <opaque_fragment>"+(o?`
  gl_FragColor.rgb = scDepthOut136;
`:"")+t+(globalThis.__GUARD136===!0?`
  gl_FragColor.rgb = ( gl_FragColor.rgb == diffuseColor.rgb ) ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
`:"")+(globalThis.__OUTL136===!0?`
  gl_FragColor.rgb = outgoingLight;
`:"")+(globalThis.__GUARDT136===!0?`
  gl_FragColor.rgb = ( outgoingLight == diffuseColor.rgb ) ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
`:"")+(globalThis.__TEXEL136===!0&&g.length?`
  gl_FragColor.rgb = texture2D( uSC136_0, vec2( 0.5 ) ).rgb;
`:"")+(globalThis.__DUAL136===!0&&g.length?`
  gl_FragColor.rgb = vec3( comp136.r, comp136.g, scSmp136_0.b );
`:"")+(globalThis.__SENT136===!0?`
  gl_FragColor.rgb = vec3( comp136.r, comp136.g, 1.0 );
`:"")+(globalThis.__SMP136!==void 0&&e.fragmentShader.includes("scSmp136_")?`
  gl_FragColor.rgb = scSmp136_${Number(globalThis.__SMP136)};
`:"")+(globalThis.__UVP136===!0&&e.fragmentShader.includes("uvBase136")?`
  gl_FragColor.rgb = vec3( uvBase136, 0.0 );
`:""),"sc2"):j(i,e,"#include <output_fragment>","#include <output_fragment>"+t,"sc3"),i.userData.__stackFragPost136=X(i,e,"stackFragPost",H("#include <dithering_fragment>"))};{let e=(o,t,h,d)=>{let s=(f,D)=>f+(D-f)*h;return d===0?[s(o[0],t[0]),s(o[1],t[1]),s(o[2],t[2])]:d===1?[s(o[0],o[0]*t[0]),s(o[1],o[1]*t[1]),s(o[2],o[2]*t[2])]:d===2?[s(o[0],1-(1-o[0])*(1-t[0])),s(o[1],1-(1-o[1])*(1-t[1])),s(o[2],1-(1-o[2])*(1-t[2]))]:o.map((f,D)=>{let y=t[D],w=f<=.5?2*f*y:1-2*(1-f)*(1-y),be=1-2*(1-f)*(1-y);return Math.min(1,Math.max(0,f+(w-f)*h))})},n=o=>Array.isArray(o)?o.map(t=>+t.toFixed(4)):o,p=[],m=M.rgb.slice(),a=0;p.push({step:"base(colour)",value:n(m),alpha:M.alpha,mode:M.mode??0,acc:0}),globalThis.__SCSEED136!=="zero"&&(a=a+(1-a)*M.alpha);for(let o=C+1;o<c.length;o++){let t=c[o];if(t.kind===1){let T=t.alpha,f=T/Math.min(1,Math.max(1e-5,T+a));p.push({step:"kind1(texture "+(t.image||"?")+")",value:"texture",alpha:T,calpha:+f.toFixed(4),mode:t.mode,acc:+a.toFixed(4)}),a=a+(1-a)*T;continue}let h=t.alpha,d=h/Math.min(1,Math.max(1e-5,h+a)),s=t.kind===0?t.rgb||[0,0,0]:t.kind===2?"matcap-texture":t.kind===4?"depth-ramp":"noise";t.kind===0&&(m=e(m,s,d,t.mode)),p.push({step:"kind"+t.kind+(t.kind===2?"("+(t.image||"?")+")":""),value:Array.isArray(s)?n(s):s,after:Array.isArray(s)?n(m):"(texture sample unknown here)",alpha:h,calpha:+d.toFixed(4),mode:t.mode,acc:+a.toFixed(4)}),a=a+(1-a)*h}i.userData.__chainTrace136={stored:(r.all??[]).map(o=>({i:o.i,type:o.type,alpha:o.alpha,mode:o.mode,visible:o.visible,rgb:o.rgb?n(o.rgb):null,image:o.image??null})),walk:c.map(o=>"kind"+o.kind+"/a"+o.alpha+"/m"+o.mode),baseIdx:C,steps:p,light:r.light??null}}i.userData.__stackWalk136=O,i.userData.stackColor136={layers:c.length,matcaps:g.length,lightAlpha:S,lightMode:k,probe:[F,q?"lit":"",globalThis.__SCUVC136?"uvc":"",String(globalThis.__SCMC136??""),String(globalThis.__SCSEED136??"")].join("/")},typeof window<"u"&&(window.__stackList136=window.__stackList136||[]).push({mesh:i.name||i.uuid,matType:i.type,layers:r.layers.map(e=>({kind:e.kind,alpha:e.alpha,mode:e.mode,image:e.image??null,rotation:e.rotation??null,rgb:e.rgb??null})),record:r.all??null,lightAlphaUsed:S,calphas:c.map((e,n)=>(n<=C,null)),light:{alpha:S,mode:k}}),b.forEach((e,n)=>te(e,p=>{let m=g[n];m&&U?.uniforms?.[m]&&(U.uniforms[m].value=p),i.needsUpdate=!0})),globalThis.__STACKDIAG136===!0&&(i.userData.__samplerDims=()=>g.map(e=>{let n=U?.uniforms?.[e]?.value;return n?n.image?n.image.width+"x"+n.image.height:"no-image":"no-shader"}));let pe=M.rgb||[i.color.r,i.color.g,i.color.b];return i.userData.stackSig136=pe.map(e=>Number.isFinite(e)?e.toFixed(4):"x").join(",")+"#"+c.map(e=>[e.kind,e.alpha,e.mode,e.rgb?e.rgb.map(n=>n.toFixed(4)).join(","):"-",e.image||"-"].join(":")).join("|")+"#"+S+":"+k+(r.unlit===!0?":u":"")+(N?":b":""),ie(i),i.needsUpdate=!0,{ok:!0}}export{xe as applyStackColor136,se as lightFoldGuard136,Me as lightFoldSkips136,_e as stackLightLine136};
