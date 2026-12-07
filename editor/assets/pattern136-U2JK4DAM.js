import{a as m}from"./chunk-ZOUHPTMU.js";import{L as i,N as n,T as l}from"./chunk-FTOVU5DX.js";import"./chunk-WOT6VMZA.js";var p=`varying vec2 vPatUv136;
uniform float uPatN136;
uniform vec2 uPatOff136[2];
uniform float uPatA136[2];
uniform float uPatM136[2];
uniform vec3 uPatCA136[2];
uniform vec3 uPatCB136[2];
uniform vec2 uPatF136[2];
uniform float uPatS136[2];
uniform float uPatV136[2];
uniform float uPatSM136[2];
uniform float uPatZ136[2];
uniform float uPatR136[2];
uniform float uPatSty136[2];
uniform vec4 uPatWin136[2];
float h12p136( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
vec2 tileP136( vec2 uv, vec2 f, float variation, float zig ) {
  vec2 t = uv * f;
  vec2 cell = floor( t );
  t.x += mod( cell.y, 2.0 ) * zig;
  vec2 local = fract( t ) * 2.0 - 1.0;
  vec2 cell2 = floor( t );
  float sc = mix( 1.0, h12p136( cell2 ) * 5.0 + 1.0, variation );
  return local * sc;
}
float patS136( vec2 uv, float sty, vec2 f, float size, float variation, float sm, float zig ) {
  if ( sty > 2.5 && sty < 3.5 ) {
    vec2 local = tileP136( uv, f, variation, zig );
    vec2 b = vec2( size, size * 0.25 );
    vec2 p = abs( local );
    if ( p.y > p.x ) { float t = p.x; p.x = p.y; p.y = t; }
    vec2 q = p - b;
    float k = max( q.y, q.x );
    vec2 w = k > 0.0 ? q : vec2( b.y - p.x, -k );
    return smoothstep( -sm, sm, sign( k ) * length( max( w, vec2( 0.0 ) ) ) + sm );
  }
  if ( sty > 5.5 && sty < 6.5 ) {
    vec2 local = tileP136( uv, f, 0.0, zig );
    float row = floor( uv.y * f.y );
    float rnd = h12p136( vec2( row, row ) );
    float w = mix( size, size * rnd, variation );
    return smoothstep( w - sm, w + sm, abs( local.y ) );
  }
  vec2 local = tileP136( uv, f, variation, zig );
  return smoothstep( -sm, sm, length( local ) - size );
}
vec3 lceP136( vec3 a, vec3 b, float al, float mo ) {
  if ( mo < 0.5 ) return mix( a, b, al );
  if ( mo < 1.5 ) return mix( a, a * b, al );
  if ( mo < 2.5 ) return mix( a, vec3( 1.0 ) - ( vec3( 1.0 ) - a ) * ( vec3( 1.0 ) - b ), al );
  vec3 e = step( a, vec3( 0.5 ) );
  vec3 n = mix( 2.0 * ( vec3( 1.0 ) - a ) * ( vec3( 1.0 ) - b ), 2.0 * a * b, e );
  return clamp( mix( a, n, al ), 0.0, 1.0 );
}
vec3 patMix136( vec3 base ) {
  for ( int i = 0; i < 2; i++ ) {
    if ( float( i ) < uPatN136 - 0.5 ) {
      vec2 uv0 = fract( vPatUv136 + uPatOff136[i] );
      float a = radians( uPatR136[i] );
      vec2 uv = vec2( cos( a ) * ( uv0.x - 0.5 ) + sin( a ) * ( uv0.y - 0.5 ) + 0.5,
                      cos( a ) * ( uv0.y - 0.5 ) - sin( a ) * ( uv0.x - 0.5 ) + 0.5 );
      float s = patS136( uv, uPatSty136[i], uPatF136[i], uPatS136[i], uPatV136[i], uPatSM136[i], uPatZ136[i] );
      vec3 c = mix( uPatCA136[i], uPatCB136[i], clamp( s, 0.0, 1.0 ) );
      float win = step( uPatWin136[i].x, uv0.y ) * step( uv0.y, uPatWin136[i].y )
                * step( uPatWin136[i].z, abs( uv0.x ) ) * step( abs( uv0.x ), uPatWin136[i].w );
      base = lceP136( base, c, uPatA136[i] * win, uPatM136[i] );
    }
  }
  return base;
}
`;function w(P,u,c){if(!u||u.userData.pattern136)return{ok:!0};let a=Array.isArray(c?.layers)?c.layers.slice(0,2):[];if(!a.length)return{ok:!1,reason:"no layers"};let v=t=>new n(t[0],t[1],t[2]),o=(t,r)=>{let f=t.slice();for(;f.length<2;)f.push(r());return f},e={n:{value:a.length},off:{value:o(a.map(t=>new i(t.offset?.[0]??0,t.offset?.[1]??0)),()=>new i(0,0))},a:{value:o(a.map(t=>t.calpha),()=>0)},m:{value:o(a.map(t=>t.mode),()=>0)},ca:{value:o(a.map(t=>v(t.colourA)),()=>new n(0,0,0))},cb:{value:o(a.map(t=>v(t.colourB)),()=>new n(0,0,0))},f:{value:o(a.map(t=>new i(t.frequency[0],t.frequency[1])),()=>new i(1,1))},s:{value:o(a.map(t=>t.size),()=>1)},v:{value:o(a.map(t=>t.variation),()=>0)},sm:{value:o(a.map(t=>Math.pow(t.smoothness,5)),()=>0)},z:{value:o(a.map(t=>t.zigzag),()=>0)},r:{value:o(a.map(t=>t.rotation),()=>0)},sty:{value:o(a.map(t=>t.style),()=>0)},win:{value:o(a.map(t=>new l(t.vertical[0],t.vertical[1],t.horizontal[0],t.horizontal[1])),()=>new l(0,1,0,1))}},s=u.onBeforeCompile;return u.onBeforeCompile=(t,r)=>{s?.call(u,t,r),t.uniforms.uPatN136=e.n,t.uniforms.uPatOff136=e.off,t.uniforms.uPatA136=e.a,t.uniforms.uPatM136=e.m,t.uniforms.uPatCA136=e.ca,t.uniforms.uPatCB136=e.cb,t.uniforms.uPatF136=e.f,t.uniforms.uPatS136=e.s,t.uniforms.uPatV136=e.v,t.uniforms.uPatSM136=e.sm,t.uniforms.uPatZ136=e.z,t.uniforms.uPatR136=e.r,t.uniforms.uPatSty136=e.sty,t.uniforms.uPatWin136=e.win,t.vertexShader=`varying vec2 vPatUv136;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vPatUv136 = uv;`),t.fragmentShader=p+t.fragmentShader,t.fragmentShader.includes("#include <color_fragment>")&&(t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
	diffuseColor.rgb = patMix136( diffuseColor.rgb );`)),typeof window<"u"&&(window.__patList136=window.__patList136||[]).push({mat:u.name||u.uuid,n:e.n.value,layers:a})},u.userData.pattern136={n:a.length,styles:a.map(t=>t.style),calpha:a.map(t=>t.calpha)},m(u),u.needsUpdate=!0,{ok:!0}}export{w as applyPattern136};
