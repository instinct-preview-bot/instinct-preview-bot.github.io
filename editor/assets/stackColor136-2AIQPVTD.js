import{a as z,b as w,c as H,d as B,e as oe,f as te,h as ie}from"./chunk-FHBL6EXM.js";import{a as ne}from"./chunk-6GSXCE72.js";import{a as Y,b as j,d as ee}from"./chunk-OZ75Q45E.js";import"./chunk-FOKH62K2.js";import"./chunk-T72IW7ZN.js";import"./chunk-C77CTDP2.js";var u=d=>Number.isFinite(d)?d.toFixed(6):"0.0",y=d=>`vec3( ${u(d[0])}, ${u(d[1])}, ${u(d[2])} )`,se=`vec3 scBlend136( vec3 a, vec3 b, float al, int mo ) {
  if ( mo == 0 ) return mix( a, b, al );
  if ( mo == 1 ) return mix( a, a * b, al );
  if ( mo == 2 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  if ( mo == 3 ) {
    vec3 t = mix( vec3(1.0) - 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, step( a, vec3( 0.5 ) ) );
    return clamp( mix( a, t, al ), 0.0, 1.0 );
  }
  return vec3( 1.0 );
}
`;function ce(d,i){let r=d.ramp,g=r.colors||[],x=r.steps||[],S=Math.max(1,Math.min(10,g.length)),C=b=>y(g[b]||g[g.length-1]||[0,0,0]),A=r.gradientType===1?`length( p - ${y(r.origin)} )`:`dot( normalize( ${y(r.direction)} ), p - ${y(r.origin)} )`,M=r.far-r.near,c=[];for(let b=1;b<S;b++){let l=Number.isFinite(x[b-1])?x[b-1]:1,v=Number.isFinite(x[b])?x[b]:1,O=Math.abs(v-l)<1e-6?1e-6:v-l,V=`clamp( ( s - ${u(l)} ) / ${u(O)}, 0.0, 1.0 )`;c.push(`  m = mix( m, ${C(b)}, ${r.smooth?`smoothstep( 0.0, 1.0, ${V} )`:V} );`)}return`vec3 scDepth136_${i}( vec3 p ) {
  float r = ${A};
  float s = ( r - ${u(r.near)} ) / ${u(Math.abs(M)<1e-6?1e-6:M)};
  vec3 m = ${C(0)};
${c.join(`
`)}
  return m;
}`}var ge="any( notEqual( diffuseColor.rgb, gl_FragColor.rgb ) )";function be(d,i){return Array.isArray(d)&&Array.isArray(i)&&d.length===3&&i.length===3&&d.every((r,g)=>r===i[g])}function ue(d,i){return`
  if ( ${ge} ) gl_FragColor.rgb = scBlend136( diffuseColor.rgb, gl_FragColor.rgb, ${u(d)}, ${i} );
`}function fe(d,i,r){if(Y(d),oe(i),!i||!r||!Array.isArray(r.layers)||i.userData.stackColor136)return{ok:!0};let g=[...r.layers].reverse(),x=typeof globalThis.__SCMC136=="string"?globalThis.__SCMC136.split(",").map(e=>e.trim()===""?NaN:Number(e)):[],S=Number.isFinite(globalThis.__SCSOLO136)?globalThis.__SCSOLO136:-1,C=g.findIndex(e=>e.kind===0),A=C<0&&g.length>0&&g[0]&&g[0].kind===1&&!!i.map,M=C>=0?g[C]:{kind:0,rgb:[i.color.r,i.color.g,i.color.b],alpha:1,mode:0,synthetic:!0},c=[],b=[],l=[],v=0,O=[];l.push(A?"vec3 comp136 = diffuseColor.rgb;":`vec3 comp136 = ${y(M.rgb)};`);let V=null;globalThis.__SCSEED136!=="zero"&&(v=v+(1-v)*M.alpha),l.push(`float acc136 = ${u(v)};`);let F=!1,X=!1,G=!1,E=!1,K=[],P=-1,L=Number.isFinite(globalThis.__MCPIDX136)?globalThis.__MCPIDX136:0,R=null,W=null,J=null;for(let e=A?1:C+1;e<g.length;e++){let n=g[e];if(n.kind===3){G=!0,l.push(ie(n,"n"+e));continue}let _=n.kind===2&&Number.isFinite(x[c.length])?Math.min(1,Math.max(0,x[c.length])):n.alpha,p=_/Math.min(1,Math.max(1e-5,_+v)),a=p,o=Math.round(n.mode),t=null;if(n.kind===2){P++,globalThis.__MCAPA136===!0&&(a=Math.min(1,Math.max(0,n.alpha)),t="rawAlpha"),Number.isFinite(globalThis.__MCAPW136)&&(a=Math.min(1,Math.max(0,globalThis.__MCAPW136)),t="weight"),Number.isFinite(globalThis.__MCAPMODE136)&&(o=Math.round(globalThis.__MCAPMODE136),t=(t?t+"+":"")+"mode");let s=globalThis.__MCAPMODEI136?.[P];Number.isFinite(s)&&(o=Math.round(s),t=(t?t+"+":"")+"mode#"+P)}let h=v+(1-v)*_,m;if(n.kind===0)m=y(n.rgb);else if(n.kind===1){let T=`uSC136_${c.length}`;c.push(T);let f=j(n.image,n.wrapping,void 0,void 0,"none",1001);b.push(f),X=!0,m=`texture2D( ${T}, uvTex136 ).rgb`}else if(n.kind===2){let T=`uSC136_${c.length}`;c.push(T);let f=j(n.image,n.wrapping,void 0,void 0,"none",1001);b.push(f);let k=(Number.isFinite(n.rotation)?n.rotation:0)*Math.PI/180,D=Math.cos(k),I=Math.sin(k);F=!0,m=`texture2D( ${T}, mat2( ${u(D)}, ${u(I)}, ${u(-I)}, ${u(D)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb`}else if(n.kind===4){if(globalThis.__DEPTH136==="off")continue;E=!0;let s="d"+e;K.push(ce(n,s)),m=`scDepth136_${s}( vObj136 )`,l.push(`scDepthOut136 = ${m};`)}else continue;O.push({kind:n.kind,alpha:n.alpha,la:_,calpha:+a.toFixed(6),calphaLaw:+p.toFixed(6),accIn:+v.toFixed(6),accOut:+h.toFixed(6),mode:o,modeLaw:Math.round(n.mode),knob:t,weightExpr:u(a)}),(n.kind===1||n.kind===2)&&(l.push(`vec3 scSmp136_${c.length-1} = ${m};`),m=`scSmp136_${c.length-1}`),n.kind===2&&P===L&&(R=`scSmp136_${c.length-1}`,J=n.image??null,globalThis.__MCPIN136===!0&&l.push("mcpProbe136 = "+R+";")),n.kind===2&&P===L&&globalThis.__MCPPRE136===!0&&(l.push("mcpProbe136 = comp136;"),W="mcpProbe136"),l.push(`comp136 = scBlend136( comp136, ${m}, ${u(a)}, ${o} );`),n.kind===2&&P===L&&globalThis.__MCPOUT136===!0&&(l.push("mcpProbe136 = comp136;"),W="mcpProbe136"),l.push(`acc136 = ${u(h)};`),v=h}if(typeof globalThis.__SEED136=="number"&&(l.length=Math.min(l.length,2+globalThis.__SEED136*2)),S===97)l.length=0,l.push("vec3 comp136 = normal * 0.5 + 0.5;"),F=!1;else if(S===99)l.length=0,l.push("vec3 comp136 = vec3( uvBase136, 0.0 );"),F=!0;else if(S>=0){let n=g.filter(_=>_.kind===2)[S];if(n){let p=`uSC136_${c.length}`,a=j(n.image,n.wrapping,void 0,void 0,"none",1001);c.push(p),b.push(a);let o=(Number.isFinite(n.rotation)?n.rotation:0)*Math.PI/180,t=Math.cos(o),h=Math.sin(o);l.length=0,l.push(`vec3 comp136 = texture2D( ${p}, mat2( ${u(t)}, ${u(h)}, ${u(-h)}, ${u(t)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb;`),F=!0}}let q=globalThis.__SCLIT136===!0;q||l.push("diffuseColor.rgb = comp136;");let Z=()=>`vec3 vd136 = normalize( vViewPosition );
  vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
  vec3 ya136 = cross( vd136, xa136 );
  vec2 uvBase136 = ${globalThis.__SCUVC136?"vec2( 0.5 )":"vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5"};
`,re=F?Z():"",Q=globalThis.__LIGHTA136,$=Number.isFinite(Q)?Q:Number.isFinite(r.light?.alpha)?r.light.alpha:1,N=Number.isFinite(globalThis.__LIGHTM136)?Math.round(globalThis.__LIGHTM136):Number.isFinite(r.light?.mode)?Math.round(r.light.mode):0,le=i.onBeforeCompile,U=null;i.onBeforeCompile=(e,n)=>{le?.call(i,e,n),U=e,c.forEach((h,m)=>{e.uniforms[h]={value:b[m].texture}});let _=c.length?"uniform sampler2D "+c.join("; uniform sampler2D ")+`;
`:"";e.fragmentShader=(globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`vec3 mcpProbe136 = vec3( 0.0 );
`:"")+_+se+(G?te:"")+e.fragmentShader;let p=!1;if(X){let h=e.fragmentShader.includes("vMapUv")?"#define uvTex136 vMapUv":e.fragmentShader.includes("vUv")?"#define uvTex136 vUv":"#define uvTex136 ( uvBase136 )";p=!e.fragmentShader.includes("vMapUv")&&!e.fragmentShader.includes("vUv"),e.fragmentShader=h+`
`+e.fragmentShader}E&&(e.fragmentShader=`vec3 scDepthOut136 = vec3( 0.0 );
`+K.join(`
`)+`
`+e.fragmentShader),(G||E)&&(e.vertexShader=`varying vec3 vObj136;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vObj136 = transformed;`),e.fragmentShader=`varying vec3 vObj136;
`+e.fragmentShader),w(i,e,"#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {
`+(p&&!F?Z():re)+l.join(`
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
`:q?`
`:ue($,N);globalThis.__MCPIN136===!0&&B(i,"MCPIN136",30),globalThis.__MCPPRE136===!0&&B(i,"MCPPRE136",30),globalThis.__MCPOUT136===!0&&B(i,"MCPOUT136",30),i.userData.mcpProbe136={target:L,image:J,inputVar:R,outputVar:W,blend:"scBlend136(comp136, texel, calphaW, modeW)",mode:"record"},i.userData.__stackFrag136=H(i,e,"stackFrag",z("#include <opaque_fragment>")),i.userData.__ins136={hadOpaque:e.fragmentShader.includes("#include <opaque_fragment>"),hadOutput:e.fragmentShader.includes("#include <output_fragment>"),lightLineLen:t.length,lightAlpha:$,lightMode:N},e.fragmentShader.includes("#include <opaque_fragment>")?w(i,e,"#include <opaque_fragment>","#include <opaque_fragment>"+(o?`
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
`:""),"sc2"):w(i,e,"#include <output_fragment>","#include <output_fragment>"+t,"sc3"),i.userData.__stackFragPost136=H(i,e,"stackFragPost",z("#include <dithering_fragment>"))};{let e=(o,t,h,m)=>{let s=(f,k)=>f+(k-f)*h;return m===0?[s(o[0],t[0]),s(o[1],t[1]),s(o[2],t[2])]:m===1?[s(o[0],o[0]*t[0]),s(o[1],o[1]*t[1]),s(o[2],o[2]*t[2])]:m===2?[s(o[0],1-(1-o[0])*(1-t[0])),s(o[1],1-(1-o[1])*(1-t[1])),s(o[2],1-(1-o[2])*(1-t[2]))]:o.map((f,k)=>{let D=t[k],I=f<=.5?2*f*D:1-2*(1-f)*(1-D),he=1-2*(1-f)*(1-D);return Math.min(1,Math.max(0,f+(I-f)*h))})},n=o=>Array.isArray(o)?o.map(t=>+t.toFixed(4)):o,_=[],p=M.rgb.slice(),a=0;_.push({step:"base(colour)",value:n(p),alpha:M.alpha,mode:M.mode??0,acc:0}),globalThis.__SCSEED136!=="zero"&&(a=a+(1-a)*M.alpha);for(let o=C+1;o<g.length;o++){let t=g[o];if(t.kind===1){let T=t.alpha,f=T/Math.min(1,Math.max(1e-5,T+a));_.push({step:"kind1(texture "+(t.image||"?")+")",value:"texture",alpha:T,calpha:+f.toFixed(4),mode:t.mode,acc:+a.toFixed(4)}),a=a+(1-a)*T;continue}let h=t.alpha,m=h/Math.min(1,Math.max(1e-5,h+a)),s=t.kind===0?t.rgb||[0,0,0]:t.kind===2?"matcap-texture":t.kind===4?"depth-ramp":"noise";t.kind===0&&(p=e(p,s,m,t.mode)),_.push({step:"kind"+t.kind+(t.kind===2?"("+(t.image||"?")+")":""),value:Array.isArray(s)?n(s):s,after:Array.isArray(s)?n(p):"(texture sample unknown here)",alpha:h,calpha:+m.toFixed(4),mode:t.mode,acc:+a.toFixed(4)}),a=a+(1-a)*h}i.userData.__chainTrace136={stored:(r.all??[]).map(o=>({i:o.i,type:o.type,alpha:o.alpha,mode:o.mode,visible:o.visible,rgb:o.rgb?n(o.rgb):null,image:o.image??null})),walk:g.map(o=>"kind"+o.kind+"/a"+o.alpha+"/m"+o.mode),baseIdx:C,steps:_,light:r.light??null}}i.userData.__stackWalk136=O,i.userData.stackColor136={layers:g.length,matcaps:c.length,lightAlpha:$,lightMode:N,probe:[S,q?"lit":"",globalThis.__SCUVC136?"uvc":"",String(globalThis.__SCMC136??""),String(globalThis.__SCSEED136??"")].join("/")},typeof window<"u"&&(window.__stackList136=window.__stackList136||[]).push({mesh:i.name||i.uuid,matType:i.type,layers:r.layers.map(e=>({kind:e.kind,alpha:e.alpha,mode:e.mode,image:e.image??null,rotation:e.rotation??null,rgb:e.rgb??null})),record:r.all??null,lightAlphaUsed:$,calphas:g.map((e,n)=>(n<=C,null)),light:{alpha:$,mode:N}}),b.forEach((e,n)=>ee(e,_=>{let p=c[n];p&&U?.uniforms?.[p]&&(U.uniforms[p].value=_),i.needsUpdate=!0})),globalThis.__STACKDIAG136===!0&&(i.userData.__samplerDims=()=>c.map(e=>{let n=U?.uniforms?.[e]?.value;return n?n.image?n.image.width+"x"+n.image.height:"no-image":"no-shader"}));let ae=M.rgb||[i.color.r,i.color.g,i.color.b];return i.userData.stackSig136=ae.map(e=>Number.isFinite(e)?e.toFixed(4):"x").join(",")+"#"+g.map(e=>[e.kind,e.alpha,e.mode,e.rgb?e.rgb.map(n=>n.toFixed(4)).join(","):"-",e.image||"-"].join(":")).join("|")+"#"+$+":"+N+(r.unlit===!0?":u":"")+(A?":b":""),ne(i),i.needsUpdate=!0,{ok:!0}}export{fe as applyStackColor136,ge as lightFoldGuard136,be as lightFoldSkips136,ue as stackLightLine136};
