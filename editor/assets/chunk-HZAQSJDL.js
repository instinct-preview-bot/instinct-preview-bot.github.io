var v=(e,c=0)=>Number.isFinite(Number(e))?Number(e):c,n=(e,c,o)=>{let i=Array.isArray(e)?e:e&&typeof e.r=="number"?[e.r,e.g,e.b]:null,r=[];for(let x=0;x<c;x++)r.push(v(i?.[x],o[x]));return r},s=e=>`vec3( ${e.map(c=>c.toFixed(6)).join(", ")} )`,P=`
vec3 scRandom3_136( vec3 c ) {
  float j = 4096.0 * sin( dot( c, vec3( 17.0, 59.4, 15.0 ) ) );
  vec3 r;
  r.z = fract( 512.0 * j ); j *= 0.125;
  r.x = fract( 512.0 * j ); j *= 0.125;
  r.y = fract( 512.0 * j );
  return r - 0.5;
}
float scSimplexFast_136( vec3 p ) {
  vec3 s = floor( p + dot( p, vec3( 0.3333333 ) ) );
  vec3 x = p - s + dot( s, vec3( 0.1666667 ) );
  vec3 hs = s;
  vec3 e = step( vec3( 0.0 ), x - x.yzx );
  vec3 i1 = e * ( 1.0 - e.zxy );
  vec3 i2 = 1.0 - e.zxy * ( 1.0 - e );
  vec3 x1 = x - i1 + 0.1666667;
  vec3 x2 = x - i2 + 2.0 * 0.1666667;
  vec3 x3 = x - 1.0 + 3.0 * 0.1666667;
  vec4 w; vec4 d;
  w.x = dot( x, x ); w.y = dot( x1, x1 ); w.z = dot( x2, x2 ); w.w = dot( x3, x3 );
  w = max( 0.6 - w, 0.0 );
  d.x = dot( scRandom3_136( hs ), x );
  d.y = dot( scRandom3_136( hs + i1 ), x1 );
  d.z = dot( scRandom3_136( hs + i2 ), x2 );
  d.w = dot( scRandom3_136( hs + 1.0 ), x3 );
  w *= w; w *= w; d *= w;
  return dot( d, vec4( 52.0 ) );
}
vec4 scPermute_136( vec4 x ) { return mod( ( ( x * 34.0 ) + 1.0 ) * x, 289.0 ); }
vec4 scTaylor_136( vec4 r ) { return 1.79284291400159 - 0.85373472095314 * r; }
vec3 scFade_136( vec3 t ) { return t * t * t * ( t * ( t * 6.0 - 15.0 ) + 10.0 ); }
float scPerlin_136( vec3 P ) {
  vec3 Pi0 = floor( P ); vec3 Pi1 = Pi0 + vec3( 1.0 );
  Pi0 = mod( Pi0, 289.0 ); Pi1 = mod( Pi1, 289.0 );
  vec3 Pf0 = fract( P ); vec3 Pf1 = Pf0 - vec3( 1.0 );
  vec4 ix = vec4( Pi0.x, Pi1.x, Pi0.x, Pi1.x );
  vec4 iy = vec4( Pi0.yy, Pi1.yy );
  vec4 iz0 = Pi0.zzzz; vec4 iz1 = Pi1.zzzz;
  vec4 ixy = scPermute_136( scPermute_136( ix ) + iy );
  vec4 ixy0 = scPermute_136( ixy + iz0 );
  vec4 ixy1 = scPermute_136( ixy + iz1 );
  vec4 gx0 = ixy0 / 7.0;
  vec4 gy0 = fract( floor( gx0 ) / 7.0 ) - 0.5;
  gx0 = fract( gx0 );
  vec4 gz0 = vec4( 0.5 ) - abs( gx0 ) - abs( gy0 );
  vec4 sz0 = step( gz0, vec4( 0.0 ) );
  gx0 -= sz0 * ( step( 0.0, gx0 ) - 0.5 );
  gy0 -= sz0 * ( step( 0.0, gy0 ) - 0.5 );
  vec4 gx1 = ixy1 / 7.0;
  vec4 gy1 = fract( floor( gx1 ) / 7.0 ) - 0.5;
  gx1 = fract( gx1 );
  vec4 gz1 = vec4( 0.5 ) - abs( gx1 ) - abs( gy1 );
  vec4 sz1 = step( gz1, vec4( 0.0 ) );
  gx1 -= sz1 * ( step( 0.0, gx1 ) - 0.5 );
  gy1 -= sz1 * ( step( 0.0, gy1 ) - 0.5 );
  vec3 g000 = vec3( gx0.x, gy0.x, gz0.x ); vec3 g100 = vec3( gx0.y, gy0.y, gz0.y );
  vec3 g010 = vec3( gx0.z, gy0.z, gz0.z ); vec3 g110 = vec3( gx0.w, gy0.w, gz0.w );
  vec3 g001 = vec3( gx1.x, gy1.x, gz1.x ); vec3 g101 = vec3( gx1.y, gy1.y, gz1.y );
  vec3 g011 = vec3( gx1.z, gy1.z, gz1.z ); vec3 g111 = vec3( gx1.w, gy1.w, gz1.w );
  vec4 norm0 = scTaylor_136( vec4( dot( g000, g000 ), dot( g010, g010 ), dot( g100, g100 ), dot( g110, g110 ) ) );
  g000 *= norm0.x; g010 *= norm0.y; g100 *= norm0.z; g110 *= norm0.w;
  vec4 norm1 = scTaylor_136( vec4( dot( g001, g001 ), dot( g011, g011 ), dot( g101, g101 ), dot( g111, g111 ) ) );
  g001 *= norm1.x; g011 *= norm1.y; g101 *= norm1.z; g111 *= norm1.w;
  float n000 = dot( g000, Pf0 );
  float n100 = dot( g100, vec3( Pf1.x, Pf0.yz ) );
  float n010 = dot( g010, vec3( Pf0.x, Pf1.y, Pf0.z ) );
  float n110 = dot( g110, vec3( Pf1.xy, Pf0.z ) );
  float n001 = dot( g001, vec3( Pf0.xy, Pf1.z ) );
  float n101 = dot( g101, vec3( Pf1.x, Pf0.y, Pf1.z ) );
  float n011 = dot( g011, vec3( Pf0.x, Pf1.yz ) );
  float n111 = dot( g111, Pf1 );
  vec3 fade_xyz = scFade_136( Pf0 );
  vec4 n_z = mix( vec4( n000, n100, n010, n110 ), vec4( n001, n101, n011, n111 ), fade_xyz.z );
  vec2 n_yz = mix( n_z.xy, n_z.zw, fade_xyz.y );
  float n_xyz = mix( n_yz.x, n_yz.y, fade_xyz.x );
  return 2.2 * n_xyz;
}
`,p=`
vec3 scBlend136( vec3 a, vec3 b, float al, int mo ) {
  if ( mo == 0 ) return mix( a, b, al );
  if ( mo == 1 ) return mix( a, a * b, al );
  if ( mo == 2 ) return mix( a, vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b), al );
  if ( mo == 3 ) {
    vec3 t = mix( vec3(1.0) - 2.0 * (vec3(1.0) - a) * (vec3(1.0) - b), 2.0 * a * b, step( a, vec3( 0.5 ) ) );
    return clamp( mix( a, t, al ), 0.0, 1.0 );
  }
  return vec3( 1.0 );
}
`;function _(e,c){let o=Math.round(v(e.noiseType))===4?"scPerlin_136":"scSimplexFast_136",i=Math.max(Math.abs(v(e.scale,.1)),.001),r=n(e.size,3,[1,1,1]),x=v(e.move),a=n(e.fA,2,[0,0]),f=n(e.fB,2,[0,0]),y=n(e.distortion,2,[1,1]),d=n(e.colorA,3,[0,0,0]),z=n(e.colorB,3,[1,1,1]),g=n(e.colorC,3,[1,1,1]),m=globalThis.__NZCD136==="c"?n(e.colorC,3,[1,1,1]):n(e.colorD,3,[1,1,1]),$=v(e.alpha,1),l=Math.round(v(e.mode));return`{
  vec3 nst${c} = vObj136 / ${s(r)};
  nst${c} /= ${i.toFixed(6)};
  vec3 nq${c} = vec3( ${o}( nst${c} ), ${o}( nst${c} + vec3( 1.0 ) ), ${o}( nst${c} + vec3( 1.0 ) ) );
  vec3 nr${c} = vec3(
    ${o}( nst${c} + vec3( ${y.map(t=>t.toFixed(6)).join(", ")}, 1.0 ) * nq${c} + vec3( ${a.map(t=>t.toFixed(6)).join(", ")}, 1.0 ) + ${x.toFixed(6)} ),
    ${o}( nst${c} + vec3( ${y.map(t=>t.toFixed(6)).join(", ")}, 1.0 ) * nq${c} + vec3( ${f.map(t=>t.toFixed(6)).join(", ")}, 1.0 ) + ${x.toFixed(6)} ),
    ${o}( nst${c} * nq${c} ) );
  float nf${c} = ${o}( nst${c} + nr${c} );
  vec3 nc${c} = mix( ${s(d)}, ${s(z)}, clamp( ( nf${c} * nf${c} ) * 4.0, 0.0, 1.0 ) );
  nc${c} = mix( nc${c}, ${s(g)}, clamp( length( nq${c} ), 0.0, 1.0 ) );
  nc${c} = mix( nc${c}, ${s(m)}, clamp( length( nr${c}.x ), 0.0, 1.0 ) );
  float la${c} = ${$.toFixed(6)};
  float ca${c} = la${c} / clamp( la${c} + acc136, 0.00001, 1.0 );
  comp136 = scBlend136( comp136, clamp( nc${c}, 0.0, 1.0 ), ca${c}, ${l} );
  acc136 = acc136 + ( 1.0 - acc136 ) * la${c};
}`}export{P as a,p as b,_ as c};
