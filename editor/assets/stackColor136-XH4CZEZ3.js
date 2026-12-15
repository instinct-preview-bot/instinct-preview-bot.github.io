import{a as j,b as E,c as V,d as O,e as H,f as J,h as Z}from"./chunk-FHBL6EXM.js";import{a as ee}from"./chunk-BS7RWCPA.js";import{a as Q,b as U,c as Y}from"./chunk-VS6ADEUX.js";import"./chunk-E66R5KV2.js";import"./chunk-T72IW7ZN.js";import"./chunk-C77CTDP2.js";var c=v=>Number.isFinite(v)?v.toFixed(6):"0.0",ne=v=>`vec3( ${c(v[0])}, ${c(v[1])}, ${c(v[2])} )`,le=`vec3 scBlend136( vec3 a, vec3 b, float al, int mo ) {
  if ( mo == 0 ) return mix( a, b, al );
  if ( mo == 1 ) return mix( a, a * b, al );
  if ( mo == 2 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  if ( mo == 3 ) {
    vec3 t = mix( vec3(1.0) - 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, step( a, vec3( 0.5 ) ) );
    return clamp( mix( a, t, al ), 0.0, 1.0 );
  }
  return vec3( 1.0 );
}
`;function ce(v,l,d){if(Q(v),H(l),!l||!d||!Array.isArray(d.layers)||l.userData.stackColor136)return{ok:!0};let p=[...d.layers].reverse(),W=typeof globalThis.__SCMC136=="string"?globalThis.__SCMC136.split(",").map(e=>e.trim()===""?NaN:Number(e)):[],P=Number.isFinite(globalThis.__SCSOLO136)?globalThis.__SCSOLO136:-1,C=p.findIndex(e=>e.kind===0),R=C<0&&p.length>0&&p[0]&&p[0].kind===1&&!!l.map,T=C>=0?p[C]:{kind:0,rgb:[l.color.r,l.color.g,l.color.b],alpha:1,mode:0,synthetic:!0},s=[],k=[],r=[],f=0,q=[];r.push(R?"vec3 comp136 = diffuseColor.rgb;":`vec3 comp136 = ${ne(T.rgb)};`);let ie=null;globalThis.__SCSEED136!=="zero"&&(f=f+(1-f)*T.alpha),r.push(`float acc136 = ${c(f)};`);let M=!1,z=!1,L=!1,S=-1,A=Number.isFinite(globalThis.__MCPIDX136)?globalThis.__MCPIDX136:0,w=null,I=null,G=null;for(let e=R?1:C+1;e<p.length;e++){let o=p[e];if(o.kind===3){L=!0,r.push(Z(o,"n"+e));continue}let g=o.kind===2&&Number.isFinite(W[s.length])?Math.min(1,Math.max(0,W[s.length])):o.alpha,u=g/Math.min(1,Math.max(1e-5,g+f)),i=u,n=Math.round(o.mode),t=null;if(o.kind===2){S++,globalThis.__MCAPA136===!0&&(i=Math.min(1,Math.max(0,o.alpha)),t="rawAlpha"),Number.isFinite(globalThis.__MCAPW136)&&(i=Math.min(1,Math.max(0,globalThis.__MCAPW136)),t="weight"),Number.isFinite(globalThis.__MCAPMODE136)&&(n=Math.round(globalThis.__MCAPMODE136),t=(t?t+"+":"")+"mode");let a=globalThis.__MCAPMODEI136?.[S];Number.isFinite(a)&&(n=Math.round(a),t=(t?t+"+":"")+"mode#"+S)}let m=f+(1-f)*g,_;if(o.kind===0)_=ne(o.rgb);else if(o.kind===1){let b=`uSC136_${s.length}`;s.push(b);let h=U(o.image,o.wrapping,void 0,void 0,"none",1001);k.push(h),z=!0,_=`texture2D( ${b}, uvTex136 ).rgb`}else if(o.kind===2){let b=`uSC136_${s.length}`;s.push(b);let h=U(o.image,o.wrapping,void 0,void 0,"none",1001);k.push(h);let x=(Number.isFinite(o.rotation)?o.rotation:0)*Math.PI/180,F=Math.cos(x),N=Math.sin(x);M=!0,_=`texture2D( ${b}, mat2( ${c(F)}, ${c(N)}, ${c(-N)}, ${c(F)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb`}else continue;q.push({kind:o.kind,alpha:o.alpha,la:g,calpha:+i.toFixed(6),calphaLaw:+u.toFixed(6),accIn:+f.toFixed(6),accOut:+m.toFixed(6),mode:n,modeLaw:Math.round(o.mode),knob:t,weightExpr:c(i)}),(o.kind===1||o.kind===2)&&(r.push(`vec3 scSmp136_${s.length-1} = ${_};`),_=`scSmp136_${s.length-1}`),o.kind===2&&S===A&&(w=`scSmp136_${s.length-1}`,G=o.image??null,globalThis.__MCPIN136===!0&&r.push("mcpProbe136 = "+w+";")),o.kind===2&&S===A&&globalThis.__MCPPRE136===!0&&(r.push("mcpProbe136 = comp136;"),I="mcpProbe136"),r.push(`comp136 = scBlend136( comp136, ${_}, ${c(i)}, ${n} );`),o.kind===2&&S===A&&globalThis.__MCPOUT136===!0&&(r.push("mcpProbe136 = comp136;"),I="mcpProbe136"),r.push(`acc136 = ${c(m)};`),f=m}if(typeof globalThis.__SEED136=="number"&&(r.length=Math.min(r.length,2+globalThis.__SEED136*2)),P===97)r.length=0,r.push("vec3 comp136 = normal * 0.5 + 0.5;"),M=!1;else if(P===99)r.length=0,r.push("vec3 comp136 = vec3( uvBase136, 0.0 );"),M=!0;else if(P>=0){let o=p.filter(g=>g.kind===2)[P];if(o){let u=`uSC136_${s.length}`,i=U(o.image,o.wrapping,void 0,void 0,"none",1001);s.push(u),k.push(i);let n=(Number.isFinite(o.rotation)?o.rotation:0)*Math.PI/180,t=Math.cos(n),m=Math.sin(n);r.length=0,r.push(`vec3 comp136 = texture2D( ${u}, mat2( ${c(t)}, ${c(m)}, ${c(-m)}, ${c(t)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb;`),M=!0}}let B=globalThis.__SCLIT136===!0;B||r.push("diffuseColor.rgb = comp136;");let X=()=>`vec3 vd136 = normalize( vViewPosition );
  vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
  vec3 ya136 = cross( vd136, xa136 );
  vec2 uvBase136 = ${globalThis.__SCUVC136?"vec2( 0.5 )":"vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5"};
`,oe=M?X():"",K=globalThis.__LIGHTA136,D=Number.isFinite(K)?K:Number.isFinite(d.light?.alpha)?d.light.alpha:1,$=Number.isFinite(d.light?.mode)?Math.round(d.light.mode):0,te=l.onBeforeCompile,y=null;l.onBeforeCompile=(e,o)=>{te?.call(l,e,o),y=e,s.forEach((n,t)=>{e.uniforms[n]={value:k[t].texture}}),e.fragmentShader=(globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`vec3 mcpProbe136 = vec3( 0.0 );
`:"")+"uniform sampler2D "+s.join("; uniform sampler2D ")+`;
`+le+(L?J:"")+e.fragmentShader;let g=!1;if(z){let n=e.fragmentShader.includes("vMapUv")?"#define uvTex136 vMapUv":e.fragmentShader.includes("vUv")?"#define uvTex136 vUv":"#define uvTex136 ( uvBase136 )";g=!e.fragmentShader.includes("vMapUv")&&!e.fragmentShader.includes("vUv"),e.fragmentShader=n+`
`+e.fragmentShader}L&&(e.vertexShader=`varying vec3 vObj136;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vObj136 = transformed;`),e.fragmentShader=`varying vec3 vObj136;
`+e.fragmentShader),E(l,e,"#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {
`+(g&&!M?X():oe)+r.join(`
    `)+`
  }`,"sc1");let u=globalThis.__NZDBG136===!0,i=globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`
  gl_FragColor.rgb = mcpProbe136;
`:d.unlit===!0?`
  gl_FragColor.rgb = diffuseColor.rgb;
`:globalThis.__COMP136===!0?`
  gl_FragColor.rgb = comp136;
`:globalThis.__CAL136===!0?`
  gl_FragColor.rgb = vec3( ${Number.isFinite(globalThis.__CALV136)?globalThis.__CALV136.toFixed(6):"0.25"} );
`:u?`
  gl_FragColor.rgb = vObj136 * 0.01;
`:B?`
`:`
  gl_FragColor.rgb = scBlend136( diffuseColor.rgb, gl_FragColor.rgb, ${c(D)}, ${$} );
`;globalThis.__MCPIN136===!0&&O(l,"MCPIN136",30),globalThis.__MCPPRE136===!0&&O(l,"MCPPRE136",30),globalThis.__MCPOUT136===!0&&O(l,"MCPOUT136",30),l.userData.mcpProbe136={target:A,image:G,inputVar:w,outputVar:I,blend:"scBlend136(comp136, texel, calphaW, modeW)",mode:"record"},l.userData.__stackFrag136=V(l,e,"stackFrag",j("#include <opaque_fragment>")),l.userData.__ins136={hadOpaque:e.fragmentShader.includes("#include <opaque_fragment>"),hadOutput:e.fragmentShader.includes("#include <output_fragment>"),lightLineLen:i.length,lightAlpha:D,lightMode:$},e.fragmentShader.includes("#include <opaque_fragment>")?E(l,e,"#include <opaque_fragment>","#include <opaque_fragment>"+i+(globalThis.__GUARD136===!0?`
  gl_FragColor.rgb = ( gl_FragColor.rgb == diffuseColor.rgb ) ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
`:"")+(globalThis.__OUTL136===!0?`
  gl_FragColor.rgb = outgoingLight;
`:"")+(globalThis.__GUARDT136===!0?`
  gl_FragColor.rgb = ( outgoingLight == diffuseColor.rgb ) ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
`:"")+(globalThis.__TEXEL136===!0&&s.length?`
  gl_FragColor.rgb = texture2D( uSC136_0, vec2( 0.5 ) ).rgb;
`:"")+(globalThis.__DUAL136===!0&&s.length?`
  gl_FragColor.rgb = vec3( comp136.r, comp136.g, scSmp136_0.b );
`:"")+(globalThis.__SENT136===!0?`
  gl_FragColor.rgb = vec3( comp136.r, comp136.g, 1.0 );
`:"")+(globalThis.__SMP136!==void 0&&e.fragmentShader.includes("scSmp136_")?`
  gl_FragColor.rgb = scSmp136_${Number(globalThis.__SMP136)};
`:"")+(globalThis.__UVP136===!0&&e.fragmentShader.includes("uvBase136")?`
  gl_FragColor.rgb = vec3( uvBase136, 0.0 );
`:""),"sc2"):E(l,e,"#include <output_fragment>","#include <output_fragment>"+i,"sc3"),l.userData.__stackFragPost136=V(l,e,"stackFragPost",j("#include <dithering_fragment>"))};{let e=(n,t,m,_)=>{let a=(h,x)=>h+(x-h)*m;return _===0?[a(n[0],t[0]),a(n[1],t[1]),a(n[2],t[2])]:_===1?[a(n[0],n[0]*t[0]),a(n[1],n[1]*t[1]),a(n[2],n[2]*t[2])]:_===2?[a(n[0],1-(1-n[0])*(1-t[0])),a(n[1],1-(1-n[1])*(1-t[1])),a(n[2],1-(1-n[2])*(1-t[2]))]:n.map((h,x)=>{let F=t[x],N=h<=.5?2*h*F:1-2*(1-h)*(1-F),ae=1-2*(1-h)*(1-F);return Math.min(1,Math.max(0,h+(N-h)*m))})},o=n=>Array.isArray(n)?n.map(t=>+t.toFixed(4)):n,g=[],u=T.rgb.slice(),i=0;g.push({step:"base(colour)",value:o(u),alpha:T.alpha,mode:T.mode??0,acc:0}),globalThis.__SCSEED136!=="zero"&&(i=i+(1-i)*T.alpha);for(let n=C+1;n<p.length;n++){let t=p[n];if(t.kind===1){let b=t.alpha,h=b/Math.min(1,Math.max(1e-5,b+i));g.push({step:"kind1(texture "+(t.image||"?")+")",value:"texture",alpha:b,calpha:+h.toFixed(4),mode:t.mode,acc:+i.toFixed(4)}),i=i+(1-i)*b;continue}let m=t.alpha,_=m/Math.min(1,Math.max(1e-5,m+i)),a=t.kind===0?t.rgb||[0,0,0]:t.kind===2?"matcap-texture":"noise";t.kind===0&&(u=e(u,a,_,t.mode)),g.push({step:"kind"+t.kind+(t.kind===2?"("+(t.image||"?")+")":""),value:Array.isArray(a)?o(a):a,after:Array.isArray(a)?o(u):"(texture sample unknown here)",alpha:m,calpha:+_.toFixed(4),mode:t.mode,acc:+i.toFixed(4)}),i=i+(1-i)*m}l.userData.__chainTrace136={stored:(d.all??[]).map(n=>({i:n.i,type:n.type,alpha:n.alpha,mode:n.mode,visible:n.visible,rgb:n.rgb?o(n.rgb):null,image:n.image??null})),walk:p.map(n=>"kind"+n.kind+"/a"+n.alpha+"/m"+n.mode),baseIdx:C,steps:g,light:d.light??null}}return l.userData.__stackWalk136=q,l.userData.stackColor136={layers:p.length,matcaps:s.length,lightAlpha:D,lightMode:$,probe:[P,B?"lit":"",globalThis.__SCUVC136?"uvc":"",String(globalThis.__SCMC136??""),String(globalThis.__SCSEED136??"")].join("/")},typeof window<"u"&&(window.__stackList136=window.__stackList136||[]).push({mesh:l.name||l.uuid,matType:l.type,layers:d.layers.map(e=>({kind:e.kind,alpha:e.alpha,mode:e.mode,image:e.image??null,rotation:e.rotation??null,rgb:e.rgb??null})),record:d.all??null,lightAlphaUsed:D,calphas:p.map((e,o)=>(o<=C,null)),light:{alpha:D,mode:$}}),k.forEach((e,o)=>Y(e,g=>{let u=s[o];u&&y?.uniforms?.[u]&&(y.uniforms[u].value=g),l.needsUpdate=!0})),globalThis.__STACKDIAG136===!0&&(l.userData.__samplerDims=()=>s.map(e=>{let o=y?.uniforms?.[e]?.value;return o?o.image?o.image.width+"x"+o.image.height:"no-image":"no-shader"})),ee(l),l.needsUpdate=!0,{ok:!0}}export{ce as applyStackColor136};
