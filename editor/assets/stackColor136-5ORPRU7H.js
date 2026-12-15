import{a as B,b as N,c as j,d as E,e as H,f as J,h as K}from"./chunk-FHBL6EXM.js";import{a as Z,b as O,c as Q}from"./chunk-VS6ADEUX.js";import{a as Y}from"./chunk-BS7RWCPA.js";import"./chunk-E66R5KV2.js";import"./chunk-T72IW7ZN.js";import"./chunk-C77CTDP2.js";var g=v=>Number.isFinite(v)?v.toFixed(6):"0.0",ee=v=>`vec3( ${g(v[0])}, ${g(v[1])}, ${g(v[2])} )`,te=`vec3 scBlend136( vec3 a, vec3 b, float al, int mo ) {
  if ( mo == 0 ) return mix( a, b, al );
  if ( mo == 1 ) return mix( a, a * b, al );
  if ( mo == 2 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  if ( mo == 3 ) {
    vec3 t = mix( vec3(1.0) - 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, step( a, vec3( 0.5 ) ) );
    return clamp( mix( a, t, al ), 0.0, 1.0 );
  }
  return vec3( 1.0 );
}
`;function ge(v,l,d){if(Z(v),H(l),!l||!d||!Array.isArray(d.layers)||l.userData.stackColor136)return{ok:!0};let p=[...d.layers].reverse(),V=typeof globalThis.__SCMC136=="string"?globalThis.__SCMC136.split(",").map(n=>n.trim()===""?NaN:Number(n)):[],P=Number.isFinite(globalThis.__SCSOLO136)?globalThis.__SCSOLO136:-1,C=p.findIndex(n=>n.kind===0),W=C<0&&p.length>0&&p[0]&&p[0].kind===1&&!!l.map,T=C>=0?p[C]:{kind:0,rgb:[l.color.r,l.color.g,l.color.b],alpha:1,mode:0,synthetic:!0},s=[],k=[],r=[],f=0,R=[];r.push(W?"vec3 comp136 = diffuseColor.rgb;":`vec3 comp136 = ${ee(T.rgb)};`);let le=null;globalThis.__SCSEED136!=="zero"&&(f=f+(1-f)*T.alpha),r.push(`float acc136 = ${g(f)};`);let M=!1,q=!1,U=!1,x=-1,y=Number.isFinite(globalThis.__MCPIDX136)?globalThis.__MCPIDX136:0,L=null,w=null,z=null;for(let n=W?1:C+1;n<p.length;n++){let o=p[n];if(o.kind===3){U=!0,r.push(K(o,"n"+n));continue}let c=o.kind===2&&Number.isFinite(V[s.length])?Math.min(1,Math.max(0,V[s.length])):o.alpha,_=c/Math.min(1,Math.max(1e-5,c+f)),i=_,e=Math.round(o.mode),t=null;if(o.kind===2){x++,globalThis.__MCAPA136===!0&&(i=Math.min(1,Math.max(0,o.alpha)),t="rawAlpha"),Number.isFinite(globalThis.__MCAPW136)&&(i=Math.min(1,Math.max(0,globalThis.__MCAPW136)),t="weight"),Number.isFinite(globalThis.__MCAPMODE136)&&(e=Math.round(globalThis.__MCAPMODE136),t=(t?t+"+":"")+"mode");let a=globalThis.__MCAPMODEI136?.[x];Number.isFinite(a)&&(e=Math.round(a),t=(t?t+"+":"")+"mode#"+x)}let h=f+(1-f)*c,m;if(o.kind===0)m=ee(o.rgb);else if(o.kind===1){let b=`uSC136_${s.length}`;s.push(b);let u=O(o.image,o.wrapping,void 0,void 0,"none",1001);k.push(u),q=!0,m=`texture2D( ${b}, uvTex136 ).rgb`}else if(o.kind===2){let b=`uSC136_${s.length}`;s.push(b);let u=O(o.image,o.wrapping,void 0,void 0,"none",1001);k.push(u);let S=(Number.isFinite(o.rotation)?o.rotation:0)*Math.PI/180,F=Math.cos(S),D=Math.sin(S);M=!0,m=`texture2D( ${b}, mat2( ${g(F)}, ${g(D)}, ${g(-D)}, ${g(F)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb`}else continue;R.push({kind:o.kind,alpha:o.alpha,la:c,calpha:+i.toFixed(6),calphaLaw:+_.toFixed(6),accIn:+f.toFixed(6),accOut:+h.toFixed(6),mode:e,modeLaw:Math.round(o.mode),knob:t,weightExpr:g(i)}),(o.kind===1||o.kind===2)&&(r.push(`vec3 scSmp136_${s.length-1} = ${m};`),m=`scSmp136_${s.length-1}`),o.kind===2&&x===y&&(L=`scSmp136_${s.length-1}`,z=o.image??null,globalThis.__MCPIN136===!0&&r.push("mcpProbe136 = "+L+";")),o.kind===2&&x===y&&globalThis.__MCPPRE136===!0&&(r.push("mcpProbe136 = comp136;"),w="mcpProbe136"),r.push(`comp136 = scBlend136( comp136, ${m}, ${g(i)}, ${e} );`),o.kind===2&&x===y&&globalThis.__MCPOUT136===!0&&(r.push("mcpProbe136 = comp136;"),w="mcpProbe136"),r.push(`acc136 = ${g(h)};`),f=h}if(typeof globalThis.__SEED136=="number"&&(r.length=Math.min(r.length,2+globalThis.__SEED136*2)),P===97)r.length=0,r.push("vec3 comp136 = normal * 0.5 + 0.5;"),M=!1;else if(P===99)r.length=0,r.push("vec3 comp136 = vec3( uvBase136, 0.0 );"),M=!0;else if(P>=0){let o=p.filter(c=>c.kind===2)[P];if(o){let _=`uSC136_${s.length}`,i=O(o.image,o.wrapping,void 0,void 0,"none",1001);s.push(_),k.push(i);let e=(Number.isFinite(o.rotation)?o.rotation:0)*Math.PI/180,t=Math.cos(e),h=Math.sin(e);r.length=0,r.push(`vec3 comp136 = texture2D( ${_}, mat2( ${g(t)}, ${g(h)}, ${g(-h)}, ${g(t)} ) * ( uvBase136 - 0.5 ) + 0.5 ).rgb;`),M=!0}}let I=globalThis.__SCLIT136===!0;I||r.push("diffuseColor.rgb = comp136;");let G=()=>`vec3 vd136 = normalize( vViewPosition );
  vec3 xa136 = normalize( vec3( vd136.z, 0.0, - vd136.x ) );
  vec3 ya136 = cross( vd136, xa136 );
  vec2 uvBase136 = ${globalThis.__SCUVC136?"vec2( 0.5 )":"vec2( dot( xa136, normal ), dot( ya136, normal ) ) * 0.495 + 0.5"};
`,ne=M?G():"",X=globalThis.__LIGHTA136,$=Number.isFinite(X)?X:Number.isFinite(d.light?.alpha)?d.light.alpha:1,A=Number.isFinite(d.light?.mode)?Math.round(d.light.mode):0,oe=l.onBeforeCompile;l.onBeforeCompile=(n,o)=>{oe?.call(l,n,o),s.forEach((e,t)=>{n.uniforms[e]={value:k[t].texture}}),n.fragmentShader=(globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`vec3 mcpProbe136 = vec3( 0.0 );
`:"")+"uniform sampler2D "+s.join("; uniform sampler2D ")+`;
`+te+(U?J:"")+n.fragmentShader;let c=!1;if(q){let e=n.fragmentShader.includes("vMapUv")?"#define uvTex136 vMapUv":n.fragmentShader.includes("vUv")?"#define uvTex136 vUv":"#define uvTex136 ( uvBase136 )";c=!n.fragmentShader.includes("vMapUv")&&!n.fragmentShader.includes("vUv"),n.fragmentShader=e+`
`+n.fragmentShader}U&&(n.vertexShader=`varying vec3 vObj136;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vObj136 = transformed;`),n.fragmentShader=`varying vec3 vObj136;
`+n.fragmentShader),N(l,n,"#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {
`+(c&&!M?G():ne)+r.join(`
    `)+`
  }`,"sc1");let _=globalThis.__NZDBG136===!0,i=globalThis.__MCPIN136===!0||globalThis.__MCPOUT136===!0||globalThis.__MCPPRE136===!0?`
  gl_FragColor.rgb = mcpProbe136;
`:d.unlit===!0?`
  gl_FragColor.rgb = diffuseColor.rgb;
`:globalThis.__COMP136===!0?`
  gl_FragColor.rgb = comp136;
`:globalThis.__CAL136===!0?`
  gl_FragColor.rgb = vec3( ${Number.isFinite(globalThis.__CALV136)?globalThis.__CALV136.toFixed(6):"0.25"} );
`:_?`
  gl_FragColor.rgb = vObj136 * 0.01;
`:I?`
`:`
  gl_FragColor.rgb = scBlend136( diffuseColor.rgb, gl_FragColor.rgb, ${g($)}, ${A} );
`;globalThis.__MCPIN136===!0&&E(l,"MCPIN136",30),globalThis.__MCPPRE136===!0&&E(l,"MCPPRE136",30),globalThis.__MCPOUT136===!0&&E(l,"MCPOUT136",30),l.userData.mcpProbe136={target:y,image:z,inputVar:L,outputVar:w,blend:"scBlend136(comp136, texel, calphaW, modeW)",mode:"record"},l.userData.__stackFrag136=j(l,n,"stackFrag",B("#include <opaque_fragment>")),l.userData.__ins136={hadOpaque:n.fragmentShader.includes("#include <opaque_fragment>"),hadOutput:n.fragmentShader.includes("#include <output_fragment>"),lightLineLen:i.length,lightAlpha:$,lightMode:A},n.fragmentShader.includes("#include <opaque_fragment>")?N(l,n,"#include <opaque_fragment>","#include <opaque_fragment>"+i+(globalThis.__GUARD136===!0?`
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
`:"")+(globalThis.__SMP136!==void 0&&n.fragmentShader.includes("scSmp136_")?`
  gl_FragColor.rgb = scSmp136_${Number(globalThis.__SMP136)};
`:"")+(globalThis.__UVP136===!0&&n.fragmentShader.includes("uvBase136")?`
  gl_FragColor.rgb = vec3( uvBase136, 0.0 );
`:""),"sc2"):N(l,n,"#include <output_fragment>","#include <output_fragment>"+i,"sc3"),l.userData.__stackFragPost136=j(l,n,"stackFragPost",B("#include <dithering_fragment>"))};{let n=(e,t,h,m)=>{let a=(u,S)=>u+(S-u)*h;return m===0?[a(e[0],t[0]),a(e[1],t[1]),a(e[2],t[2])]:m===1?[a(e[0],e[0]*t[0]),a(e[1],e[1]*t[1]),a(e[2],e[2]*t[2])]:m===2?[a(e[0],1-(1-e[0])*(1-t[0])),a(e[1],1-(1-e[1])*(1-t[1])),a(e[2],1-(1-e[2])*(1-t[2]))]:e.map((u,S)=>{let F=t[S],D=u<=.5?2*u*F:1-2*(1-u)*(1-F),ie=1-2*(1-u)*(1-F);return Math.min(1,Math.max(0,u+(D-u)*h))})},o=e=>Array.isArray(e)?e.map(t=>+t.toFixed(4)):e,c=[],_=T.rgb.slice(),i=0;c.push({step:"base(colour)",value:o(_),alpha:T.alpha,mode:T.mode??0,acc:0}),globalThis.__SCSEED136!=="zero"&&(i=i+(1-i)*T.alpha);for(let e=C+1;e<p.length;e++){let t=p[e];if(t.kind===1){let b=t.alpha,u=b/Math.min(1,Math.max(1e-5,b+i));c.push({step:"kind1(texture "+(t.image||"?")+")",value:"texture",alpha:b,calpha:+u.toFixed(4),mode:t.mode,acc:+i.toFixed(4)}),i=i+(1-i)*b;continue}let h=t.alpha,m=h/Math.min(1,Math.max(1e-5,h+i)),a=t.kind===0?t.rgb||[0,0,0]:t.kind===2?"matcap-texture":"noise";t.kind===0&&(_=n(_,a,m,t.mode)),c.push({step:"kind"+t.kind+(t.kind===2?"("+(t.image||"?")+")":""),value:Array.isArray(a)?o(a):a,after:Array.isArray(a)?o(_):"(texture sample unknown here)",alpha:h,calpha:+m.toFixed(4),mode:t.mode,acc:+i.toFixed(4)}),i=i+(1-i)*h}l.userData.__chainTrace136={stored:(d.all??[]).map(e=>({i:e.i,type:e.type,alpha:e.alpha,mode:e.mode,visible:e.visible,rgb:e.rgb?o(e.rgb):null,image:e.image??null})),walk:p.map(e=>"kind"+e.kind+"/a"+e.alpha+"/m"+e.mode),baseIdx:C,steps:c,light:d.light??null}}return l.userData.__stackWalk136=R,l.userData.stackColor136={layers:p.length,matcaps:s.length,lightAlpha:$,lightMode:A,probe:[P,I?"lit":"",globalThis.__SCUVC136?"uvc":"",String(globalThis.__SCMC136??""),String(globalThis.__SCSEED136??"")].join("/")},typeof window<"u"&&(window.__stackList136=window.__stackList136||[]).push({mesh:l.name||l.uuid,matType:l.type,layers:d.layers.map(n=>({kind:n.kind,alpha:n.alpha,mode:n.mode,image:n.image??null,rotation:n.rotation??null,rgb:n.rgb??null})),record:d.all??null,lightAlphaUsed:$,calphas:p.map((n,o)=>(o<=C,null)),light:{alpha:$,mode:A}}),k.forEach((n,o)=>Q(n,c=>{l.needsUpdate=!0})),Y(l),l.needsUpdate=!0,{ok:!0}}export{ge as applyStackColor136};
