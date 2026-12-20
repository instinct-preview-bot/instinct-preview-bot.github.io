import{a as v}from"./chunk-6GSXCE72.js";import{Cc as u,Ec as n,Kc as c}from"./chunk-L4XWPD22.js";import"./chunk-C77CTDP2.js";var m=`varying vec2 vPatUv136;
varying vec3 vPatPos136;
varying vec3 vPatNrm136;
uniform float uPatN136;
uniform float uPatProj136[2];
uniform vec2 uPatOff136[2];
uniform float uPatA136[2];
uniform float uPatM136[2];
uniform vec3 uPatCA136[2];
uniform vec3 uPatCB136[2];
uniform float uPatAA136[2];
uniform float uPatAB136[2];
uniform vec2 uPatF136[2];
uniform float uPatS136[2];
uniform float uPatV136[2];
uniform float uPatSM136[2];
uniform float uPatZ136[2];
uniform float uPatR136[2];
uniform float uPatSty136[2];
uniform vec4 uPatWin136[2];
vec2 patRot136( vec2 uv, float a ) {
  return vec2( cos( a ) * ( uv.x - 0.5 ) + sin( a ) * ( uv.y - 0.5 ) + 0.5,
               cos( a ) * ( uv.y - 0.5 ) - sin( a ) * ( uv.x - 0.5 ) + 0.5 );
}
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
    // coverage: the band is never narrower than one pixel of screen-space derivative of the
    // coordinate, so a sub-pixel line is integrated over the pixel footprint instead of point-sampled.
    float a6 = abs( local.y );
    float aa6 = max( sm, fwidth( a6 ) );
    return smoothstep( w - aa6, w + aa6, a6 );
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
vec4 patMix136( vec3 base ) {
  float acc = 0.0;
  for ( int i = 0; i < 2; i++ ) {
    if ( float( i ) < uPatN136 - 0.5 ) {
      float sty = uPatSty136[i];
      float s;
      float win;
      if ( uPatProj136[i] > 3.5 ) {
        // projection 4: triplanar in object space
        float a = radians( uPatR136[i] );
        vec3 P = vPatPos136;
        vec3 N = normalize( vPatNrm136 );
        vec2 uXY = patRot136( fract( P.xy * 0.0125 ) + uPatOff136[i], a );
        vec2 uZY = patRot136( fract( P.zy * 0.0125 ) + uPatOff136[i], a );
        vec2 uXZ = patRot136( fract( P.xz * 0.0125 ) + uPatOff136[i], a );
        vec3 w = pow( abs( N ), vec3( 128.0 ) );
        w /= max( w.x + w.y + w.z, 1e-5 );
        float sXY = patS136( uXY, sty, uPatF136[i], uPatS136[i], uPatV136[i], uPatSM136[i], uPatZ136[i] );
        float sZY = patS136( uZY, sty, uPatF136[i], uPatS136[i], uPatV136[i], uPatSM136[i], uPatZ136[i] );
        float sXZ = patS136( uXZ, sty, uPatF136[i], uPatS136[i], uPatV136[i], uPatSM136[i], uPatZ136[i] );
        s = sXY * w.z + sZY * w.x + sXZ * w.y;
        vec2 uvm = uXY * w.z + uZY * w.x + uXZ * w.y;
        win = step( uPatWin136[i].x, uvm.y ) * step( uvm.y, uPatWin136[i].y )
            * step( uPatWin136[i].z, abs( uvm.x ) ) * step( abs( uvm.x ), uPatWin136[i].w );
      } else {
        vec2 uv0 = fract( vPatUv136 + uPatOff136[i] );
        vec2 uv = patRot136( uv0, radians( uPatR136[i] ) );
        s = patS136( uv, sty, uPatF136[i], uPatS136[i], uPatV136[i], uPatSM136[i], uPatZ136[i] );
        win = step( uPatWin136[i].x, uv0.y ) * step( uv0.y, uPatWin136[i].y )
            * step( uPatWin136[i].z, abs( uv0.x ) ) * step( abs( uv0.x ), uPatWin136[i].w );
      }
      // 836pat4: the layer's coverage is the mix of the TWO COLOURS' own alphas, not the layer alpha alone. With colourA
      // at alpha 1 and colourB at alpha 0 the pattern is opaque where the style says inside and clear where it says
      // outside; drawing it at a flat layer alpha paints a solid block and hides the whole pattern.
      float sm2 = clamp( s, 0.0, 1.0 );
      vec3 c = mix( uPatCA136[i], uPatCB136[i], sm2 );
      float ca2 = mix( uPatAA136[i], uPatAB136[i], sm2 );
      base = lceP136( base, c, uPatA136[i] * win * ca2, uPatM136[i] );
      // 836pat4: the layer's coverage accumulates the way the runtime's own accumulator does - acc += (1 - acc) * S with
      // S = layerAlpha * clamp(colourAlpha) * window - and the result is the surface's own alpha, not a blend weight.
      float S = uPatA136[i] * win * ca2;
      acc = acc + ( 1.0 - acc ) * S;
    }
  }
  return vec4( base, acc );
}
`;function g(P,i,f){if(!i||i.userData.pattern136)return{ok:!0};let t=Array.isArray(f?.layers)?f.layers.slice(0,2):[];if(!t.length)return{ok:!1,reason:"no layers"};let s=a=>new n(a[0],a[1],a[2]),o=(a,r)=>{let l=a.slice();for(;l.length<2;)l.push(r());return l},e={n:{value:t.length},off:{value:o(t.map(a=>new u(a.offset?.[0]??0,a.offset?.[1]??0)),()=>new u(0,0))},a:{value:o(t.map(a=>a.calpha),()=>0)},m:{value:o(t.map(a=>a.mode),()=>0)},ca:{value:o(t.map(a=>s(a.colourA)),()=>new n(0,0,0))},cb:{value:o(t.map(a=>s(a.colourB)),()=>new n(0,0,0))},aa:{value:o(t.map(a=>Number.isFinite(a.alphaA)?a.alphaA:1),()=>1)},ab:{value:o(t.map(a=>Number.isFinite(a.alphaB)?a.alphaB:1),()=>1)},f:{value:o(t.map(a=>new u(a.frequency[0],a.frequency[1])),()=>new u(1,1))},s:{value:o(t.map(a=>a.size),()=>1)},v:{value:o(t.map(a=>a.variation),()=>0)},sm:{value:o(t.map(a=>Math.pow(a.smoothness,5)),()=>0)},z:{value:o(t.map(a=>a.zigzag),()=>0)},r:{value:o(t.map(a=>a.rotation),()=>0)},sty:{value:o(t.map(a=>a.style),()=>0)},proj:{value:o(t.map(a=>Number(a.projection??0)),()=>0)},win:{value:o(t.map(a=>new c(a.vertical[0],a.vertical[1],a.horizontal[0],a.horizontal[1])),()=>new c(0,1,0,1))}},p=i.onBeforeCompile;return i.onBeforeCompile=(a,r)=>{p?.call(i,a,r),a.uniforms.uPatN136=e.n,a.uniforms.uPatOff136=e.off,a.uniforms.uPatA136=e.a,a.uniforms.uPatM136=e.m,a.uniforms.uPatCA136=e.ca,a.uniforms.uPatCB136=e.cb,a.uniforms.uPatAA136=e.aa,a.uniforms.uPatAB136=e.ab,a.uniforms.uPatF136=e.f,a.uniforms.uPatS136=e.s,a.uniforms.uPatV136=e.v,a.uniforms.uPatSM136=e.sm,a.uniforms.uPatZ136=e.z,a.uniforms.uPatR136=e.r,a.uniforms.uPatSty136=e.sty,a.uniforms.uPatProj136=e.proj,a.uniforms.uPatWin136=e.win,a.vertexShader=`varying vec2 vPatUv136;
varying vec3 vPatPos136;
varying vec3 vPatNrm136;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vPatUv136 = uv;
	vPatPos136 = position;
	vPatNrm136 = normal;`),a.fragmentShader=m+a.fragmentShader,a.fragmentShader.includes("#include <color_fragment>")&&(a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
	vec4 pat4 = patMix136( diffuseColor.rgb );
	diffuseColor.rgb = pat4.rgb;
	diffuseColor.a = pat4.a;`)),typeof window<"u"&&(window.__patList136=window.__patList136||[]).push({mat:i.name||i.uuid,n:e.n.value,layers:t})},i.userData.pattern136={n:t.length,styles:t.map(a=>a.style),proj:t.map(a=>Number(a.projection??0)),calpha:t.map(a=>a.calpha)},t.some(a=>(Number.isFinite(a.alphaA)?a.alphaA:1)!==(Number.isFinite(a.alphaB)?a.alphaB:1))&&!i.transparent&&(i.transparent=!0,i.needsUpdate=!0),v(i),i.needsUpdate=!0,{ok:!0}}export{g as applyPattern136};
