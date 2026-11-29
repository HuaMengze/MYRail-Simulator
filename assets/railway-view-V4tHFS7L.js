import{c as ka,N as Bt,S as Ui,C as pe,F as sa,V as Ne,R as za,a as St,w as Bn,M as dn,W as Xi,b as un,d as ot,L as vn,H as Yn,U as tn,D as _t,B as Rt,e as xn,f as Kn,p as Wa,E as Xa,g as dt,P as En,A as qa,h as ei,i as Ot,j as kn,k as Di,l as Tn,m as An,n as ca,o as Ya,q as on,r as zn,s as Ka,t as Za,u as _n,O as $a,v as Qa,x as Ja,y as ja,z as eo,G as to,I as no,J as io,K as ro,Q as ao,T as oo,X as so,Y as co,Z as lo,_ as fo,$ as uo,a0 as po,a1 as ho,a2 as ti,a3 as cn,a4 as Ln,a5 as mo,a6 as Mn,a7 as _o,a8 as go,a9 as vo,aa as So,ab as la,ac as Eo,ad as Mo,ae as xo,af as To,ag as We,ah as Ao,ai as Ro,aj as bo,ak as Dt,al as Pt,am as fn,an as et,ao as fa,ap as Jt,aq as Nt,ar as Wn,as as da,at as ua,au as Zn,av as Co,aw as wo,ax as Po,ay as pa,az as $t,aA as Lo,aB as yo,aC as Uo,aD as ha,aE as Do,aF as ma,aG as _a,aH as ni,aI as ii,aJ as ri,aK as ai,aL as je,aM as qi,aN as Yi,aO as Ki,aP as Zi,aQ as $i,aR as Qi,aS as Ji,aT as ji,aU as er,aV as tr,aW as nr,aX as ir,aY as rr,aZ as ar,a_ as or,a$ as sr,b0 as cr,b1 as lr,b2 as fr,b3 as dr,b4 as ur,b5 as oi,b6 as pr,b7 as hr,b8 as Io,b9 as mr,ba as _r,bb as gr,bc as Mi,bd as xi,be as Ti,bf as Ai,bg as Ri,bh as bi,bi as Ci,bj as No,bk as vr,bl as Oo,bm as Hn,bn as Fo,bo as Sr,bp as Er,bq as Mr,br as wi,bs as Pi,bt as Bo,bu as ga,bv as Ho,bw as $n,bx as Go,by as Vo,bz as va,bA as Cn,bB as xr,bC as Sa,bD as Ea,bE as Tr,bF as Ma,bG as Rn,bH as pn,bI as ko,bJ as mt,bK as zo,bL as Wo,bM as Xo,bN as Ar,bO as vt,bP as qo,bQ as Yo,bR as Ko,bS as Zo,bT as $o,bU as xa,bV as Qo,bW as Jo,bX as jo,bY as es,bZ as ts,b_ as ns,b$ as is,c0 as rs,c1 as as,c2 as os,c3 as ss,c4 as cs,c5 as ls,c6 as fs,c7 as ds,c8 as us,c9 as Ta,ca as At,cb as ps,cc as Ii,cd as hs,ce as wt,cf as Ft,cg as ms,ch as _s,ci as pt,cj as Ni,ck as Aa,cl as Ra,cm as ba,cn as Oi,co as gs,cp as vs,cq as Ss,cr as Es}from"./three.core-DyMwzjpK.js";import{p as Ms,b as xs,t as Ts,d as As,a as Rs,q as Rr,s as si,c as br,r as bs,P as Cs,e as ws,o as Ps}from"./index-CjkCjGfw.js";import{i as Xn,r as qn,a as Ls,o as yn,b as ys}from"./corridor-KEdJ8vBQ.js";function Ca(){let e=null,n=!1,t=null,i=null;function r(a,l){t(a,l),i=e.requestAnimationFrame(r)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function Us(e){const n=new WeakMap;function t(s,h){const p=s.array,g=s.usage,E=p.byteLength,u=e.createBuffer();e.bindBuffer(h,u),e.bufferData(h,p,g),s.onUploadCallback();let v;if(p instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)v=e.HALF_FLOAT;else if(p instanceof Uint16Array)s.isFloat16BufferAttribute?v=e.HALF_FLOAT:v=e.UNSIGNED_SHORT;else if(p instanceof Int16Array)v=e.SHORT;else if(p instanceof Uint32Array)v=e.UNSIGNED_INT;else if(p instanceof Int32Array)v=e.INT;else if(p instanceof Int8Array)v=e.BYTE;else if(p instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:u,type:v,bytesPerElement:p.BYTES_PER_ELEMENT,version:s.version,size:E}}function i(s,h,p){const g=h.array,E=h.updateRanges;if(e.bindBuffer(p,s),E.length===0)e.bufferSubData(p,0,g);else{E.sort((v,x)=>v.start-x.start);let u=0;for(let v=1;v<E.length;v++){const x=E[u],d=E[v];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++u,E[u]=d)}E.length=u+1;for(let v=0,x=E.length;v<x;v++){const d=E[v];e.bufferSubData(p,d.start*g.BYTES_PER_ELEMENT,g,d.start,d.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const h=n.get(s);h&&(e.deleteBuffer(h.buffer),n.delete(s))}function l(s,h){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const g=n.get(s);(!g||g.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const p=n.get(s);if(p===void 0)n.set(s,t(s,h));else if(p.version<s.version){if(p.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,s,h),p.version=s.version}}return{get:r,remove:a,update:l}}var Ds=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Is=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ns=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Os=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hs=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vs=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ks=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ws=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xs=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qs=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ys=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ks=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$s=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Js=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,js=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ec=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tc=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,nc=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ic=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,rc=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ac=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lc="gl_FragColor = linearToOutputTexel( gl_FragColor );",fc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,uc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pc=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_c=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ec=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tc=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ac=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Rc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,bc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cc=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pc=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lc=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yc=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Uc=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ic=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nc=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Oc=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bc=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kc=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kc=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Zc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$c=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qc=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,el=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tl=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,nl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,il=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,al=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ol=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sl=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,cl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ll=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ul=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ml=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_l=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gl=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sl=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,El=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ml=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Al=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rl=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bl=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cl=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,wl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ll=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ul=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dl=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Il=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nl=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ol=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hl=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gl=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Vl=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,kl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wl=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xl=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ql=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Yl=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kl=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zl=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$l=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ql=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jl=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,jl=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ef=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,af=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,of=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,cf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ff=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,df=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,He={alphahash_fragment:Ds,alphahash_pars_fragment:Is,alphamap_fragment:Ns,alphamap_pars_fragment:Os,alphatest_fragment:Fs,alphatest_pars_fragment:Bs,aomap_fragment:Hs,aomap_pars_fragment:Gs,batching_pars_vertex:Vs,batching_vertex:ks,begin_vertex:zs,beginnormal_vertex:Ws,bsdfs:Xs,iridescence_fragment:qs,bumpmap_pars_fragment:Ys,clipping_planes_fragment:Ks,clipping_planes_pars_fragment:Zs,clipping_planes_pars_vertex:$s,clipping_planes_vertex:Qs,color_fragment:Js,color_pars_fragment:js,color_pars_vertex:ec,color_vertex:tc,common:nc,cube_uv_reflection_fragment:ic,defaultnormal_vertex:rc,displacementmap_pars_vertex:ac,displacementmap_vertex:oc,emissivemap_fragment:sc,emissivemap_pars_fragment:cc,colorspace_fragment:lc,colorspace_pars_fragment:fc,envmap_fragment:dc,envmap_common_pars_fragment:uc,envmap_pars_fragment:pc,envmap_pars_vertex:hc,envmap_physical_pars_fragment:Rc,envmap_vertex:mc,fog_vertex:_c,fog_pars_vertex:gc,fog_fragment:vc,fog_pars_fragment:Sc,gradientmap_pars_fragment:Ec,lightmap_pars_fragment:Mc,lights_lambert_fragment:xc,lights_lambert_pars_fragment:Tc,lights_pars_begin:Ac,lights_toon_fragment:bc,lights_toon_pars_fragment:Cc,lights_phong_fragment:wc,lights_phong_pars_fragment:Pc,lights_physical_fragment:Lc,lights_physical_pars_fragment:yc,lights_fragment_begin:Uc,lights_fragment_maps:Dc,lights_fragment_end:Ic,logdepthbuf_fragment:Nc,logdepthbuf_pars_fragment:Oc,logdepthbuf_pars_vertex:Fc,logdepthbuf_vertex:Bc,map_fragment:Hc,map_pars_fragment:Gc,map_particle_fragment:Vc,map_particle_pars_fragment:kc,metalnessmap_fragment:zc,metalnessmap_pars_fragment:Wc,morphinstance_vertex:Xc,morphcolor_vertex:qc,morphnormal_vertex:Yc,morphtarget_pars_vertex:Kc,morphtarget_vertex:Zc,normal_fragment_begin:$c,normal_fragment_maps:Qc,normal_pars_fragment:Jc,normal_pars_vertex:jc,normal_vertex:el,normalmap_pars_fragment:tl,clearcoat_normal_fragment_begin:nl,clearcoat_normal_fragment_maps:il,clearcoat_pars_fragment:rl,iridescence_pars_fragment:al,opaque_fragment:ol,packing:sl,premultiplied_alpha_fragment:cl,project_vertex:ll,dithering_fragment:fl,dithering_pars_fragment:dl,roughnessmap_fragment:ul,roughnessmap_pars_fragment:pl,shadowmap_pars_fragment:hl,shadowmap_pars_vertex:ml,shadowmap_vertex:_l,shadowmask_pars_fragment:gl,skinbase_vertex:vl,skinning_pars_vertex:Sl,skinning_vertex:El,skinnormal_vertex:Ml,specularmap_fragment:xl,specularmap_pars_fragment:Tl,tonemapping_fragment:Al,tonemapping_pars_fragment:Rl,transmission_fragment:bl,transmission_pars_fragment:Cl,uv_pars_fragment:wl,uv_pars_vertex:Pl,uv_vertex:Ll,worldpos_vertex:yl,background_vert:Ul,background_frag:Dl,backgroundCube_vert:Il,backgroundCube_frag:Nl,cube_vert:Ol,cube_frag:Fl,depth_vert:Bl,depth_frag:Hl,distanceRGBA_vert:Gl,distanceRGBA_frag:Vl,equirect_vert:kl,equirect_frag:zl,linedashed_vert:Wl,linedashed_frag:Xl,meshbasic_vert:ql,meshbasic_frag:Yl,meshlambert_vert:Kl,meshlambert_frag:Zl,meshmatcap_vert:$l,meshmatcap_frag:Ql,meshnormal_vert:Jl,meshnormal_frag:jl,meshphong_vert:ef,meshphong_frag:tf,meshphysical_vert:nf,meshphysical_frag:rf,meshtoon_vert:af,meshtoon_frag:of,points_vert:sf,points_frag:cf,shadow_vert:lf,shadow_frag:ff,sprite_vert:df,sprite_frag:uf},ce={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ut={basic:{uniforms:vt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:vt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new pe(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:vt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:vt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:vt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new pe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:vt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:vt([ce.points,ce.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:vt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:vt([ce.common,ce.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:vt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:vt([ce.sprite,ce.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:vt([ce.common,ce.displacementmap,{referencePosition:{value:new Ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:vt([ce.lights,ce.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Ut.physical={uniforms:vt([Ut.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Un={r:0,b:0,g:0},Vt=new Sa,pf=new dn;function hf(e,n,t,i,r,a,l){const s=new pe(0);let h=a===!0?0:1,p,g,E=null,u=0,v=null;function x(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?t:n).get(S)),S}function d(T){let S=!1;const b=x(T);b===null?o(s,h):b&&b.isColor&&(o(b,1),S=!0);const C=e.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,l):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,l),(e.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function c(T,S){const b=x(S);b&&(b.isCubeTexture||b.mapping===$n)?(g===void 0&&(g=new et(new Cn(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:xr(Ut.backgroundCube.uniforms),vertexShader:Ut.backgroundCube.vertexShader,fragmentShader:Ut.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(C,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(g)),Vt.copy(S.backgroundRotation),Vt.x*=-1,Vt.y*=-1,Vt.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Vt.y*=-1,Vt.z*=-1),g.material.uniforms.envMap.value=b,g.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(pf.makeRotationFromEuler(Vt)),g.material.toneMapped=ot.getTransfer(b.colorSpace)!==je,(E!==b||u!==b.version||v!==e.toneMapping)&&(g.material.needsUpdate=!0,E=b,u=b.version,v=e.toneMapping),g.layers.enableAll(),T.unshift(g,g.geometry,g.material,0,0,null)):b&&b.isTexture&&(p===void 0&&(p=new et(new Zn(2,2),new Dt({name:"BackgroundMaterial",uniforms:xr(Ut.background.uniforms),vertexShader:Ut.background.vertexShader,fragmentShader:Ut.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(p)),p.material.uniforms.t2D.value=b,p.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,p.material.toneMapped=ot.getTransfer(b.colorSpace)!==je,b.matrixAutoUpdate===!0&&b.updateMatrix(),p.material.uniforms.uvTransform.value.copy(b.matrix),(E!==b||u!==b.version||v!==e.toneMapping)&&(p.material.needsUpdate=!0,E=b,u=b.version,v=e.toneMapping),p.layers.enableAll(),T.unshift(p,p.geometry,p.material,0,0,null))}function o(T,S){T.getRGB(Un,va(e)),i.buffers.color.setClear(Un.r,Un.g,Un.b,S,l)}function R(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return s},setClearColor:function(T,S=1){s.set(T),h=S,o(s,h)},getClearAlpha:function(){return h},setClearAlpha:function(T){h=T,o(s,h)},render:d,addToRenderList:c,dispose:R}}function mf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=u(null);let a=r,l=!1;function s(m,w,V,z,G){let Z=!1;const H=E(z,V,w);a!==H&&(a=H,p(a.object)),Z=v(m,z,V,G),Z&&x(m,z,V,G),G!==null&&n.update(G,e.ELEMENT_ARRAY_BUFFER),(Z||l)&&(l=!1,S(m,w,V,z),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(G).buffer))}function h(){return e.createVertexArray()}function p(m){return e.bindVertexArray(m)}function g(m){return e.deleteVertexArray(m)}function E(m,w,V){const z=V.wireframe===!0;let G=i[m.id];G===void 0&&(G={},i[m.id]=G);let Z=G[w.id];Z===void 0&&(Z={},G[w.id]=Z);let H=Z[z];return H===void 0&&(H=u(h()),Z[z]=H),H}function u(m){const w=[],V=[],z=[];for(let G=0;G<t;G++)w[G]=0,V[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:V,attributeDivisors:z,object:m,attributes:{},index:null}}function v(m,w,V,z){const G=a.attributes,Z=w.attributes;let H=0;const ne=V.getAttributes();for(const N in ne)if(ne[N].location>=0){const fe=G[N];let he=Z[N];if(he===void 0&&(N==="instanceMatrix"&&m.instanceMatrix&&(he=m.instanceMatrix),N==="instanceColor"&&m.instanceColor&&(he=m.instanceColor)),fe===void 0||fe.attribute!==he||he&&fe.data!==he.data)return!0;H++}return a.attributesNum!==H||a.index!==z}function x(m,w,V,z){const G={},Z=w.attributes;let H=0;const ne=V.getAttributes();for(const N in ne)if(ne[N].location>=0){let fe=Z[N];fe===void 0&&(N==="instanceMatrix"&&m.instanceMatrix&&(fe=m.instanceMatrix),N==="instanceColor"&&m.instanceColor&&(fe=m.instanceColor));const he={};he.attribute=fe,fe&&fe.data&&(he.data=fe.data),G[N]=he,H++}a.attributes=G,a.attributesNum=H,a.index=z}function d(){const m=a.newAttributes;for(let w=0,V=m.length;w<V;w++)m[w]=0}function c(m){o(m,0)}function o(m,w){const V=a.newAttributes,z=a.enabledAttributes,G=a.attributeDivisors;V[m]=1,z[m]===0&&(e.enableVertexAttribArray(m),z[m]=1),G[m]!==w&&(e.vertexAttribDivisor(m,w),G[m]=w)}function R(){const m=a.newAttributes,w=a.enabledAttributes;for(let V=0,z=w.length;V<z;V++)w[V]!==m[V]&&(e.disableVertexAttribArray(V),w[V]=0)}function T(m,w,V,z,G,Z,H){H===!0?e.vertexAttribIPointer(m,w,V,G,Z):e.vertexAttribPointer(m,w,V,z,G,Z)}function S(m,w,V,z){d();const G=z.attributes,Z=V.getAttributes(),H=w.defaultAttributeValues;for(const ne in Z){const N=Z[ne];if(N.location>=0){let re=G[ne];if(re===void 0&&(ne==="instanceMatrix"&&m.instanceMatrix&&(re=m.instanceMatrix),ne==="instanceColor"&&m.instanceColor&&(re=m.instanceColor)),re!==void 0){const fe=re.normalized,he=re.itemSize,Ue=n.get(re);if(Ue===void 0)continue;const De=Ue.buffer,ye=Ue.type,k=Ue.bytesPerElement,K=ye===e.INT||ye===e.UNSIGNED_INT||re.gpuType===pa;if(re.isInterleavedBufferAttribute){const Y=re.data,oe=Y.stride,Q=re.offset;if(Y.isInstancedInterleavedBuffer){for(let se=0;se<N.locationSize;se++)o(N.location+se,Y.meshPerAttribute);m.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let se=0;se<N.locationSize;se++)c(N.location+se);e.bindBuffer(e.ARRAY_BUFFER,De);for(let se=0;se<N.locationSize;se++)T(N.location+se,he/N.locationSize,ye,fe,oe*k,(Q+he/N.locationSize*se)*k,K)}else{if(re.isInstancedBufferAttribute){for(let Y=0;Y<N.locationSize;Y++)o(N.location+Y,re.meshPerAttribute);m.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Y=0;Y<N.locationSize;Y++)c(N.location+Y);e.bindBuffer(e.ARRAY_BUFFER,De);for(let Y=0;Y<N.locationSize;Y++)T(N.location+Y,he/N.locationSize,ye,fe,he*k,he/N.locationSize*Y*k,K)}}else if(H!==void 0){const fe=H[ne];if(fe!==void 0)switch(fe.length){case 2:e.vertexAttrib2fv(N.location,fe);break;case 3:e.vertexAttrib3fv(N.location,fe);break;case 4:e.vertexAttrib4fv(N.location,fe);break;default:e.vertexAttrib1fv(N.location,fe)}}}}R()}function b(){U();for(const m in i){const w=i[m];for(const V in w){const z=w[V];for(const G in z)g(z[G].object),delete z[G];delete w[V]}delete i[m]}}function C(m){if(i[m.id]===void 0)return;const w=i[m.id];for(const V in w){const z=w[V];for(const G in z)g(z[G].object),delete z[G];delete w[V]}delete i[m.id]}function P(m){for(const w in i){const V=i[w];if(V[m.id]===void 0)continue;const z=V[m.id];for(const G in z)g(z[G].object),delete z[G];delete V[m.id]}}function U(){M(),l=!0,a!==r&&(a=r,p(a.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:U,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:d,enableAttribute:c,disableUnusedAttributes:R}}function _f(e,n,t){let i;function r(p){i=p}function a(p,g){e.drawArrays(i,p,g),t.update(g,i,1)}function l(p,g,E){E!==0&&(e.drawArraysInstanced(i,p,g,E),t.update(g,i,E))}function s(p,g,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,p,0,g,0,E);let v=0;for(let x=0;x<E;x++)v+=g[x];t.update(v,i,1)}function h(p,g,E,u){if(E===0)return;const v=n.get("WEBGL_multi_draw");if(v===null)for(let x=0;x<p.length;x++)l(p[x],g[x],u[x]);else{v.multiDrawArraysInstancedWEBGL(i,p,0,g,0,u,0,E);let x=0;for(let d=0;d<E;d++)x+=g[d]*u[d];t.update(x,i,1)}}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=s,this.renderMultiDrawInstances=h}function gf(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const P=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(P){return!(P!==Ot&&i.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(P){const U=P===Yn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(P!==tn&&i.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==$t&&!U)}function h(P){if(P==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const g=h(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const E=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),v=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),o=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,C=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:l,textureTypeReadable:s,precision:p,logarithmicDepthBuffer:E,reversedDepthBuffer:u,maxTextures:v,maxVertexTextures:x,maxTextureSize:d,maxCubemapSize:c,maxAttributes:o,maxVertexUniforms:R,maxVaryings:T,maxFragmentUniforms:S,vertexTextures:b,maxSamples:C}}function vf(e){const n=this;let t=null,i=0,r=!1,a=!1;const l=new To,s=new We,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(E,u){const v=E.length!==0||u||i!==0||r;return r=u,i=E.length,v},this.beginShadows=function(){a=!0,g(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(E,u){t=g(E,u,0)},this.setState=function(E,u,v){const x=E.clippingPlanes,d=E.clipIntersection,c=E.clipShadows,o=e.get(E);if(!r||x===null||x.length===0||a&&!c)a?g(null):p();else{const R=a?0:i,T=R*4;let S=o.clippingState||null;h.value=S,S=g(x,u,T,v);for(let b=0;b!==T;++b)S[b]=t[b];o.clippingState=S,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=R}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function g(E,u,v,x){const d=E!==null?E.length:0;let c=null;if(d!==0){if(c=h.value,x!==!0||c===null){const o=v+d*4,R=u.matrixWorldInverse;s.getNormalMatrix(R),(c===null||c.length<o)&&(c=new Float32Array(o));for(let T=0,S=v;T!==d;++T,S+=4)l.copy(E[T]).applyMatrix4(R,s),l.normal.toArray(c,S),c[S+3]=l.constant}h.value=c,h.needsUpdate=!0}return n.numPlanes=d,n.numIntersection=0,c}}function Sf(e){let n=new WeakMap;function t(l,s){return s===wi?l.mapping=Rn:s===Pi&&(l.mapping=pn),l}function i(l){if(l&&l.isTexture){const s=l.mapping;if(s===wi||s===Pi)if(n.has(l)){const h=n.get(l).texture;return t(h,l.mapping)}else{const h=l.image;if(h&&h.height>0){const p=new Bo(h.height);return p.fromEquirectangularTexture(e,l),n.set(l,p),l.addEventListener("dispose",r),t(p.texture,l.mapping)}else return null}}return l}function r(l){const s=l.target;s.removeEventListener("dispose",r);const h=n.get(s);h!==void 0&&(n.delete(s),h.dispose())}function a(){n=new WeakMap}return{get:i,dispose:a}}const ln=4,Cr=[.125,.215,.35,.446,.526,.582],Kt=20,ci=new ko,wr=new pe;let li=null,fi=0,di=0,ui=!1;const qt=(1+Math.sqrt(5))/2,rn=1/qt,Pr=[new Ne(-qt,rn,0),new Ne(qt,rn,0),new Ne(-rn,0,qt),new Ne(rn,0,qt),new Ne(0,qt,-rn),new Ne(0,qt,rn),new Ne(-1,1,-1),new Ne(1,1,-1),new Ne(-1,1,1),new Ne(1,1,1)],Ef=new Ne;class Lr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,r=100,a={}){const{size:l=256,position:s=Ef}=a;li=this._renderer.getRenderTarget(),fi=this._renderer.getActiveCubeFace(),di=this._renderer.getActiveMipmapLevel(),ui=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(n,i,r,h,s),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ur(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(li,fi,di),this._renderer.xr.enabled=ui,n.scissorTest=!1,Dn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Rn||n.mapping===pn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),li=this._renderer.getRenderTarget(),fi=this._renderer.getActiveCubeFace(),di=this._renderer.getActiveMipmapLevel(),ui=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Yn,format:Ot,colorSpace:Kn,depthBuffer:!1},r=yr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yr(n,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mf(a)),this._blurMaterial=xf(a,n,t)}return r}_compileMaterial(n){const t=new et(this._lodPlanes[0],n);this._renderer.compile(t,ci)}_sceneToCubeUV(n,t,i,r,a){const h=new En(90,1,t,i),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],E=this._renderer,u=E.autoClear,v=E.toneMapping;E.getClearColor(wr),E.toneMapping=Bt,E.autoClear=!1,E.state.buffers.depth.getReversed()&&(E.setRenderTarget(r),E.clearDepth(),E.setRenderTarget(null));const d=new mt({name:"PMREM.Background",side:Rt,depthWrite:!1,depthTest:!1}),c=new et(new Cn,d);let o=!1;const R=n.background;R?R.isColor&&(d.color.copy(R),n.background=null,o=!0):(d.color.copy(wr),o=!0);for(let T=0;T<6;T++){const S=T%3;S===0?(h.up.set(0,p[T],0),h.position.set(a.x,a.y,a.z),h.lookAt(a.x+g[T],a.y,a.z)):S===1?(h.up.set(0,0,p[T]),h.position.set(a.x,a.y,a.z),h.lookAt(a.x,a.y+g[T],a.z)):(h.up.set(0,p[T],0),h.position.set(a.x,a.y,a.z),h.lookAt(a.x,a.y,a.z+g[T]));const b=this._cubeSize;Dn(r,S*b,T>2?b:0,b,b),E.setRenderTarget(r),o&&E.render(c,h),E.render(n,h)}c.geometry.dispose(),c.material.dispose(),E.toneMapping=v,E.autoClear=u,n.background=R}_textureToCubeUV(n,t){const i=this._renderer,r=n.mapping===Rn||n.mapping===pn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dr()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ur());const a=r?this._cubemapMaterial:this._equirectMaterial,l=new et(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=n;const h=this._cubeSize;Dn(t,0,0,3*h,2*h),i.setRenderTarget(t),i.render(l,ci)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Pr[(r-a-1)%Pr.length];this._blur(n,a-1,a,l,s)}t.autoClear=i}_blur(n,t,i,r,a){const l=this._pingPongRenderTarget;this._halfBlur(n,l,t,i,r,"latitudinal",a),this._halfBlur(l,n,i,i,r,"longitudinal",a)}_halfBlur(n,t,i,r,a,l,s){const h=this._renderer,p=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,E=new et(this._lodPlanes[r],p),u=p.uniforms,v=this._sizeLods[i]-1,x=isFinite(a)?Math.PI/(2*v):2*Math.PI/(2*Kt-1),d=a/x,c=isFinite(a)?1+Math.floor(g*d):Kt;c>Kt&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${Kt}`);const o=[];let R=0;for(let P=0;P<Kt;++P){const U=P/d,M=Math.exp(-U*U/2);o.push(M),P===0?R+=M:P<c&&(R+=2*M)}for(let P=0;P<o.length;P++)o[P]=o[P]/R;u.envMap.value=n.texture,u.samples.value=c,u.weights.value=o,u.latitudinal.value=l==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:T}=this;u.dTheta.value=x,u.mipInt.value=T-i;const S=this._sizeLods[r],b=3*S*(r>T-ln?r-T+ln:0),C=4*(this._cubeSize-S);Dn(t,b,C,3*S,2*S),h.setRenderTarget(t),h.render(E,ci)}}function Mf(e){const n=[],t=[],i=[];let r=e;const a=e-ln+1+Cr.length;for(let l=0;l<a;l++){const s=Math.pow(2,r);t.push(s);let h=1/s;l>e-ln?h=Cr[l-e+ln-1]:l===0&&(h=0),i.push(h);const p=1/(s-2),g=-p,E=1+p,u=[g,g,E,g,E,E,g,g,E,E,g,E],v=6,x=6,d=3,c=2,o=1,R=new Float32Array(d*x*v),T=new Float32Array(c*x*v),S=new Float32Array(o*x*v);for(let C=0;C<v;C++){const P=C%3*2/3-1,U=C>2?0:-1,M=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];R.set(M,d*x*C),T.set(u,c*x*C);const m=[C,C,C,C,C,C];S.set(m,o*x*C)}const b=new Pt;b.setAttribute("position",new fn(R,d)),b.setAttribute("uv",new fn(T,c)),b.setAttribute("faceIndex",new fn(S,o)),n.push(b),r>ln&&r--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function yr(e,n,t){const i=new un(e,n,t);return i.texture.mapping=$n,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dn(e,n,t,i,r){e.viewport.set(n,t,i,r),e.scissor.set(n,t,i,r)}function xf(e,n,t){const i=new Float32Array(Kt),r=new Ne(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:Kt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Jt,depthTest:!1,depthWrite:!1})}function Ur(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Jt,depthTest:!1,depthWrite:!1})}function Dr(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jt,depthTest:!1,depthWrite:!1})}function Fi(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Tf(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const h=s.mapping,p=h===wi||h===Pi,g=h===Rn||h===pn;if(p||g){let E=n.get(s);const u=E!==void 0?E.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return t===null&&(t=new Lr(e)),E=p?t.fromEquirectangular(s,E):t.fromCubemap(s,E),E.texture.pmremVersion=s.pmremVersion,n.set(s,E),E.texture;if(E!==void 0)return E.texture;{const v=s.image;return p&&v&&v.height>0||g&&v&&r(v)?(t===null&&(t=new Lr(e)),E=p?t.fromEquirectangular(s):t.fromCubemap(s),E.texture.pmremVersion=s.pmremVersion,n.set(s,E),s.addEventListener("dispose",a),E.texture):null}}}return s}function r(s){let h=0;const p=6;for(let g=0;g<p;g++)s[g]!==void 0&&h++;return h===p}function a(s){const h=s.target;h.removeEventListener("dispose",a);const p=n.get(h);p!==void 0&&(n.delete(h),p.dispose())}function l(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:l}}function Af(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Bn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Rf(e,n,t,i){const r={},a=new WeakMap;function l(E){const u=E.target;u.index!==null&&n.remove(u.index);for(const x in u.attributes)n.remove(u.attributes[x]);u.removeEventListener("dispose",l),delete r[u.id];const v=a.get(u);v&&(n.remove(v),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function s(E,u){return r[u.id]===!0||(u.addEventListener("dispose",l),r[u.id]=!0,t.memory.geometries++),u}function h(E){const u=E.attributes;for(const v in u)n.update(u[v],e.ARRAY_BUFFER)}function p(E){const u=[],v=E.index,x=E.attributes.position;let d=0;if(v!==null){const R=v.array;d=v.version;for(let T=0,S=R.length;T<S;T+=3){const b=R[T+0],C=R[T+1],P=R[T+2];u.push(b,C,C,P,P,b)}}else if(x!==void 0){const R=x.array;d=x.version;for(let T=0,S=R.length/3-1;T<S;T+=3){const b=T+0,C=T+1,P=T+2;u.push(b,C,C,P,P,b)}}else return;const c=new(Xo(u)?zo:Wo)(u,1);c.version=d;const o=a.get(E);o&&n.remove(o),a.set(E,c)}function g(E){const u=a.get(E);if(u){const v=E.index;v!==null&&u.version<v.version&&p(E)}else p(E);return a.get(E)}return{get:s,update:h,getWireframeAttribute:g}}function bf(e,n,t){let i;function r(u){i=u}let a,l;function s(u){a=u.type,l=u.bytesPerElement}function h(u,v){e.drawElements(i,v,a,u*l),t.update(v,i,1)}function p(u,v,x){x!==0&&(e.drawElementsInstanced(i,v,a,u*l,x),t.update(v,i,x))}function g(u,v,x){if(x===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,a,u,0,x);let c=0;for(let o=0;o<x;o++)c+=v[o];t.update(c,i,1)}function E(u,v,x,d){if(x===0)return;const c=n.get("WEBGL_multi_draw");if(c===null)for(let o=0;o<u.length;o++)p(u[o]/l,v[o],d[o]);else{c.multiDrawElementsInstancedWEBGL(i,v,0,a,u,0,d,0,x);let o=0;for(let R=0;R<x;R++)o+=v[R]*d[R];t.update(o,i,1)}}this.setMode=r,this.setIndex=s,this.render=h,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=E}function Cf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,l,s){switch(t.calls++,l){case e.TRIANGLES:t.triangles+=s*(a/3);break;case e.LINES:t.lines+=s*(a/2);break;case e.LINE_STRIP:t.lines+=s*(a-1);break;case e.LINE_LOOP:t.lines+=s*a;break;case e.POINTS:t.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function wf(e,n,t){const i=new WeakMap,r=new St;function a(l,s,h){const p=l.morphTargetInfluences,g=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,E=g!==void 0?g.length:0;let u=i.get(s);if(u===void 0||u.count!==E){let M=function(){P.dispose(),i.delete(s),s.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const v=s.morphAttributes.position!==void 0,x=s.morphAttributes.normal!==void 0,d=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],o=s.morphAttributes.normal||[],R=s.morphAttributes.color||[];let T=0;v===!0&&(T=1),x===!0&&(T=2),d===!0&&(T=3);let S=s.attributes.position.count*T,b=1;S>n.maxTextureSize&&(b=Math.ceil(S/n.maxTextureSize),S=n.maxTextureSize);const C=new Float32Array(S*b*4*E),P=new ga(C,S,b,E);P.type=$t,P.needsUpdate=!0;const U=T*4;for(let m=0;m<E;m++){const w=c[m],V=o[m],z=R[m],G=S*b*4*m;for(let Z=0;Z<w.count;Z++){const H=Z*U;v===!0&&(r.fromBufferAttribute(w,Z),C[G+H+0]=r.x,C[G+H+1]=r.y,C[G+H+2]=r.z,C[G+H+3]=0),x===!0&&(r.fromBufferAttribute(V,Z),C[G+H+4]=r.x,C[G+H+5]=r.y,C[G+H+6]=r.z,C[G+H+7]=0),d===!0&&(r.fromBufferAttribute(z,Z),C[G+H+8]=r.x,C[G+H+9]=r.y,C[G+H+10]=r.z,C[G+H+11]=z.itemSize===4?r.w:1)}}u={count:E,texture:P,size:new dt(S,b)},i.set(s,u),s.addEventListener("dispose",M)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)h.getUniforms().setValue(e,"morphTexture",l.morphTexture,t);else{let v=0;for(let d=0;d<p.length;d++)v+=p[d];const x=s.morphTargetsRelative?1:1-v;h.getUniforms().setValue(e,"morphTargetBaseInfluence",x),h.getUniforms().setValue(e,"morphTargetInfluences",p)}h.getUniforms().setValue(e,"morphTargetsTexture",u.texture,t),h.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function Pf(e,n,t,i){let r=new WeakMap;function a(h){const p=i.render.frame,g=h.geometry,E=n.get(h,g);if(r.get(E)!==p&&(n.update(E),r.set(E,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",s)===!1&&h.addEventListener("dispose",s),r.get(h)!==p&&(t.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,e.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){const u=h.skeleton;r.get(u)!==p&&(u.update(),r.set(u,p))}return E}function l(){r=new WeakMap}function s(h){const p=h.target;p.removeEventListener("dispose",s),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:l}}const wa=new Ea,Ir=new ca(1,1),Pa=new ga,La=new ts,ya=new es,Nr=[],Or=[],Fr=new Float32Array(16),Br=new Float32Array(9),Hr=new Float32Array(4);function hn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=Nr[r];if(a===void 0&&(a=new Float32Array(r),Nr[r]=a),n!==0){i.toArray(a,0);for(let l=1,s=0;l!==n;++l)s+=t,e[l].toArray(a,s)}return a}function ct(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function lt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Qn(e,n){let t=Or[n];t===void 0&&(t=new Int32Array(n),Or[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Lf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function yf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2fv(this.addr,n),lt(t,n)}}function Uf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ct(t,n))return;e.uniform3fv(this.addr,n),lt(t,n)}}function Df(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4fv(this.addr,n),lt(t,n)}}function If(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),lt(t,n)}else{if(ct(t,i))return;Hr.set(i),e.uniformMatrix2fv(this.addr,!1,Hr),lt(t,i)}}function Nf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),lt(t,n)}else{if(ct(t,i))return;Br.set(i),e.uniformMatrix3fv(this.addr,!1,Br),lt(t,i)}}function Of(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),lt(t,n)}else{if(ct(t,i))return;Fr.set(i),e.uniformMatrix4fv(this.addr,!1,Fr),lt(t,i)}}function Ff(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Bf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2iv(this.addr,n),lt(t,n)}}function Hf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3iv(this.addr,n),lt(t,n)}}function Gf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4iv(this.addr,n),lt(t,n)}}function Vf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function kf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2uiv(this.addr,n),lt(t,n)}}function zf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3uiv(this.addr,n),lt(t,n)}}function Wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4uiv(this.addr,n),lt(t,n)}}function Xf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?(Ir.compareFunction=la,a=Ir):a=wa,t.setTexture2D(n||a,r)}function qf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||La,r)}function Yf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(n||ya,r)}function Kf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||Pa,r)}function Zf(e){switch(e){case 5126:return Lf;case 35664:return yf;case 35665:return Uf;case 35666:return Df;case 35674:return If;case 35675:return Nf;case 35676:return Of;case 5124:case 35670:return Ff;case 35667:case 35671:return Bf;case 35668:case 35672:return Hf;case 35669:case 35673:return Gf;case 5125:return Vf;case 36294:return kf;case 36295:return zf;case 36296:return Wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Xf;case 35679:case 36299:case 36307:return qf;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return Kf}}function $f(e,n){e.uniform1fv(this.addr,n)}function Qf(e,n){const t=hn(n,this.size,2);e.uniform2fv(this.addr,t)}function Jf(e,n){const t=hn(n,this.size,3);e.uniform3fv(this.addr,t)}function jf(e,n){const t=hn(n,this.size,4);e.uniform4fv(this.addr,t)}function ed(e,n){const t=hn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function td(e,n){const t=hn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function nd(e,n){const t=hn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function id(e,n){e.uniform1iv(this.addr,n)}function rd(e,n){e.uniform2iv(this.addr,n)}function ad(e,n){e.uniform3iv(this.addr,n)}function od(e,n){e.uniform4iv(this.addr,n)}function sd(e,n){e.uniform1uiv(this.addr,n)}function cd(e,n){e.uniform2uiv(this.addr,n)}function ld(e,n){e.uniform3uiv(this.addr,n)}function fd(e,n){e.uniform4uiv(this.addr,n)}function dd(e,n,t){const i=this.cache,r=n.length,a=Qn(t,r);ct(i,a)||(e.uniform1iv(this.addr,a),lt(i,a));for(let l=0;l!==r;++l)t.setTexture2D(n[l]||wa,a[l])}function ud(e,n,t){const i=this.cache,r=n.length,a=Qn(t,r);ct(i,a)||(e.uniform1iv(this.addr,a),lt(i,a));for(let l=0;l!==r;++l)t.setTexture3D(n[l]||La,a[l])}function pd(e,n,t){const i=this.cache,r=n.length,a=Qn(t,r);ct(i,a)||(e.uniform1iv(this.addr,a),lt(i,a));for(let l=0;l!==r;++l)t.setTextureCube(n[l]||ya,a[l])}function hd(e,n,t){const i=this.cache,r=n.length,a=Qn(t,r);ct(i,a)||(e.uniform1iv(this.addr,a),lt(i,a));for(let l=0;l!==r;++l)t.setTexture2DArray(n[l]||Pa,a[l])}function md(e){switch(e){case 5126:return $f;case 35664:return Qf;case 35665:return Jf;case 35666:return jf;case 35674:return ed;case 35675:return td;case 35676:return nd;case 5124:case 35670:return id;case 35667:case 35671:return rd;case 35668:case 35672:return ad;case 35669:case 35673:return od;case 5125:return sd;case 36294:return cd;case 36295:return ld;case 36296:return fd;case 35678:case 36198:case 36298:case 36306:case 35682:return dd;case 35679:case 36299:case 36307:return ud;case 35680:case 36300:case 36308:case 36293:return pd;case 36289:case 36303:case 36311:case 36292:return hd}}class _d{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zf(t.type)}}class gd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=md(t.type)}}class vd{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,l=r.length;a!==l;++a){const s=r[a];s.setValue(n,t[s.id],i)}}}const pi=/(\w+)(\])?(\[|\.)?/g;function Gr(e,n){e.seq.push(n),e.map[n.id]=n}function Sd(e,n,t){const i=e.name,r=i.length;for(pi.lastIndex=0;;){const a=pi.exec(i),l=pi.lastIndex;let s=a[1];const h=a[2]==="]",p=a[3];if(h&&(s=s|0),p===void 0||p==="["&&l+2===r){Gr(t,p===void 0?new _d(s,e,n):new gd(s,e,n));break}else{let E=t.map[s];E===void 0&&(E=new vd(s),Gr(t,E)),t=E}}}class Gn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=n.getActiveUniform(t,r),l=n.getUniformLocation(t,a.name);Sd(a,l,this)}}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,l=t.length;a!==l;++a){const s=t[a],h=i[s.id];h.needsUpdate!==!1&&s.setValue(n,h.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const l=n[r];l.id in t&&i.push(l)}return i}}function Vr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Ed=37297;let Md=0;function xd(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let l=r;l<a;l++){const s=l+1;i.push(`${s===n?">":" "} ${s}: ${t[l]}`)}return i.join(`
`)}const kr=new We;function Td(e){ot._getMatrix(kr,ot.workingColorSpace,e);const n=`mat3( ${kr.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(e)){case Ma:return[n,"LinearTransferOETF"];case je:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function zr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const s=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+xd(e.getShaderSource(n),s)}else return a}function Ad(e,n){const t=Td(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rd(e,n){let t;switch(n){case jo:t="Linear";break;case Jo:t="Reinhard";break;case Qo:t="Cineon";break;case xa:t="ACESFilmic";break;case $o:t="AgX";break;case Zo:t="Neutral";break;case Ko:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const In=new Ne;function bd(){ot.getLuminanceCoefficients(In);const e=In.x.toFixed(4),n=In.y.toFixed(4),t=In.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sn).join(`
`)}function wd(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Pd(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),l=a.name;let s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),t[l]={type:a.type,location:e.getAttribLocation(n,l),locationSize:s}}return t}function Sn(e){return e!==""}function Wr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Xr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Ld=/^[ \t]*#include +<([\w\d./]+)>/gm;function Li(e){return e.replace(Ld,Ud)}const yd=new Map;function Ud(e,n){let t=He[n];if(t===void 0){const i=yd.get(n);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Li(t)}const Dd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qr(e){return e.replace(Dd,Id)}function Id(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Yr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Nd(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===fa?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Yo?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Nt&&(n="SHADOWMAP_TYPE_VSM"),n}function Od(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Rn:case pn:n="ENVMAP_TYPE_CUBE";break;case $n:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Fd(e){let n="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===pn&&(n="ENVMAP_MODE_REFRACTION"),n}function Bd(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case as:n="ENVMAP_BLENDING_MULTIPLY";break;case rs:n="ENVMAP_BLENDING_MIX";break;case is:n="ENVMAP_BLENDING_ADD";break}return n}function Hd(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Gd(e,n,t,i){const r=e.getContext(),a=t.defines;let l=t.vertexShader,s=t.fragmentShader;const h=Nd(t),p=Od(t),g=Fd(t),E=Bd(t),u=Hd(t),v=Cd(t),x=wd(a),d=r.createProgram();let c,o,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Sn).join(`
`),c.length>0&&(c+=`
`),o=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Sn).join(`
`),o.length>0&&(o+=`
`)):(c=[Yr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sn).join(`
`),o=[Yr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMap?"#define "+E:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bt?"#define TONE_MAPPING":"",t.toneMapping!==Bt?He.tonemapping_pars_fragment:"",t.toneMapping!==Bt?Rd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Ad("linearToOutputTexel",t.outputColorSpace),bd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sn).join(`
`)),l=Li(l),l=Wr(l,t),l=Xr(l,t),s=Li(s),s=Wr(s,t),s=Xr(s,t),l=qr(l),s=qr(s),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,c=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+c,o=["#define varying in",t.glslVersion===Ar?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ar?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+o);const T=R+c+l,S=R+o+s,b=Vr(r,r.VERTEX_SHADER,T),C=Vr(r,r.FRAGMENT_SHADER,S);r.attachShader(d,b),r.attachShader(d,C),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function P(w){if(e.debug.checkShaderErrors){const V=r.getProgramInfoLog(d)||"",z=r.getShaderInfoLog(b)||"",G=r.getShaderInfoLog(C)||"",Z=V.trim(),H=z.trim(),ne=G.trim();let N=!0,re=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(N=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,d,b,C);else{const fe=zr(r,b,"vertex"),he=zr(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+Z+`
`+fe+`
`+he)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(H===""||ne==="")&&(re=!1);re&&(w.diagnostics={runnable:N,programLog:Z,vertexShader:{log:H,prefix:c},fragmentShader:{log:ne,prefix:o}})}r.deleteShader(b),r.deleteShader(C),U=new Gn(r,d),M=Pd(r,d)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let m=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=r.getProgramParameter(d,Ed)),m},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Md++,this.cacheKey=n,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=C,this}let Vd=0;class kd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),l=this._getShaderCacheForMaterial(n);return l.has(r)===!1&&(l.add(r),r.usedTimes++),l.has(a)===!1&&(l.add(a),a.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new zd(n),t.set(n,i)),i}}class zd{constructor(n){this.id=Vd++,this.code=n,this.usedTimes=0}}function Wd(e,n,t,i,r,a,l){const s=new qo,h=new kd,p=new Set,g=[],E=r.logarithmicDepthBuffer,u=r.vertexTextures;let v=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return p.add(M),M===0?"uv":`uv${M}`}function c(M,m,w,V,z){const G=V.fog,Z=z.geometry,H=M.isMeshStandardMaterial?V.environment:null,ne=(M.isMeshStandardMaterial?t:n).get(M.envMap||H),N=ne&&ne.mapping===$n?ne.image.height:null,re=x[M.type];M.precision!==null&&(v=r.getMaxPrecision(M.precision),v!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",v,"instead."));const fe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,he=fe!==void 0?fe.length:0;let Ue=0;Z.morphAttributes.position!==void 0&&(Ue=1),Z.morphAttributes.normal!==void 0&&(Ue=2),Z.morphAttributes.color!==void 0&&(Ue=3);let De,ye,k,K;if(re){const qe=Ut[re];De=qe.vertexShader,ye=qe.fragmentShader}else De=M.vertexShader,ye=M.fragmentShader,h.update(M),k=h.getVertexShaderID(M),K=h.getFragmentShaderID(M);const Y=e.getRenderTarget(),oe=e.state.buffers.depth.getReversed(),Q=z.isInstancedMesh===!0,se=z.isBatchedMesh===!0,Xe=!!M.map,Fe=!!M.matcap,L=!!ne,Be=!!M.aoMap,Ee=!!M.lightMap,Ve=!!M.bumpMap,xe=!!M.normalMap,Ze=!!M.displacementMap,ge=!!M.emissiveMap,Ge=!!M.metalnessMap,ft=!!M.roughnessMap,rt=M.anisotropy>0,A=M.clearcoat>0,f=M.dispersion>0,O=M.iridescence>0,X=M.sheen>0,$=M.transmission>0,W=rt&&!!M.anisotropyMap,Re=A&&!!M.clearcoatMap,ie=A&&!!M.clearcoatNormalMap,Me=A&&!!M.clearcoatRoughnessMap,Te=O&&!!M.iridescenceMap,ee=O&&!!M.iridescenceThicknessMap,ue=X&&!!M.sheenColorMap,Pe=X&&!!M.sheenRoughnessMap,Ae=!!M.specularMap,le=!!M.specularColorMap,Oe=!!M.specularIntensityMap,y=$&&!!M.transmissionMap,te=$&&!!M.thicknessMap,ae=!!M.gradientMap,_e=!!M.alphaMap,J=M.alphaTest>0,q=!!M.alphaHash,Se=!!M.extensions;let Ie=Bt;M.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ie=e.toneMapping);const Qe={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:De,fragmentShader:ye,defines:M.defines,customVertexShaderID:k,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:v,batching:se,batchingColor:se&&z._colorsTexture!==null,instancing:Q,instancingColor:Q&&z.instanceColor!==null,instancingMorph:Q&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?e.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Kn,alphaToCoverage:!!M.alphaToCoverage,map:Xe,matcap:Fe,envMap:L,envMapMode:L&&ne.mapping,envMapCubeUVHeight:N,aoMap:Be,lightMap:Ee,bumpMap:Ve,normalMap:xe,displacementMap:u&&Ze,emissiveMap:ge,normalMapObjectSpace:xe&&M.normalMapType===Vo,normalMapTangentSpace:xe&&M.normalMapType===Go,metalnessMap:Ge,roughnessMap:ft,anisotropy:rt,anisotropyMap:W,clearcoat:A,clearcoatMap:Re,clearcoatNormalMap:ie,clearcoatRoughnessMap:Me,dispersion:f,iridescence:O,iridescenceMap:Te,iridescenceThicknessMap:ee,sheen:X,sheenColorMap:ue,sheenRoughnessMap:Pe,specularMap:Ae,specularColorMap:le,specularIntensityMap:Oe,transmission:$,transmissionMap:y,thicknessMap:te,gradientMap:ae,opaque:M.transparent===!1&&M.blending===Hn&&M.alphaToCoverage===!1,alphaMap:_e,alphaTest:J,alphaHash:q,combine:M.combine,mapUv:Xe&&d(M.map.channel),aoMapUv:Be&&d(M.aoMap.channel),lightMapUv:Ee&&d(M.lightMap.channel),bumpMapUv:Ve&&d(M.bumpMap.channel),normalMapUv:xe&&d(M.normalMap.channel),displacementMapUv:Ze&&d(M.displacementMap.channel),emissiveMapUv:ge&&d(M.emissiveMap.channel),metalnessMapUv:Ge&&d(M.metalnessMap.channel),roughnessMapUv:ft&&d(M.roughnessMap.channel),anisotropyMapUv:W&&d(M.anisotropyMap.channel),clearcoatMapUv:Re&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:ie&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&d(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&d(M.sheenRoughnessMap.channel),specularMapUv:Ae&&d(M.specularMap.channel),specularColorMapUv:le&&d(M.specularColorMap.channel),specularIntensityMapUv:Oe&&d(M.specularIntensityMap.channel),transmissionMapUv:y&&d(M.transmissionMap.channel),thicknessMapUv:te&&d(M.thicknessMap.channel),alphaMapUv:_e&&d(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(xe||rt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(Xe||_e),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:oe,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ue,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Xe&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===je,decodeVideoTextureEmissive:ge&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===je,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_t,flipSided:M.side===Rt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Se&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&M.extensions.multiDraw===!0||se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qe.vertexUv1s=p.has(1),Qe.vertexUv2s=p.has(2),Qe.vertexUv3s=p.has(3),p.clear(),Qe}function o(M){const m=[];if(M.shaderID?m.push(M.shaderID):(m.push(M.customVertexShaderID),m.push(M.customFragmentShaderID)),M.defines!==void 0)for(const w in M.defines)m.push(w),m.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(R(m,M),T(m,M),m.push(e.outputColorSpace)),m.push(M.customProgramCacheKey),m.join()}function R(M,m){M.push(m.precision),M.push(m.outputColorSpace),M.push(m.envMapMode),M.push(m.envMapCubeUVHeight),M.push(m.mapUv),M.push(m.alphaMapUv),M.push(m.lightMapUv),M.push(m.aoMapUv),M.push(m.bumpMapUv),M.push(m.normalMapUv),M.push(m.displacementMapUv),M.push(m.emissiveMapUv),M.push(m.metalnessMapUv),M.push(m.roughnessMapUv),M.push(m.anisotropyMapUv),M.push(m.clearcoatMapUv),M.push(m.clearcoatNormalMapUv),M.push(m.clearcoatRoughnessMapUv),M.push(m.iridescenceMapUv),M.push(m.iridescenceThicknessMapUv),M.push(m.sheenColorMapUv),M.push(m.sheenRoughnessMapUv),M.push(m.specularMapUv),M.push(m.specularColorMapUv),M.push(m.specularIntensityMapUv),M.push(m.transmissionMapUv),M.push(m.thicknessMapUv),M.push(m.combine),M.push(m.fogExp2),M.push(m.sizeAttenuation),M.push(m.morphTargetsCount),M.push(m.morphAttributeCount),M.push(m.numDirLights),M.push(m.numPointLights),M.push(m.numSpotLights),M.push(m.numSpotLightMaps),M.push(m.numHemiLights),M.push(m.numRectAreaLights),M.push(m.numDirLightShadows),M.push(m.numPointLightShadows),M.push(m.numSpotLightShadows),M.push(m.numSpotLightShadowsWithMaps),M.push(m.numLightProbes),M.push(m.shadowMapType),M.push(m.toneMapping),M.push(m.numClippingPlanes),M.push(m.numClipIntersection),M.push(m.depthPacking)}function T(M,m){s.disableAll(),m.supportsVertexTextures&&s.enable(0),m.instancing&&s.enable(1),m.instancingColor&&s.enable(2),m.instancingMorph&&s.enable(3),m.matcap&&s.enable(4),m.envMap&&s.enable(5),m.normalMapObjectSpace&&s.enable(6),m.normalMapTangentSpace&&s.enable(7),m.clearcoat&&s.enable(8),m.iridescence&&s.enable(9),m.alphaTest&&s.enable(10),m.vertexColors&&s.enable(11),m.vertexAlphas&&s.enable(12),m.vertexUv1s&&s.enable(13),m.vertexUv2s&&s.enable(14),m.vertexUv3s&&s.enable(15),m.vertexTangents&&s.enable(16),m.anisotropy&&s.enable(17),m.alphaHash&&s.enable(18),m.batching&&s.enable(19),m.dispersion&&s.enable(20),m.batchingColor&&s.enable(21),m.gradientMap&&s.enable(22),M.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),M.push(s.mask)}function S(M){const m=x[M.type];let w;if(m){const V=Ut[m];w=Ho.clone(V.uniforms)}else w=M.uniforms;return w}function b(M,m){let w;for(let V=0,z=g.length;V<z;V++){const G=g[V];if(G.cacheKey===m){w=G,++w.usedTimes;break}}return w===void 0&&(w=new Gd(e,m,M,a),g.push(w)),w}function C(M){if(--M.usedTimes===0){const m=g.indexOf(M);g[m]=g[g.length-1],g.pop(),M.destroy()}}function P(M){h.remove(M)}function U(){h.dispose()}return{getParameters:c,getProgramCacheKey:o,getUniforms:S,acquireProgram:b,releaseProgram:C,releaseShaderCache:P,programs:g,dispose:U}}function Xd(){let e=new WeakMap;function n(l){return e.has(l)}function t(l){let s=e.get(l);return s===void 0&&(s={},e.set(l,s)),s}function i(l){e.delete(l)}function r(l,s,h){e.get(l)[s]=h}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function qd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function Kr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Zr(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function l(E,u,v,x,d,c){let o=e[n];return o===void 0?(o={id:E.id,object:E,geometry:u,material:v,groupOrder:x,renderOrder:E.renderOrder,z:d,group:c},e[n]=o):(o.id=E.id,o.object=E,o.geometry=u,o.material=v,o.groupOrder=x,o.renderOrder=E.renderOrder,o.z=d,o.group=c),n++,o}function s(E,u,v,x,d,c){const o=l(E,u,v,x,d,c);v.transmission>0?i.push(o):v.transparent===!0?r.push(o):t.push(o)}function h(E,u,v,x,d,c){const o=l(E,u,v,x,d,c);v.transmission>0?i.unshift(o):v.transparent===!0?r.unshift(o):t.unshift(o)}function p(E,u){t.length>1&&t.sort(E||qd),i.length>1&&i.sort(u||Kr),r.length>1&&r.sort(u||Kr)}function g(){for(let E=n,u=e.length;E<u;E++){const v=e[E];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:s,unshift:h,finish:g,sort:p}}function Yd(){let e=new WeakMap;function n(i,r){const a=e.get(i);let l;return a===void 0?(l=new Zr,e.set(i,[l])):r>=a.length?(l=new Zr,a.push(l)):l=a[r],l}function t(){e=new WeakMap}return{get:n,dispose:t}}function Kd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Ne,color:new pe};break;case"SpotLight":t={position:new Ne,direction:new Ne,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ne,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ne,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new Ne,halfWidth:new Ne,halfHeight:new Ne};break}return e[n.id]=t,t}}}function Zd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let $d=0;function Qd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Jd(e){const n=new Kd,t=Zd(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)i.probe.push(new Ne);const r=new Ne,a=new dn,l=new dn;function s(p){let g=0,E=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let v=0,x=0,d=0,c=0,o=0,R=0,T=0,S=0,b=0,C=0,P=0;p.sort(Qd);for(let M=0,m=p.length;M<m;M++){const w=p[M],V=w.color,z=w.intensity,G=w.distance,Z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)g+=V.r*z,E+=V.g*z,u+=V.b*z;else if(w.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(w.sh.coefficients[H],z);P++}else if(w.isDirectionalLight){const H=n.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const ne=w.shadow,N=t.get(w);N.shadowIntensity=ne.intensity,N.shadowBias=ne.bias,N.shadowNormalBias=ne.normalBias,N.shadowRadius=ne.radius,N.shadowMapSize=ne.mapSize,i.directionalShadow[v]=N,i.directionalShadowMap[v]=Z,i.directionalShadowMatrix[v]=w.shadow.matrix,R++}i.directional[v]=H,v++}else if(w.isSpotLight){const H=n.get(w);H.position.setFromMatrixPosition(w.matrixWorld),H.color.copy(V).multiplyScalar(z),H.distance=G,H.coneCos=Math.cos(w.angle),H.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),H.decay=w.decay,i.spot[d]=H;const ne=w.shadow;if(w.map&&(i.spotLightMap[b]=w.map,b++,ne.updateMatrices(w),w.castShadow&&C++),i.spotLightMatrix[d]=ne.matrix,w.castShadow){const N=t.get(w);N.shadowIntensity=ne.intensity,N.shadowBias=ne.bias,N.shadowNormalBias=ne.normalBias,N.shadowRadius=ne.radius,N.shadowMapSize=ne.mapSize,i.spotShadow[d]=N,i.spotShadowMap[d]=Z,S++}d++}else if(w.isRectAreaLight){const H=n.get(w);H.color.copy(V).multiplyScalar(z),H.halfWidth.set(w.width*.5,0,0),H.halfHeight.set(0,w.height*.5,0),i.rectArea[c]=H,c++}else if(w.isPointLight){const H=n.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),H.distance=w.distance,H.decay=w.decay,w.castShadow){const ne=w.shadow,N=t.get(w);N.shadowIntensity=ne.intensity,N.shadowBias=ne.bias,N.shadowNormalBias=ne.normalBias,N.shadowRadius=ne.radius,N.shadowMapSize=ne.mapSize,N.shadowCameraNear=ne.camera.near,N.shadowCameraFar=ne.camera.far,i.pointShadow[x]=N,i.pointShadowMap[x]=Z,i.pointShadowMatrix[x]=w.shadow.matrix,T++}i.point[x]=H,x++}else if(w.isHemisphereLight){const H=n.get(w);H.skyColor.copy(w.color).multiplyScalar(z),H.groundColor.copy(w.groundColor).multiplyScalar(z),i.hemi[o]=H,o++}}c>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=E,i.ambient[2]=u;const U=i.hash;(U.directionalLength!==v||U.pointLength!==x||U.spotLength!==d||U.rectAreaLength!==c||U.hemiLength!==o||U.numDirectionalShadows!==R||U.numPointShadows!==T||U.numSpotShadows!==S||U.numSpotMaps!==b||U.numLightProbes!==P)&&(i.directional.length=v,i.spot.length=d,i.rectArea.length=c,i.point.length=x,i.hemi.length=o,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=S+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=P,U.directionalLength=v,U.pointLength=x,U.spotLength=d,U.rectAreaLength=c,U.hemiLength=o,U.numDirectionalShadows=R,U.numPointShadows=T,U.numSpotShadows=S,U.numSpotMaps=b,U.numLightProbes=P,i.version=$d++)}function h(p,g){let E=0,u=0,v=0,x=0,d=0;const c=g.matrixWorldInverse;for(let o=0,R=p.length;o<R;o++){const T=p[o];if(T.isDirectionalLight){const S=i.directional[E];S.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(c),E++}else if(T.isSpotLight){const S=i.spot[v];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(c),S.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(c),v++}else if(T.isRectAreaLight){const S=i.rectArea[x];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(c),l.identity(),a.copy(T.matrixWorld),a.premultiply(c),l.extractRotation(a),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(l),S.halfHeight.applyMatrix4(l),x++}else if(T.isPointLight){const S=i.point[u];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(c),u++}else if(T.isHemisphereLight){const S=i.hemi[d];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(c),d++}}}return{setup:s,setupView:h,state:i}}function $r(e){const n=new Jd(e),t=[],i=[];function r(g){p.camera=g,t.length=0,i.length=0}function a(g){t.push(g)}function l(g){i.push(g)}function s(){n.setup(t)}function h(g){n.setupView(t,g)}const p={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:r,state:p,setupLights:s,setupLightsView:h,pushLight:a,pushShadow:l}}function jd(e){let n=new WeakMap;function t(r,a=0){const l=n.get(r);let s;return l===void 0?(s=new $r(e),n.set(r,[s])):a>=l.length?(s=new $r(e),l.push(s)):s=l[a],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const eu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function nu(e,n,t){let i=new sa;const r=new dt,a=new dt,l=new St,s=new Ao({depthPacking:Ro}),h=new bo,p={},g=t.maxTextureSize,E={[xn]:Rt,[Rt]:xn,[_t]:_t},u=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:eu,fragmentShader:tu}),v=u.clone();v.defines.HORIZONTAL_PASS=1;const x=new Pt;x.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const d=new et(x,u),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let o=this.type;this.render=function(C,P,U){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||C.length===0)return;const M=e.getRenderTarget(),m=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),V=e.state;V.setBlending(Jt),V.buffers.depth.getReversed()?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const z=o!==Nt&&this.type===Nt,G=o===Nt&&this.type!==Nt;for(let Z=0,H=C.length;Z<H;Z++){const ne=C[Z],N=ne.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const re=N.getFrameExtents();if(r.multiply(re),a.copy(N.mapSize),(r.x>g||r.y>g)&&(r.x>g&&(a.x=Math.floor(g/re.x),r.x=a.x*re.x,N.mapSize.x=a.x),r.y>g&&(a.y=Math.floor(g/re.y),r.y=a.y*re.y,N.mapSize.y=a.y)),N.map===null||z===!0||G===!0){const he=this.type!==Nt?{minFilter:Mn,magFilter:Mn}:{};N.map!==null&&N.map.dispose(),N.map=new un(r.x,r.y,he),N.map.texture.name=ne.name+".shadowMap",N.camera.updateProjectionMatrix()}e.setRenderTarget(N.map),e.clear();const fe=N.getViewportCount();for(let he=0;he<fe;he++){const Ue=N.getViewport(he);l.set(a.x*Ue.x,a.y*Ue.y,a.x*Ue.z,a.y*Ue.w),V.viewport(l),N.updateMatrices(ne,he),i=N.getFrustum(),S(P,U,N.camera,ne,this.type)}N.isPointLightShadow!==!0&&this.type===Nt&&R(N,U),N.needsUpdate=!1}o=this.type,c.needsUpdate=!1,e.setRenderTarget(M,m,w)};function R(C,P){const U=n.update(d);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,v.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,v.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new un(r.x,r.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(P,null,U,u,d,null),v.uniforms.shadow_pass.value=C.mapPass.texture,v.uniforms.resolution.value=C.mapSize,v.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(P,null,U,v,d,null)}function T(C,P,U,M){let m=null;const w=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)m=w;else if(m=U.isPointLight===!0?h:s,e.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const V=m.uuid,z=P.uuid;let G=p[V];G===void 0&&(G={},p[V]=G);let Z=G[z];Z===void 0&&(Z=m.clone(),G[z]=Z,P.addEventListener("dispose",b)),m=Z}if(m.visible=P.visible,m.wireframe=P.wireframe,M===Nt?m.side=P.shadowSide!==null?P.shadowSide:P.side:m.side=P.shadowSide!==null?P.shadowSide:E[P.side],m.alphaMap=P.alphaMap,m.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,m.map=P.map,m.clipShadows=P.clipShadows,m.clippingPlanes=P.clippingPlanes,m.clipIntersection=P.clipIntersection,m.displacementMap=P.displacementMap,m.displacementScale=P.displacementScale,m.displacementBias=P.displacementBias,m.wireframeLinewidth=P.wireframeLinewidth,m.linewidth=P.linewidth,U.isPointLight===!0&&m.isMeshDistanceMaterial===!0){const V=e.properties.get(m);V.light=U}return m}function S(C,P,U,M,m){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&m===Nt)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);const z=n.update(C),G=C.material;if(Array.isArray(G)){const Z=z.groups;for(let H=0,ne=Z.length;H<ne;H++){const N=Z[H],re=G[N.materialIndex];if(re&&re.visible){const fe=T(C,re,M,m);C.onBeforeShadow(e,C,P,U,z,fe,N),e.renderBufferDirect(U,null,z,fe,C,N),C.onAfterShadow(e,C,P,U,z,fe,N)}}}else if(G.visible){const Z=T(C,G,M,m);C.onBeforeShadow(e,C,P,U,z,Z,null),e.renderBufferDirect(U,null,z,Z,C,null),C.onAfterShadow(e,C,P,U,z,Z,null)}}const V=C.children;for(let z=0,G=V.length;z<G;z++)S(V[z],P,U,M,m)}function b(C){C.target.removeEventListener("dispose",b);for(const U in p){const M=p[U],m=C.target.uuid;m in M&&(M[m].dispose(),delete M[m])}}}const iu={[Ci]:bi,[Ri]:xi,[Ai]:Mi,[zn]:Ti,[bi]:Ci,[xi]:Ri,[Mi]:Ai,[Ti]:zn};function ru(e,n){function t(){let y=!1;const te=new St;let ae=null;const _e=new St(0,0,0,0);return{setMask:function(J){ae!==J&&!y&&(e.colorMask(J,J,J,J),ae=J)},setLocked:function(J){y=J},setClear:function(J,q,Se,Ie,Qe){Qe===!0&&(J*=Ie,q*=Ie,Se*=Ie),te.set(J,q,Se,Ie),_e.equals(te)===!1&&(e.clearColor(J,q,Se,Ie),_e.copy(te))},reset:function(){y=!1,ae=null,_e.set(-1,0,0,0)}}}function i(){let y=!1,te=!1,ae=null,_e=null,J=null;return{setReversed:function(q){if(te!==q){const Se=n.get("EXT_clip_control");q?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),te=q;const Ie=J;J=null,this.setClear(Ie)}},getReversed:function(){return te},setTest:function(q){q?Y(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(q){ae!==q&&!y&&(e.depthMask(q),ae=q)},setFunc:function(q){if(te&&(q=iu[q]),_e!==q){switch(q){case Ci:e.depthFunc(e.NEVER);break;case bi:e.depthFunc(e.ALWAYS);break;case Ri:e.depthFunc(e.LESS);break;case zn:e.depthFunc(e.LEQUAL);break;case Ai:e.depthFunc(e.EQUAL);break;case Ti:e.depthFunc(e.GEQUAL);break;case xi:e.depthFunc(e.GREATER);break;case Mi:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_e=q}},setLocked:function(q){y=q},setClear:function(q){J!==q&&(te&&(q=1-q),e.clearDepth(q),J=q)},reset:function(){y=!1,ae=null,_e=null,J=null,te=!1}}}function r(){let y=!1,te=null,ae=null,_e=null,J=null,q=null,Se=null,Ie=null,Qe=null;return{setTest:function(qe){y||(qe?Y(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(qe){te!==qe&&!y&&(e.stencilMask(qe),te=qe)},setFunc:function(qe,It,Lt){(ae!==qe||_e!==It||J!==Lt)&&(e.stencilFunc(qe,It,Lt),ae=qe,_e=It,J=Lt)},setOp:function(qe,It,Lt){(q!==qe||Se!==It||Ie!==Lt)&&(e.stencilOp(qe,It,Lt),q=qe,Se=It,Ie=Lt)},setLocked:function(qe){y=qe},setClear:function(qe){Qe!==qe&&(e.clearStencil(qe),Qe=qe)},reset:function(){y=!1,te=null,ae=null,_e=null,J=null,q=null,Se=null,Ie=null,Qe=null}}}const a=new t,l=new i,s=new r,h=new WeakMap,p=new WeakMap;let g={},E={},u=new WeakMap,v=[],x=null,d=!1,c=null,o=null,R=null,T=null,S=null,b=null,C=null,P=new pe(0,0,0),U=0,M=!1,m=null,w=null,V=null,z=null,G=null;const Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ne=0;const N=e.getParameter(e.VERSION);N.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(N)[1]),H=ne>=1):N.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),H=ne>=2);let re=null,fe={};const he=e.getParameter(e.SCISSOR_BOX),Ue=e.getParameter(e.VIEWPORT),De=new St().fromArray(he),ye=new St().fromArray(Ue);function k(y,te,ae,_e){const J=new Uint8Array(4),q=e.createTexture();e.bindTexture(y,q),e.texParameteri(y,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(y,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<ae;Se++)y===e.TEXTURE_3D||y===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,_e,0,e.RGBA,e.UNSIGNED_BYTE,J):e.texImage2D(te+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,J);return q}const K={};K[e.TEXTURE_2D]=k(e.TEXTURE_2D,e.TEXTURE_2D,1),K[e.TEXTURE_CUBE_MAP]=k(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[e.TEXTURE_2D_ARRAY]=k(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),K[e.TEXTURE_3D]=k(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),s.setClear(0),Y(e.DEPTH_TEST),l.setFunc(zn),Ve(!1),xe(vr),Y(e.CULL_FACE),Be(Jt);function Y(y){g[y]!==!0&&(e.enable(y),g[y]=!0)}function oe(y){g[y]!==!1&&(e.disable(y),g[y]=!1)}function Q(y,te){return E[y]!==te?(e.bindFramebuffer(y,te),E[y]=te,y===e.DRAW_FRAMEBUFFER&&(E[e.FRAMEBUFFER]=te),y===e.FRAMEBUFFER&&(E[e.DRAW_FRAMEBUFFER]=te),!0):!1}function se(y,te){let ae=v,_e=!1;if(y){ae=u.get(te),ae===void 0&&(ae=[],u.set(te,ae));const J=y.textures;if(ae.length!==J.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let q=0,Se=J.length;q<Se;q++)ae[q]=e.COLOR_ATTACHMENT0+q;ae.length=J.length,_e=!0}}else ae[0]!==e.BACK&&(ae[0]=e.BACK,_e=!0);_e&&e.drawBuffers(ae)}function Xe(y){return x!==y?(e.useProgram(y),x=y,!0):!1}const Fe={[_n]:e.FUNC_ADD,[Za]:e.FUNC_SUBTRACT,[Ka]:e.FUNC_REVERSE_SUBTRACT};Fe[os]=e.MIN,Fe[ss]=e.MAX;const L={[fo]:e.ZERO,[lo]:e.ONE,[co]:e.SRC_COLOR,[so]:e.SRC_ALPHA,[oo]:e.SRC_ALPHA_SATURATE,[ao]:e.DST_COLOR,[ro]:e.DST_ALPHA,[io]:e.ONE_MINUS_SRC_COLOR,[no]:e.ONE_MINUS_SRC_ALPHA,[to]:e.ONE_MINUS_DST_COLOR,[eo]:e.ONE_MINUS_DST_ALPHA,[ja]:e.CONSTANT_COLOR,[Ja]:e.ONE_MINUS_CONSTANT_COLOR,[Qa]:e.CONSTANT_ALPHA,[$a]:e.ONE_MINUS_CONSTANT_ALPHA};function Be(y,te,ae,_e,J,q,Se,Ie,Qe,qe){if(y===Jt){d===!0&&(oe(e.BLEND),d=!1);return}if(d===!1&&(Y(e.BLEND),d=!0),y!==Fo){if(y!==c||qe!==M){if((o!==_n||S!==_n)&&(e.blendEquation(e.FUNC_ADD),o=_n,S=_n),qe)switch(y){case Hn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Mr:e.blendFunc(e.ONE,e.ONE);break;case Er:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Sr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}else switch(y){case Hn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Mr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Er:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}R=null,T=null,b=null,C=null,P.set(0,0,0),U=0,c=y,M=qe}return}J=J||te,q=q||ae,Se=Se||_e,(te!==o||J!==S)&&(e.blendEquationSeparate(Fe[te],Fe[J]),o=te,S=J),(ae!==R||_e!==T||q!==b||Se!==C)&&(e.blendFuncSeparate(L[ae],L[_e],L[q],L[Se]),R=ae,T=_e,b=q,C=Se),(Ie.equals(P)===!1||Qe!==U)&&(e.blendColor(Ie.r,Ie.g,Ie.b,Qe),P.copy(Ie),U=Qe),c=y,M=!1}function Ee(y,te){y.side===_t?oe(e.CULL_FACE):Y(e.CULL_FACE);let ae=y.side===Rt;te&&(ae=!ae),Ve(ae),y.blending===Hn&&y.transparent===!1?Be(Jt):Be(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),l.setFunc(y.depthFunc),l.setTest(y.depthTest),l.setMask(y.depthWrite),a.setMask(y.colorWrite);const _e=y.stencilWrite;s.setTest(_e),_e&&(s.setMask(y.stencilWriteMask),s.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),s.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),ge(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?Y(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(y){m!==y&&(y?e.frontFace(e.CW):e.frontFace(e.CCW),m=y)}function xe(y){y!==No?(Y(e.CULL_FACE),y!==w&&(y===vr?e.cullFace(e.BACK):y===Oo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):oe(e.CULL_FACE),w=y}function Ze(y){y!==V&&(H&&e.lineWidth(y),V=y)}function ge(y,te,ae){y?(Y(e.POLYGON_OFFSET_FILL),(z!==te||G!==ae)&&(e.polygonOffset(te,ae),z=te,G=ae)):oe(e.POLYGON_OFFSET_FILL)}function Ge(y){y?Y(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function ft(y){y===void 0&&(y=e.TEXTURE0+Z-1),re!==y&&(e.activeTexture(y),re=y)}function rt(y,te,ae){ae===void 0&&(re===null?ae=e.TEXTURE0+Z-1:ae=re);let _e=fe[ae];_e===void 0&&(_e={type:void 0,texture:void 0},fe[ae]=_e),(_e.type!==y||_e.texture!==te)&&(re!==ae&&(e.activeTexture(ae),re=ae),e.bindTexture(y,te||K[y]),_e.type=y,_e.texture=te)}function A(){const y=fe[re];y!==void 0&&y.type!==void 0&&(e.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)}function f(){try{e.compressedTexImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function O(){try{e.compressedTexImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function X(){try{e.texSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function $(){try{e.texSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function W(){try{e.compressedTexSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Re(){try{e.compressedTexSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function ie(){try{e.texStorage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Me(){try{e.texStorage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Te(){try{e.texImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function ee(){try{e.texImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function ue(y){De.equals(y)===!1&&(e.scissor(y.x,y.y,y.z,y.w),De.copy(y))}function Pe(y){ye.equals(y)===!1&&(e.viewport(y.x,y.y,y.z,y.w),ye.copy(y))}function Ae(y,te){let ae=p.get(te);ae===void 0&&(ae=new WeakMap,p.set(te,ae));let _e=ae.get(y);_e===void 0&&(_e=e.getUniformBlockIndex(te,y.name),ae.set(y,_e))}function le(y,te){const _e=p.get(te).get(y);h.get(te)!==_e&&(e.uniformBlockBinding(te,_e,y.__bindingPointIndex),h.set(te,_e))}function Oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),l.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),g={},re=null,fe={},E={},u=new WeakMap,v=[],x=null,d=!1,c=null,o=null,R=null,T=null,S=null,b=null,C=null,P=new pe(0,0,0),U=0,M=!1,m=null,w=null,V=null,z=null,G=null,De.set(0,0,e.canvas.width,e.canvas.height),ye.set(0,0,e.canvas.width,e.canvas.height),a.reset(),l.reset(),s.reset()}return{buffers:{color:a,depth:l,stencil:s},enable:Y,disable:oe,bindFramebuffer:Q,drawBuffers:se,useProgram:Xe,setBlending:Be,setMaterial:Ee,setFlipSided:Ve,setCullFace:xe,setLineWidth:Ze,setPolygonOffset:ge,setScissorTest:Ge,activeTexture:ft,bindTexture:rt,unbindTexture:A,compressedTexImage2D:f,compressedTexImage3D:O,texImage2D:Te,texImage3D:ee,updateUBOMapping:Ae,uniformBlockBinding:le,texStorage2D:ie,texStorage3D:Me,texSubImage2D:X,texSubImage3D:$,compressedTexSubImage2D:W,compressedTexSubImage3D:Re,scissor:ue,viewport:Pe,reset:Oe}}function au(e,n,t,i,r,a,l){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new dt,g=new WeakMap;let E;const u=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,f){return v?new OffscreenCanvas(A,f):ns("canvas")}function d(A,f,O){let X=1;const $=rt(A);if(($.width>O||$.height>O)&&(X=O/Math.max($.width,$.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const W=Math.floor(X*$.width),Re=Math.floor(X*$.height);E===void 0&&(E=x(W,Re));const ie=f?x(W,Re):E;return ie.width=W,ie.height=Re,ie.getContext("2d").drawImage(A,0,0,W,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+W+"x"+Re+")."),ie}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function c(A){return A.generateMipmaps}function o(A){e.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?e.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(A,f,O,X,$=!1){if(A!==null){if(e[A]!==void 0)return e[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=f;if(f===e.RED&&(O===e.FLOAT&&(W=e.R32F),O===e.HALF_FLOAT&&(W=e.R16F),O===e.UNSIGNED_BYTE&&(W=e.R8)),f===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&(W=e.R8UI),O===e.UNSIGNED_SHORT&&(W=e.R16UI),O===e.UNSIGNED_INT&&(W=e.R32UI),O===e.BYTE&&(W=e.R8I),O===e.SHORT&&(W=e.R16I),O===e.INT&&(W=e.R32I)),f===e.RG&&(O===e.FLOAT&&(W=e.RG32F),O===e.HALF_FLOAT&&(W=e.RG16F),O===e.UNSIGNED_BYTE&&(W=e.RG8)),f===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&(W=e.RG8UI),O===e.UNSIGNED_SHORT&&(W=e.RG16UI),O===e.UNSIGNED_INT&&(W=e.RG32UI),O===e.BYTE&&(W=e.RG8I),O===e.SHORT&&(W=e.RG16I),O===e.INT&&(W=e.RG32I)),f===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&(W=e.RGB8UI),O===e.UNSIGNED_SHORT&&(W=e.RGB16UI),O===e.UNSIGNED_INT&&(W=e.RGB32UI),O===e.BYTE&&(W=e.RGB8I),O===e.SHORT&&(W=e.RGB16I),O===e.INT&&(W=e.RGB32I)),f===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&(W=e.RGBA8UI),O===e.UNSIGNED_SHORT&&(W=e.RGBA16UI),O===e.UNSIGNED_INT&&(W=e.RGBA32UI),O===e.BYTE&&(W=e.RGBA8I),O===e.SHORT&&(W=e.RGBA16I),O===e.INT&&(W=e.RGBA32I)),f===e.RGB&&O===e.UNSIGNED_INT_5_9_9_9_REV&&(W=e.RGB9_E5),f===e.RGBA){const Re=$?Ma:ot.getTransfer(X);O===e.FLOAT&&(W=e.RGBA32F),O===e.HALF_FLOAT&&(W=e.RGBA16F),O===e.UNSIGNED_BYTE&&(W=Re===je?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT_4_4_4_4&&(W=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&(W=e.RGB5_A1)}return(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)&&n.get("EXT_color_buffer_float"),W}function S(A,f){let O;return A?f===null||f===An||f===Tn?O=e.DEPTH24_STENCIL8:f===$t?O=e.DEPTH32F_STENCIL8:f===Wn&&(O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):f===null||f===An||f===Tn?O=e.DEPTH_COMPONENT24:f===$t?O=e.DEPTH_COMPONENT32F:f===Wn&&(O=e.DEPTH_COMPONENT16),O}function b(A,f){return c(A)===!0||A.isFramebufferTexture&&A.minFilter!==Mn&&A.minFilter!==cn?Math.log2(Math.max(f.width,f.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?f.mipmaps.length:1}function C(A){const f=A.target;f.removeEventListener("dispose",C),U(f),f.isVideoTexture&&g.delete(f)}function P(A){const f=A.target;f.removeEventListener("dispose",P),m(f)}function U(A){const f=i.get(A);if(f.__webglInit===void 0)return;const O=A.source,X=u.get(O);if(X){const $=X[f.__cacheKey];$.usedTimes--,$.usedTimes===0&&M(A),Object.keys(X).length===0&&u.delete(O)}i.remove(A)}function M(A){const f=i.get(A);e.deleteTexture(f.__webglTexture);const O=A.source,X=u.get(O);delete X[f.__cacheKey],l.memory.textures--}function m(A){const f=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(f.__webglFramebuffer[X]))for(let $=0;$<f.__webglFramebuffer[X].length;$++)e.deleteFramebuffer(f.__webglFramebuffer[X][$]);else e.deleteFramebuffer(f.__webglFramebuffer[X]);f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer[X])}else{if(Array.isArray(f.__webglFramebuffer))for(let X=0;X<f.__webglFramebuffer.length;X++)e.deleteFramebuffer(f.__webglFramebuffer[X]);else e.deleteFramebuffer(f.__webglFramebuffer);if(f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer),f.__webglMultisampledFramebuffer&&e.deleteFramebuffer(f.__webglMultisampledFramebuffer),f.__webglColorRenderbuffer)for(let X=0;X<f.__webglColorRenderbuffer.length;X++)f.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(f.__webglColorRenderbuffer[X]);f.__webglDepthRenderbuffer&&e.deleteRenderbuffer(f.__webglDepthRenderbuffer)}const O=A.textures;for(let X=0,$=O.length;X<$;X++){const W=i.get(O[X]);W.__webglTexture&&(e.deleteTexture(W.__webglTexture),l.memory.textures--),i.remove(O[X])}i.remove(A)}let w=0;function V(){w=0}function z(){const A=w;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),w+=1,A}function G(A){const f=[];return f.push(A.wrapS),f.push(A.wrapT),f.push(A.wrapR||0),f.push(A.magFilter),f.push(A.minFilter),f.push(A.anisotropy),f.push(A.internalFormat),f.push(A.format),f.push(A.type),f.push(A.generateMipmaps),f.push(A.premultiplyAlpha),f.push(A.flipY),f.push(A.unpackAlignment),f.push(A.colorSpace),f.join()}function Z(A,f){const O=i.get(A);if(A.isVideoTexture&&Ge(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,A,f);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+f)}function H(A,f){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){K(O,A,f);return}t.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+f)}function ne(A,f){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){K(O,A,f);return}t.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+f)}function N(A,f){const O=i.get(A);if(A.version>0&&O.__version!==A.version){Y(O,A,f);return}t.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+f)}const re={[ho]:e.REPEAT,[po]:e.CLAMP_TO_EDGE,[uo]:e.MIRRORED_REPEAT},fe={[Mn]:e.NEAREST,[mo]:e.NEAREST_MIPMAP_NEAREST,[Ln]:e.NEAREST_MIPMAP_LINEAR,[cn]:e.LINEAR,[ti]:e.LINEAR_MIPMAP_NEAREST,[vn]:e.LINEAR_MIPMAP_LINEAR},he={[xo]:e.NEVER,[Mo]:e.ALWAYS,[Eo]:e.LESS,[la]:e.LEQUAL,[So]:e.EQUAL,[vo]:e.GEQUAL,[go]:e.GREATER,[_o]:e.NOTEQUAL};function Ue(A,f){if(f.type===$t&&n.has("OES_texture_float_linear")===!1&&(f.magFilter===cn||f.magFilter===ti||f.magFilter===Ln||f.magFilter===vn||f.minFilter===cn||f.minFilter===ti||f.minFilter===Ln||f.minFilter===vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(A,e.TEXTURE_WRAP_S,re[f.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,re[f.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,re[f.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,fe[f.magFilter]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,fe[f.minFilter]),f.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,he[f.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(f.magFilter===Mn||f.minFilter!==Ln&&f.minFilter!==vn||f.type===$t&&n.has("OES_texture_float_linear")===!1)return;if(f.anisotropy>1||i.get(f).__currentAnisotropy){const O=n.get("EXT_texture_filter_anisotropic");e.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,r.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy}}}function De(A,f){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,f.addEventListener("dispose",C));const X=f.source;let $=u.get(X);$===void 0&&($={},u.set(X,$));const W=G(f);if(W!==A.__cacheKey){$[W]===void 0&&($[W]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,O=!0),$[W].usedTimes++;const Re=$[A.__cacheKey];Re!==void 0&&($[A.__cacheKey].usedTimes--,Re.usedTimes===0&&M(f)),A.__cacheKey=W,A.__webglTexture=$[W].texture}return O}function ye(A,f,O){return Math.floor(Math.floor(A/O)/f)}function k(A,f,O,X){const W=A.updateRanges;if(W.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,f.width,f.height,O,X,f.data);else{W.sort((ee,ue)=>ee.start-ue.start);let Re=0;for(let ee=1;ee<W.length;ee++){const ue=W[Re],Pe=W[ee],Ae=ue.start+ue.count,le=ye(Pe.start,f.width,4),Oe=ye(ue.start,f.width,4);Pe.start<=Ae+1&&le===Oe&&ye(Pe.start+Pe.count-1,f.width,4)===le?ue.count=Math.max(ue.count,Pe.start+Pe.count-ue.start):(++Re,W[Re]=Pe)}W.length=Re+1;const ie=e.getParameter(e.UNPACK_ROW_LENGTH),Me=e.getParameter(e.UNPACK_SKIP_PIXELS),Te=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,f.width);for(let ee=0,ue=W.length;ee<ue;ee++){const Pe=W[ee],Ae=Math.floor(Pe.start/4),le=Math.ceil(Pe.count/4),Oe=Ae%f.width,y=Math.floor(Ae/f.width),te=le,ae=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Oe),e.pixelStorei(e.UNPACK_SKIP_ROWS,y),t.texSubImage2D(e.TEXTURE_2D,0,Oe,y,te,ae,O,X,f.data)}A.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ie),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),e.pixelStorei(e.UNPACK_SKIP_ROWS,Te)}}function K(A,f,O){let X=e.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(X=e.TEXTURE_2D_ARRAY),f.isData3DTexture&&(X=e.TEXTURE_3D);const $=De(A,f),W=f.source;t.bindTexture(X,A.__webglTexture,e.TEXTURE0+O);const Re=i.get(W);if(W.version!==Re.__version||$===!0){t.activeTexture(e.TEXTURE0+O);const ie=ot.getPrimaries(ot.workingColorSpace),Me=f.colorSpace===on?null:ot.getPrimaries(f.colorSpace),Te=f.colorSpace===on||ie===Me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ee=d(f.image,!1,r.maxTextureSize);ee=ft(f,ee);const ue=a.convert(f.format,f.colorSpace),Pe=a.convert(f.type);let Ae=T(f.internalFormat,ue,Pe,f.colorSpace,f.isVideoTexture);Ue(X,f);let le;const Oe=f.mipmaps,y=f.isVideoTexture!==!0,te=Re.__version===void 0||$===!0,ae=W.dataReady,_e=b(f,ee);if(f.isDepthTexture)Ae=S(f.format===kn,f.type),te&&(y?t.texStorage2D(e.TEXTURE_2D,1,Ae,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,Ae,ee.width,ee.height,0,ue,Pe,null));else if(f.isDataTexture)if(Oe.length>0){y&&te&&t.texStorage2D(e.TEXTURE_2D,_e,Ae,Oe[0].width,Oe[0].height);for(let J=0,q=Oe.length;J<q;J++)le=Oe[J],y?ae&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,le.width,le.height,ue,Pe,le.data):t.texImage2D(e.TEXTURE_2D,J,Ae,le.width,le.height,0,ue,Pe,le.data);f.generateMipmaps=!1}else y?(te&&t.texStorage2D(e.TEXTURE_2D,_e,Ae,ee.width,ee.height),ae&&k(f,ee,ue,Pe)):t.texImage2D(e.TEXTURE_2D,0,Ae,ee.width,ee.height,0,ue,Pe,ee.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){y&&te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Ae,Oe[0].width,Oe[0].height,ee.depth);for(let J=0,q=Oe.length;J<q;J++)if(le=Oe[J],f.format!==Ot)if(ue!==null)if(y){if(ae)if(f.layerUpdates.size>0){const Se=Tr(le.width,le.height,f.format,f.type);for(const Ie of f.layerUpdates){const Qe=le.data.subarray(Ie*Se/le.data.BYTES_PER_ELEMENT,(Ie+1)*Se/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,Ie,le.width,le.height,1,ue,Qe)}f.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,le.width,le.height,ee.depth,ue,le.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,Ae,le.width,le.height,ee.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else y?ae&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,le.width,le.height,ee.depth,ue,Pe,le.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,Ae,le.width,le.height,ee.depth,0,ue,Pe,le.data)}else{y&&te&&t.texStorage2D(e.TEXTURE_2D,_e,Ae,Oe[0].width,Oe[0].height);for(let J=0,q=Oe.length;J<q;J++)le=Oe[J],f.format!==Ot?ue!==null?y?ae&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,le.width,le.height,ue,le.data):t.compressedTexImage2D(e.TEXTURE_2D,J,Ae,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):y?ae&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,le.width,le.height,ue,Pe,le.data):t.texImage2D(e.TEXTURE_2D,J,Ae,le.width,le.height,0,ue,Pe,le.data)}else if(f.isDataArrayTexture)if(y){if(te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Ae,ee.width,ee.height,ee.depth),ae)if(f.layerUpdates.size>0){const J=Tr(ee.width,ee.height,f.format,f.type);for(const q of f.layerUpdates){const Se=ee.data.subarray(q*J/ee.data.BYTES_PER_ELEMENT,(q+1)*J/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,q,ee.width,ee.height,1,ue,Pe,Se)}f.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,Pe,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Ae,ee.width,ee.height,ee.depth,0,ue,Pe,ee.data);else if(f.isData3DTexture)y?(te&&t.texStorage3D(e.TEXTURE_3D,_e,Ae,ee.width,ee.height,ee.depth),ae&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,Pe,ee.data)):t.texImage3D(e.TEXTURE_3D,0,Ae,ee.width,ee.height,ee.depth,0,ue,Pe,ee.data);else if(f.isFramebufferTexture){if(te)if(y)t.texStorage2D(e.TEXTURE_2D,_e,Ae,ee.width,ee.height);else{let J=ee.width,q=ee.height;for(let Se=0;Se<_e;Se++)t.texImage2D(e.TEXTURE_2D,Se,Ae,J,q,0,ue,Pe,null),J>>=1,q>>=1}}else if(Oe.length>0){if(y&&te){const J=rt(Oe[0]);t.texStorage2D(e.TEXTURE_2D,_e,Ae,J.width,J.height)}for(let J=0,q=Oe.length;J<q;J++)le=Oe[J],y?ae&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,ue,Pe,le):t.texImage2D(e.TEXTURE_2D,J,Ae,ue,Pe,le);f.generateMipmaps=!1}else if(y){if(te){const J=rt(ee);t.texStorage2D(e.TEXTURE_2D,_e,Ae,J.width,J.height)}ae&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Pe,ee)}else t.texImage2D(e.TEXTURE_2D,0,Ae,ue,Pe,ee);c(f)&&o(X),Re.__version=W.version,f.onUpdate&&f.onUpdate(f)}A.__version=f.version}function Y(A,f,O){if(f.image.length!==6)return;const X=De(A,f),$=f.source;t.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+O);const W=i.get($);if($.version!==W.__version||X===!0){t.activeTexture(e.TEXTURE0+O);const Re=ot.getPrimaries(ot.workingColorSpace),ie=f.colorSpace===on?null:ot.getPrimaries(f.colorSpace),Me=f.colorSpace===on||Re===ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Te=f.isCompressedTexture||f.image[0].isCompressedTexture,ee=f.image[0]&&f.image[0].isDataTexture,ue=[];for(let q=0;q<6;q++)!Te&&!ee?ue[q]=d(f.image[q],!0,r.maxCubemapSize):ue[q]=ee?f.image[q].image:f.image[q],ue[q]=ft(f,ue[q]);const Pe=ue[0],Ae=a.convert(f.format,f.colorSpace),le=a.convert(f.type),Oe=T(f.internalFormat,Ae,le,f.colorSpace),y=f.isVideoTexture!==!0,te=W.__version===void 0||X===!0,ae=$.dataReady;let _e=b(f,Pe);Ue(e.TEXTURE_CUBE_MAP,f);let J;if(Te){y&&te&&t.texStorage2D(e.TEXTURE_CUBE_MAP,_e,Oe,Pe.width,Pe.height);for(let q=0;q<6;q++){J=ue[q].mipmaps;for(let Se=0;Se<J.length;Se++){const Ie=J[Se];f.format!==Ot?Ae!==null?y?ae&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se,0,0,Ie.width,Ie.height,Ae,Ie.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se,Oe,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):y?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se,0,0,Ie.width,Ie.height,Ae,le,Ie.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se,Oe,Ie.width,Ie.height,0,Ae,le,Ie.data)}}}else{if(J=f.mipmaps,y&&te){J.length>0&&_e++;const q=rt(ue[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,_e,Oe,q.width,q.height)}for(let q=0;q<6;q++)if(ee){y?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ue[q].width,ue[q].height,Ae,le,ue[q].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Oe,ue[q].width,ue[q].height,0,Ae,le,ue[q].data);for(let Se=0;Se<J.length;Se++){const Qe=J[Se].image[q].image;y?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se+1,0,0,Qe.width,Qe.height,Ae,le,Qe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se+1,Oe,Qe.width,Qe.height,0,Ae,le,Qe.data)}}else{y?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Ae,le,ue[q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Oe,Ae,le,ue[q]);for(let Se=0;Se<J.length;Se++){const Ie=J[Se];y?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se+1,0,0,Ae,le,Ie.image[q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se+1,Oe,Ae,le,Ie.image[q])}}}c(f)&&o(e.TEXTURE_CUBE_MAP),W.__version=$.version,f.onUpdate&&f.onUpdate(f)}A.__version=f.version}function oe(A,f,O,X,$,W){const Re=a.convert(O.format,O.colorSpace),ie=a.convert(O.type),Me=T(O.internalFormat,Re,ie,O.colorSpace),Te=i.get(f),ee=i.get(O);if(ee.__renderTarget=f,!Te.__hasExternalTextures){const ue=Math.max(1,f.width>>W),Pe=Math.max(1,f.height>>W);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?t.texImage3D($,W,Me,ue,Pe,f.depth,0,Re,ie,null):t.texImage2D($,W,Me,ue,Pe,0,Re,ie,null)}t.bindFramebuffer(e.FRAMEBUFFER,A),ge(f)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,X,$,ee.__webglTexture,0,Ze(f)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,X,$,ee.__webglTexture,W),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Q(A,f,O){if(e.bindRenderbuffer(e.RENDERBUFFER,A),f.depthBuffer){const X=f.depthTexture,$=X&&X.isDepthTexture?X.type:null,W=S(f.stencilBuffer,$),Re=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=Ze(f);ge(f)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ie,W,f.width,f.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,W,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,W,f.width,f.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Re,e.RENDERBUFFER,A)}else{const X=f.textures;for(let $=0;$<X.length;$++){const W=X[$],Re=a.convert(W.format,W.colorSpace),ie=a.convert(W.type),Me=T(W.internalFormat,Re,ie,W.colorSpace),Te=Ze(f);O&&ge(f)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te,Me,f.width,f.height):ge(f)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te,Me,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,Me,f.width,f.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(A,f){if(f&&f.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,A),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(f.depthTexture);X.__renderTarget=f,(!X.__webglTexture||f.depthTexture.image.width!==f.width||f.depthTexture.image.height!==f.height)&&(f.depthTexture.image.width=f.width,f.depthTexture.image.height=f.height,f.depthTexture.needsUpdate=!0),Z(f.depthTexture,0);const $=X.__webglTexture,W=Ze(f);if(f.depthTexture.format===Di)ge(f)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0,W):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0);else if(f.depthTexture.format===kn)ge(f)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0,W):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Xe(A){const f=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(f.__boundDepthTexture!==A.depthTexture){const X=A.depthTexture;if(f.__depthDisposeCallback&&f.__depthDisposeCallback(),X){const $=()=>{delete f.__boundDepthTexture,delete f.__depthDisposeCallback,X.removeEventListener("dispose",$)};X.addEventListener("dispose",$),f.__depthDisposeCallback=$}f.__boundDepthTexture=X}if(A.depthTexture&&!f.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const X=A.texture.mipmaps;X&&X.length>0?se(f.__webglFramebuffer[0],A):se(f.__webglFramebuffer,A)}else if(O){f.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[X]),f.__webglDepthbuffer[X]===void 0)f.__webglDepthbuffer[X]=e.createRenderbuffer(),Q(f.__webglDepthbuffer[X],A,!1);else{const $=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=f.__webglDepthbuffer[X];e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,W)}}else{const X=A.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer===void 0)f.__webglDepthbuffer=e.createRenderbuffer(),Q(f.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=f.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,W)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Fe(A,f,O){const X=i.get(A);f!==void 0&&oe(X.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&Xe(A)}function L(A){const f=A.texture,O=i.get(A),X=i.get(f);A.addEventListener("dispose",P);const $=A.textures,W=A.isWebGLCubeRenderTarget===!0,Re=$.length>1;if(Re||(X.__webglTexture===void 0&&(X.__webglTexture=e.createTexture()),X.__version=f.version,l.memory.textures++),W){O.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(f.mipmaps&&f.mipmaps.length>0){O.__webglFramebuffer[ie]=[];for(let Me=0;Me<f.mipmaps.length;Me++)O.__webglFramebuffer[ie][Me]=e.createFramebuffer()}else O.__webglFramebuffer[ie]=e.createFramebuffer()}else{if(f.mipmaps&&f.mipmaps.length>0){O.__webglFramebuffer=[];for(let ie=0;ie<f.mipmaps.length;ie++)O.__webglFramebuffer[ie]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(Re)for(let ie=0,Me=$.length;ie<Me;ie++){const Te=i.get($[ie]);Te.__webglTexture===void 0&&(Te.__webglTexture=e.createTexture(),l.memory.textures++)}if(A.samples>0&&ge(A)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ie=0;ie<$.length;ie++){const Me=$[ie];O.__webglColorRenderbuffer[ie]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[ie]);const Te=a.convert(Me.format,Me.colorSpace),ee=a.convert(Me.type),ue=T(Me.internalFormat,Te,ee,Me.colorSpace,A.isXRRenderTarget===!0),Pe=Ze(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe,ue,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,O.__webglColorRenderbuffer[ie])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),Q(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(W){t.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture),Ue(e.TEXTURE_CUBE_MAP,f);for(let ie=0;ie<6;ie++)if(f.mipmaps&&f.mipmaps.length>0)for(let Me=0;Me<f.mipmaps.length;Me++)oe(O.__webglFramebuffer[ie][Me],A,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Me);else oe(O.__webglFramebuffer[ie],A,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);c(f)&&o(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ie=0,Me=$.length;ie<Me;ie++){const Te=$[ie],ee=i.get(Te);let ue=e.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ue,ee.__webglTexture),Ue(ue,Te),oe(O.__webglFramebuffer,A,Te,e.COLOR_ATTACHMENT0+ie,ue,0),c(Te)&&o(ue)}t.unbindTexture()}else{let ie=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ie=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ie,X.__webglTexture),Ue(ie,f),f.mipmaps&&f.mipmaps.length>0)for(let Me=0;Me<f.mipmaps.length;Me++)oe(O.__webglFramebuffer[Me],A,f,e.COLOR_ATTACHMENT0,ie,Me);else oe(O.__webglFramebuffer,A,f,e.COLOR_ATTACHMENT0,ie,0);c(f)&&o(ie),t.unbindTexture()}A.depthBuffer&&Xe(A)}function Be(A){const f=A.textures;for(let O=0,X=f.length;O<X;O++){const $=f[O];if(c($)){const W=R(A),Re=i.get($).__webglTexture;t.bindTexture(W,Re),o(W),t.unbindTexture()}}}const Ee=[],Ve=[];function xe(A){if(A.samples>0){if(ge(A)===!1){const f=A.textures,O=A.width,X=A.height;let $=e.COLOR_BUFFER_BIT;const W=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Re=i.get(A),ie=f.length>1;if(ie)for(let Te=0;Te<f.length;Te++)t.bindFramebuffer(e.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Me=A.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Te=0;Te<f.length;Te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),ie){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);const ee=i.get(f[Te]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0)}e.blitFramebuffer(0,0,O,X,0,0,O,X,$,e.NEAREST),h===!0&&(Ee.length=0,Ve.length=0,Ee.push(e.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ee.push(W),Ve.push(W),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ve)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ie)for(let Te=0;Te<f.length;Te++){t.bindFramebuffer(e.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);const ee=i.get(f[Te]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,ee,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&h){const f=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[f])}}}function Ze(A){return Math.min(r.maxSamples,A.samples)}function ge(A){const f=i.get(A);return A.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function Ge(A){const f=l.render.frame;g.get(A)!==f&&(g.set(A,f),A.update())}function ft(A,f){const O=A.colorSpace,X=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Kn&&O!==on&&(ot.getTransfer(O)===je?(X!==Ot||$!==tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),f}function rt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(p.width=A.naturalWidth||A.width,p.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(p.width=A.displayWidth,p.height=A.displayHeight):(p.width=A.width,p.height=A.height),p}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=ne,this.setTextureCube=N,this.rebindTextures=Fe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ge}function ou(e,n){function t(i,r=on){let a;const l=ot.getTransfer(r);if(i===tn)return e.UNSIGNED_BYTE;if(i===da)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ua)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Co)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===wo)return e.BYTE;if(i===Po)return e.SHORT;if(i===Wn)return e.UNSIGNED_SHORT;if(i===pa)return e.INT;if(i===An)return e.UNSIGNED_INT;if(i===$t)return e.FLOAT;if(i===Yn)return e.HALF_FLOAT;if(i===Lo)return e.ALPHA;if(i===yo)return e.RGB;if(i===Ot)return e.RGBA;if(i===Di)return e.DEPTH_COMPONENT;if(i===kn)return e.DEPTH_STENCIL;if(i===Uo)return e.RED;if(i===ha)return e.RED_INTEGER;if(i===Do)return e.RG;if(i===ma)return e.RG_INTEGER;if(i===_a)return e.RGBA_INTEGER;if(i===ni||i===ii||i===ri||i===ai)if(l===je)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ni)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ii)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ri)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ai)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ni)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ii)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ri)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ai)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qi||i===Yi||i===Ki||i===Zi)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===qi)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yi)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ki)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zi)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$i||i===Qi||i===Ji)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===$i||i===Qi)return l===je?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ji)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ji||i===er||i===tr||i===nr||i===ir||i===rr||i===ar||i===or||i===sr||i===cr||i===lr||i===fr||i===dr||i===ur)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ji)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===er)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tr)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nr)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ir)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rr)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ar)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===or)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sr)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cr)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lr)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fr)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dr)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ur)return l===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oi||i===pr||i===hr)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===oi)return l===je?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Io||i===mr||i===_r||i===gr)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===oi)return a.COMPRESSED_RED_RGTC1_EXT;if(i===mr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_r)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}class Ua extends Ea{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}}const su=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class lu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ua(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Dt({vertexShader:su,fragmentShader:cu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fu extends Xa{constructor(n,t){super();const i=this;let r=null,a=1,l=null,s="local-floor",h=1,p=null,g=null,E=null,u=null,v=null,x=null;const d=new lu,c={},o=t.getContextAttributes();let R=null,T=null;const S=[],b=[],C=new dt;let P=null;const U=new En;U.viewport=new St;const M=new En;M.viewport=new St;const m=[U,M],w=new qa;let V=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=S[k];return K===void 0&&(K=new ei,S[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=S[k];return K===void 0&&(K=new ei,S[k]=K),K.getGripSpace()},this.getHand=function(k){let K=S[k];return K===void 0&&(K=new ei,S[k]=K),K.getHandSpace()};function G(k){const K=b.indexOf(k.inputSource);if(K===-1)return;const Y=S[K];Y!==void 0&&(Y.update(k.inputSource,k.frame,p||l),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function Z(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",H);for(let k=0;k<S.length;k++){const K=b[k];K!==null&&(b[k]=null,S[k].disconnect(K))}V=null,z=null,d.reset();for(const k in c)delete c[k];n.setRenderTarget(R),v=null,u=null,E=null,r=null,T=null,ye.stop(),i.isPresenting=!1,n.setPixelRatio(P),n.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){s=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||l},this.setReferenceSpace=function(k){p=k},this.getBaseLayer=function(){return u!==null?u:v},this.getBinding=function(){return E},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(R=n.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",H),o.xrCompatible!==!0&&await t.makeXRCompatible(),P=n.getPixelRatio(),n.getSize(C),typeof XRWebGLBinding<"u"&&(E=new XRWebGLBinding(r,t)),E!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,oe=null,Q=null;o.depth&&(Q=o.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=o.stencil?kn:Di,oe=o.stencil?Tn:An);const se={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:a};u=E.createProjectionLayer(se),r.updateRenderState({layers:[u]}),n.setPixelRatio(1),n.setSize(u.textureWidth,u.textureHeight,!1),T=new un(u.textureWidth,u.textureHeight,{format:Ot,type:tn,depthTexture:new ca(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:o.stencil,colorSpace:n.outputColorSpace,samples:o.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Y={antialias:o.antialias,alpha:!0,depth:o.depth,stencil:o.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:v}),n.setPixelRatio(1),n.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new un(v.framebufferWidth,v.framebufferHeight,{format:Ot,type:tn,colorSpace:n.outputColorSpace,stencilBuffer:o.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(h),p=null,l=await r.requestReferenceSpace(s),ye.setContext(r),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function H(k){for(let K=0;K<k.removed.length;K++){const Y=k.removed[K],oe=b.indexOf(Y);oe>=0&&(b[oe]=null,S[oe].disconnect(Y))}for(let K=0;K<k.added.length;K++){const Y=k.added[K];let oe=b.indexOf(Y);if(oe===-1){for(let se=0;se<S.length;se++)if(se>=b.length){b.push(Y),oe=se;break}else if(b[se]===null){b[se]=Y,oe=se;break}if(oe===-1)break}const Q=S[oe];Q&&Q.connect(Y)}}const ne=new Ne,N=new Ne;function re(k,K,Y){ne.setFromMatrixPosition(K.matrixWorld),N.setFromMatrixPosition(Y.matrixWorld);const oe=ne.distanceTo(N),Q=K.projectionMatrix.elements,se=Y.projectionMatrix.elements,Xe=Q[14]/(Q[10]-1),Fe=Q[14]/(Q[10]+1),L=(Q[9]+1)/Q[5],Be=(Q[9]-1)/Q[5],Ee=(Q[8]-1)/Q[0],Ve=(se[8]+1)/se[0],xe=Xe*Ee,Ze=Xe*Ve,ge=oe/(-Ee+Ve),Ge=ge*-Ee;if(K.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ge),k.translateZ(ge),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Q[10]===-1)k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const ft=Xe+ge,rt=Fe+ge,A=xe-Ge,f=Ze+(oe-Ge),O=L*Fe/rt*ft,X=Be*Fe/rt*ft;k.projectionMatrix.makePerspective(A,f,O,X,ft,rt),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function fe(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let K=k.near,Y=k.far;d.texture!==null&&(d.depthNear>0&&(K=d.depthNear),d.depthFar>0&&(Y=d.depthFar)),w.near=M.near=U.near=K,w.far=M.far=U.far=Y,(V!==w.near||z!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),V=w.near,z=w.far),w.layers.mask=k.layers.mask|6,U.layers.mask=w.layers.mask&3,M.layers.mask=w.layers.mask&5;const oe=k.parent,Q=w.cameras;fe(w,oe);for(let se=0;se<Q.length;se++)fe(Q[se],oe);Q.length===2?re(w,U,M):w.projectionMatrix.copy(U.projectionMatrix),he(k,w,oe)};function he(k,K,Y){Y===null?k.matrix.copy(K.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(K.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ya*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&v===null))return h},this.setFoveation=function(k){h=k,u!==null&&(u.fixedFoveation=k),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=k)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(w)},this.getCameraTexture=function(k){return c[k]};let Ue=null;function De(k,K){if(g=K.getViewerPose(p||l),x=K,g!==null){const Y=g.views;v!==null&&(n.setRenderTargetFramebuffer(T,v.framebuffer),n.setRenderTarget(T));let oe=!1;Y.length!==w.cameras.length&&(w.cameras.length=0,oe=!0);for(let Fe=0;Fe<Y.length;Fe++){const L=Y[Fe];let Be=null;if(v!==null)Be=v.getViewport(L);else{const Ve=E.getViewSubImage(u,L);Be=Ve.viewport,Fe===0&&(n.setRenderTargetTextures(T,Ve.colorTexture,Ve.depthStencilTexture),n.setRenderTarget(T))}let Ee=m[Fe];Ee===void 0&&(Ee=new En,Ee.layers.enable(Fe),Ee.viewport=new St,m[Fe]=Ee),Ee.matrix.fromArray(L.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(L.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Be.x,Be.y,Be.width,Be.height),Fe===0&&(w.matrix.copy(Ee.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),oe===!0&&w.cameras.push(Ee)}const Q=r.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){const Fe=E.getDepthInformation(Y[0]);Fe&&Fe.isValid&&Fe.texture&&d.init(Fe,r.renderState)}if(Q&&Q.includes("camera-access")&&(n.state.unbindTexture(),E))for(let Fe=0;Fe<Y.length;Fe++){const L=Y[Fe].camera;if(L){let Be=c[L];Be||(Be=new Ua,c[L]=Be);const Ee=E.getCameraImage(L);Be.sourceTexture=Ee}}}for(let Y=0;Y<S.length;Y++){const oe=b[Y],Q=S[Y];oe!==null&&Q!==void 0&&Q.update(oe,K,p||l)}Ue&&Ue(k,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),x=null}const ye=new Ca;ye.setAnimationLoop(De),this.setAnimationLoop=function(k){Ue=k},this.dispose=function(){}}}const kt=new Sa,du=new dn;function uu(e,n){function t(c,o){c.matrixAutoUpdate===!0&&c.updateMatrix(),o.value.copy(c.matrix)}function i(c,o){o.color.getRGB(c.fogColor.value,va(e)),o.isFog?(c.fogNear.value=o.near,c.fogFar.value=o.far):o.isFogExp2&&(c.fogDensity.value=o.density)}function r(c,o,R,T,S){o.isMeshBasicMaterial||o.isMeshLambertMaterial?a(c,o):o.isMeshToonMaterial?(a(c,o),E(c,o)):o.isMeshPhongMaterial?(a(c,o),g(c,o)):o.isMeshStandardMaterial?(a(c,o),u(c,o),o.isMeshPhysicalMaterial&&v(c,o,S)):o.isMeshMatcapMaterial?(a(c,o),x(c,o)):o.isMeshDepthMaterial?a(c,o):o.isMeshDistanceMaterial?(a(c,o),d(c,o)):o.isMeshNormalMaterial?a(c,o):o.isLineBasicMaterial?(l(c,o),o.isLineDashedMaterial&&s(c,o)):o.isPointsMaterial?h(c,o,R,T):o.isSpriteMaterial?p(c,o):o.isShadowMaterial?(c.color.value.copy(o.color),c.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function a(c,o){c.opacity.value=o.opacity,o.color&&c.diffuse.value.copy(o.color),o.emissive&&c.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(c.map.value=o.map,t(o.map,c.mapTransform)),o.alphaMap&&(c.alphaMap.value=o.alphaMap,t(o.alphaMap,c.alphaMapTransform)),o.bumpMap&&(c.bumpMap.value=o.bumpMap,t(o.bumpMap,c.bumpMapTransform),c.bumpScale.value=o.bumpScale,o.side===Rt&&(c.bumpScale.value*=-1)),o.normalMap&&(c.normalMap.value=o.normalMap,t(o.normalMap,c.normalMapTransform),c.normalScale.value.copy(o.normalScale),o.side===Rt&&c.normalScale.value.negate()),o.displacementMap&&(c.displacementMap.value=o.displacementMap,t(o.displacementMap,c.displacementMapTransform),c.displacementScale.value=o.displacementScale,c.displacementBias.value=o.displacementBias),o.emissiveMap&&(c.emissiveMap.value=o.emissiveMap,t(o.emissiveMap,c.emissiveMapTransform)),o.specularMap&&(c.specularMap.value=o.specularMap,t(o.specularMap,c.specularMapTransform)),o.alphaTest>0&&(c.alphaTest.value=o.alphaTest);const R=n.get(o),T=R.envMap,S=R.envMapRotation;T&&(c.envMap.value=T,kt.copy(S),kt.x*=-1,kt.y*=-1,kt.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(kt.y*=-1,kt.z*=-1),c.envMapRotation.value.setFromMatrix4(du.makeRotationFromEuler(kt)),c.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,c.reflectivity.value=o.reflectivity,c.ior.value=o.ior,c.refractionRatio.value=o.refractionRatio),o.lightMap&&(c.lightMap.value=o.lightMap,c.lightMapIntensity.value=o.lightMapIntensity,t(o.lightMap,c.lightMapTransform)),o.aoMap&&(c.aoMap.value=o.aoMap,c.aoMapIntensity.value=o.aoMapIntensity,t(o.aoMap,c.aoMapTransform))}function l(c,o){c.diffuse.value.copy(o.color),c.opacity.value=o.opacity,o.map&&(c.map.value=o.map,t(o.map,c.mapTransform))}function s(c,o){c.dashSize.value=o.dashSize,c.totalSize.value=o.dashSize+o.gapSize,c.scale.value=o.scale}function h(c,o,R,T){c.diffuse.value.copy(o.color),c.opacity.value=o.opacity,c.size.value=o.size*R,c.scale.value=T*.5,o.map&&(c.map.value=o.map,t(o.map,c.uvTransform)),o.alphaMap&&(c.alphaMap.value=o.alphaMap,t(o.alphaMap,c.alphaMapTransform)),o.alphaTest>0&&(c.alphaTest.value=o.alphaTest)}function p(c,o){c.diffuse.value.copy(o.color),c.opacity.value=o.opacity,c.rotation.value=o.rotation,o.map&&(c.map.value=o.map,t(o.map,c.mapTransform)),o.alphaMap&&(c.alphaMap.value=o.alphaMap,t(o.alphaMap,c.alphaMapTransform)),o.alphaTest>0&&(c.alphaTest.value=o.alphaTest)}function g(c,o){c.specular.value.copy(o.specular),c.shininess.value=Math.max(o.shininess,1e-4)}function E(c,o){o.gradientMap&&(c.gradientMap.value=o.gradientMap)}function u(c,o){c.metalness.value=o.metalness,o.metalnessMap&&(c.metalnessMap.value=o.metalnessMap,t(o.metalnessMap,c.metalnessMapTransform)),c.roughness.value=o.roughness,o.roughnessMap&&(c.roughnessMap.value=o.roughnessMap,t(o.roughnessMap,c.roughnessMapTransform)),o.envMap&&(c.envMapIntensity.value=o.envMapIntensity)}function v(c,o,R){c.ior.value=o.ior,o.sheen>0&&(c.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),c.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(c.sheenColorMap.value=o.sheenColorMap,t(o.sheenColorMap,c.sheenColorMapTransform)),o.sheenRoughnessMap&&(c.sheenRoughnessMap.value=o.sheenRoughnessMap,t(o.sheenRoughnessMap,c.sheenRoughnessMapTransform))),o.clearcoat>0&&(c.clearcoat.value=o.clearcoat,c.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(c.clearcoatMap.value=o.clearcoatMap,t(o.clearcoatMap,c.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,t(o.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(c.clearcoatNormalMap.value=o.clearcoatNormalMap,t(o.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===Rt&&c.clearcoatNormalScale.value.negate())),o.dispersion>0&&(c.dispersion.value=o.dispersion),o.iridescence>0&&(c.iridescence.value=o.iridescence,c.iridescenceIOR.value=o.iridescenceIOR,c.iridescenceThicknessMinimum.value=o.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=o.iridescenceThicknessRange[1],o.iridescenceMap&&(c.iridescenceMap.value=o.iridescenceMap,t(o.iridescenceMap,c.iridescenceMapTransform)),o.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=o.iridescenceThicknessMap,t(o.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),o.transmission>0&&(c.transmission.value=o.transmission,c.transmissionSamplerMap.value=R.texture,c.transmissionSamplerSize.value.set(R.width,R.height),o.transmissionMap&&(c.transmissionMap.value=o.transmissionMap,t(o.transmissionMap,c.transmissionMapTransform)),c.thickness.value=o.thickness,o.thicknessMap&&(c.thicknessMap.value=o.thicknessMap,t(o.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=o.attenuationDistance,c.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(c.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(c.anisotropyMap.value=o.anisotropyMap,t(o.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=o.specularIntensity,c.specularColor.value.copy(o.specularColor),o.specularColorMap&&(c.specularColorMap.value=o.specularColorMap,t(o.specularColorMap,c.specularColorMapTransform)),o.specularIntensityMap&&(c.specularIntensityMap.value=o.specularIntensityMap,t(o.specularIntensityMap,c.specularIntensityMapTransform))}function x(c,o){o.matcap&&(c.matcap.value=o.matcap)}function d(c,o){const R=n.get(o).light;c.referencePosition.value.setFromMatrixPosition(R.matrixWorld),c.nearDistance.value=R.shadow.camera.near,c.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pu(e,n,t,i){let r={},a={},l=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function h(R,T){const S=T.program;i.uniformBlockBinding(R,S)}function p(R,T){let S=r[R.id];S===void 0&&(x(R),S=g(R),r[R.id]=S,R.addEventListener("dispose",c));const b=T.program;i.updateUBOMapping(R,b);const C=n.render.frame;a[R.id]!==C&&(u(R),a[R.id]=C)}function g(R){const T=E();R.__bindingPointIndex=T;const S=e.createBuffer(),b=R.__size,C=R.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,b,C),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,T,S),S}function E(){for(let R=0;R<s;R++)if(l.indexOf(R)===-1)return l.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(R){const T=r[R.id],S=R.uniforms,b=R.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let C=0,P=S.length;C<P;C++){const U=Array.isArray(S[C])?S[C]:[S[C]];for(let M=0,m=U.length;M<m;M++){const w=U[M];if(v(w,C,M,b)===!0){const V=w.__offset,z=Array.isArray(w.value)?w.value:[w.value];let G=0;for(let Z=0;Z<z.length;Z++){const H=z[Z],ne=d(H);typeof H=="number"||typeof H=="boolean"?(w.__data[0]=H,e.bufferSubData(e.UNIFORM_BUFFER,V+G,w.__data)):H.isMatrix3?(w.__data[0]=H.elements[0],w.__data[1]=H.elements[1],w.__data[2]=H.elements[2],w.__data[3]=0,w.__data[4]=H.elements[3],w.__data[5]=H.elements[4],w.__data[6]=H.elements[5],w.__data[7]=0,w.__data[8]=H.elements[6],w.__data[9]=H.elements[7],w.__data[10]=H.elements[8],w.__data[11]=0):(H.toArray(w.__data,G),G+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,V,w.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function v(R,T,S,b){const C=R.value,P=T+"_"+S;if(b[P]===void 0)return typeof C=="number"||typeof C=="boolean"?b[P]=C:b[P]=C.clone(),!0;{const U=b[P];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return b[P]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function x(R){const T=R.uniforms;let S=0;const b=16;for(let P=0,U=T.length;P<U;P++){const M=Array.isArray(T[P])?T[P]:[T[P]];for(let m=0,w=M.length;m<w;m++){const V=M[m],z=Array.isArray(V.value)?V.value:[V.value];for(let G=0,Z=z.length;G<Z;G++){const H=z[G],ne=d(H),N=S%b,re=N%ne.boundary,fe=N+re;S+=re,fe!==0&&b-fe<ne.storage&&(S+=b-fe),V.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=S,S+=ne.storage}}}const C=S%b;return C>0&&(S+=b-C),R.__size=S,R.__cache={},this}function d(R){const T={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(T.boundary=4,T.storage=4):R.isVector2?(T.boundary=8,T.storage=8):R.isVector3||R.isColor?(T.boundary=16,T.storage=12):R.isVector4?(T.boundary=16,T.storage=16):R.isMatrix3?(T.boundary=48,T.storage=48):R.isMatrix4?(T.boundary=64,T.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),T}function c(R){const T=R.target;T.removeEventListener("dispose",c);const S=l.indexOf(T.__bindingPointIndex);l.splice(S,1),e.deleteBuffer(r[T.id]),delete r[T.id],delete a[T.id]}function o(){for(const R in r)e.deleteBuffer(r[R]);l=[],r={},a={}}return{bind:h,update:p,dispose:o}}class hu{constructor(n={}){const{canvas:t=ka(),context:i=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:s=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:E=!1,reversedDepthBuffer:u=!1}=n;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=l;const x=new Uint32Array(4),d=new Int32Array(4);let c=null,o=null;const R=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let b=!1;this._outputColorSpace=Ui;let C=0,P=0,U=null,M=-1,m=null;const w=new St,V=new St;let z=null;const G=new pe(0);let Z=0,H=t.width,ne=t.height,N=1,re=null,fe=null;const he=new St(0,0,H,ne),Ue=new St(0,0,H,ne);let De=!1;const ye=new sa;let k=!1,K=!1;const Y=new dn,oe=new Ne,Q=new St,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Fe(){return U===null?N:1}let L=i;function Be(_,D){return t.getContext(_,D)}try{const _={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:E};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${za}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",J,!1),L===null){const D="webgl2";if(L=Be(D,_),L===null)throw Be(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ee,Ve,xe,Ze,ge,Ge,ft,rt,A,f,O,X,$,W,Re,ie,Me,Te,ee,ue,Pe,Ae,le,Oe;function y(){Ee=new Af(L),Ee.init(),Ae=new ou(L,Ee),Ve=new gf(L,Ee,n,Ae),xe=new ru(L,Ee),Ve.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),Ze=new Cf(L),ge=new Xd,Ge=new au(L,Ee,xe,ge,Ve,Ae,Ze),ft=new Sf(S),rt=new Tf(S),A=new Us(L),le=new mf(L,A),f=new Rf(L,A,Ze,le),O=new Pf(L,f,A,Ze),ee=new wf(L,Ve,Ge),ie=new vf(ge),X=new Wd(S,ft,rt,Ee,Ve,le,ie),$=new uu(S,ge),W=new Yd,Re=new jd(Ee),Te=new hf(S,ft,rt,xe,O,v,h),Me=new nu(S,O,Ve),Oe=new pu(L,Ze,Ve,xe),ue=new _f(L,Ee,Ze),Pe=new bf(L,Ee,Ze),Ze.programs=X.programs,S.capabilities=Ve,S.extensions=Ee,S.properties=ge,S.renderLists=W,S.shadowMap=Me,S.state=xe,S.info=Ze}y();const te=new fu(S,L);this.xr=te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const _=Ee.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Ee.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(_){_!==void 0&&(N=_,this.setSize(H,ne,!1))},this.getSize=function(_){return _.set(H,ne)},this.setSize=function(_,D,F=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=_,ne=D,t.width=Math.floor(_*N),t.height=Math.floor(D*N),F===!0&&(t.style.width=_+"px",t.style.height=D+"px"),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(H*N,ne*N).floor()},this.setDrawingBufferSize=function(_,D,F){H=_,ne=D,N=F,t.width=Math.floor(_*F),t.height=Math.floor(D*F),this.setViewport(0,0,_,D)},this.getCurrentViewport=function(_){return _.copy(w)},this.getViewport=function(_){return _.copy(he)},this.setViewport=function(_,D,F,B){_.isVector4?he.set(_.x,_.y,_.z,_.w):he.set(_,D,F,B),xe.viewport(w.copy(he).multiplyScalar(N).round())},this.getScissor=function(_){return _.copy(Ue)},this.setScissor=function(_,D,F,B){_.isVector4?Ue.set(_.x,_.y,_.z,_.w):Ue.set(_,D,F,B),xe.scissor(V.copy(Ue).multiplyScalar(N).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(_){xe.setScissorTest(De=_)},this.setOpaqueSort=function(_){re=_},this.setTransparentSort=function(_){fe=_},this.getClearColor=function(_){return _.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,F=!0){let B=0;if(_){let I=!1;if(U!==null){const j=U.texture.format;I=j===_a||j===ma||j===ha}if(I){const j=U.texture.type,de=j===tn||j===An||j===Wn||j===Tn||j===da||j===ua,ve=Te.getClearColor(),me=Te.getClearAlpha(),we=ve.r,Le=ve.g,be=ve.b;de?(x[0]=we,x[1]=Le,x[2]=be,x[3]=me,L.clearBufferuiv(L.COLOR,0,x)):(d[0]=we,d[1]=Le,d[2]=be,d[3]=me,L.clearBufferiv(L.COLOR,0,d))}else B|=L.COLOR_BUFFER_BIT}D&&(B|=L.DEPTH_BUFFER_BIT),F&&(B|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",J,!1),Te.dispose(),W.dispose(),Re.dispose(),ge.dispose(),ft.dispose(),rt.dispose(),O.dispose(),le.dispose(),Oe.dispose(),X.dispose(),te.dispose(),te.removeEventListener("sessionstart",Lt),te.removeEventListener("sessionend",Hi),Ht.stop()};function ae(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const _=Ze.autoReset,D=Me.enabled,F=Me.autoUpdate,B=Me.needsUpdate,I=Me.type;y(),Ze.autoReset=_,Me.enabled=D,Me.autoUpdate=F,Me.needsUpdate=B,Me.type=I}function J(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function q(_){const D=_.target;D.removeEventListener("dispose",q),Se(D)}function Se(_){Ie(_),ge.remove(_)}function Ie(_){const D=ge.get(_).programs;D!==void 0&&(D.forEach(function(F){X.releaseProgram(F)}),_.isShaderMaterial&&X.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,F,B,I,j){D===null&&(D=se);const de=I.isMesh&&I.matrixWorld.determinant()<0,ve=Oa(_,D,F,B,I);xe.setMaterial(B,de);let me=F.index,we=1;if(B.wireframe===!0){if(me=f.getWireframeAttribute(F),me===void 0)return;we=2}const Le=F.drawRange,be=F.attributes.position;let ke=Le.start*we,Ke=(Le.start+Le.count)*we;j!==null&&(ke=Math.max(ke,j.start*we),Ke=Math.min(Ke,(j.start+j.count)*we)),me!==null?(ke=Math.max(ke,0),Ke=Math.min(Ke,me.count)):be!=null&&(ke=Math.max(ke,0),Ke=Math.min(Ke,be.count));const it=Ke-ke;if(it<0||it===1/0)return;le.setup(I,B,ve,F,me);let Je,$e=ue;if(me!==null&&(Je=A.get(me),$e=Pe,$e.setIndex(Je)),I.isMesh)B.wireframe===!0?(xe.setLineWidth(B.wireframeLinewidth*Fe()),$e.setMode(L.LINES)):$e.setMode(L.TRIANGLES);else if(I.isLine){let Ce=B.linewidth;Ce===void 0&&(Ce=1),xe.setLineWidth(Ce*Fe()),I.isLineSegments?$e.setMode(L.LINES):I.isLineLoop?$e.setMode(L.LINE_LOOP):$e.setMode(L.LINE_STRIP)}else I.isPoints?$e.setMode(L.POINTS):I.isSprite&&$e.setMode(L.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Bn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$e.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))$e.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Ce=I._multiDrawStarts,tt=I._multiDrawCounts,ze=I._multiDrawCount,Et=me?A.get(me).bytesPerElement:1,nn=ge.get(B).currentProgram.getUniforms();for(let Mt=0;Mt<ze;Mt++)nn.setValue(L,"_gl_DrawID",Mt),$e.render(Ce[Mt]/Et,tt[Mt])}else if(I.isInstancedMesh)$e.renderInstances(ke,it,I.count);else if(F.isInstancedBufferGeometry){const Ce=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,tt=Math.min(F.instanceCount,Ce);$e.renderInstances(ke,it,tt)}else $e.render(ke,it)};function Qe(_,D,F){_.transparent===!0&&_.side===_t&&_.forceSinglePass===!1?(_.side=Rt,_.needsUpdate=!0,Pn(_,D,F),_.side=xn,_.needsUpdate=!0,Pn(_,D,F),_.side=_t):Pn(_,D,F)}this.compile=function(_,D,F=null){F===null&&(F=_),o=Re.get(F),o.init(D),T.push(o),F.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(o.pushLight(I),I.castShadow&&o.pushShadow(I))}),_!==F&&_.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(o.pushLight(I),I.castShadow&&o.pushShadow(I))}),o.setupLights();const B=new Set;return _.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const j=I.material;if(j)if(Array.isArray(j))for(let de=0;de<j.length;de++){const ve=j[de];Qe(ve,F,I),B.add(ve)}else Qe(j,F,I),B.add(j)}),o=T.pop(),B},this.compileAsync=function(_,D,F=null){const B=this.compile(_,D,F);return new Promise(I=>{function j(){if(B.forEach(function(de){ge.get(de).currentProgram.isReady()&&B.delete(de)}),B.size===0){I(_);return}setTimeout(j,10)}Ee.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let qe=null;function It(_){qe&&qe(_)}function Lt(){Ht.stop()}function Hi(){Ht.start()}const Ht=new Ca;Ht.setAnimationLoop(It),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(_){qe=_,te.setAnimationLoop(_),_===null?Ht.stop():Ht.start()},te.addEventListener("sessionstart",Lt),te.addEventListener("sessionend",Hi),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(D),D=te.getCamera()),_.isScene===!0&&_.onBeforeRender(S,_,D,U),o=Re.get(_,T.length),o.init(D),T.push(o),Y.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),ye.setFromProjectionMatrix(Y,Xi,D.reversedDepth),K=this.localClippingEnabled,k=ie.init(this.clippingPlanes,K),c=W.get(_,R.length),c.init(),R.push(c),te.enabled===!0&&te.isPresenting===!0){const j=S.xr.getDepthSensingMesh();j!==null&&Jn(j,D,-1/0,S.sortObjects)}Jn(_,D,0,S.sortObjects),c.finish(),S.sortObjects===!0&&c.sort(re,fe),Xe=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Xe&&Te.addToRenderList(c,_),this.info.render.frame++,k===!0&&ie.beginShadows();const F=o.state.shadowsArray;Me.render(F,_,D),k===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=c.opaque,I=c.transmissive;if(o.setupLights(),D.isArrayCamera){const j=D.cameras;if(I.length>0)for(let de=0,ve=j.length;de<ve;de++){const me=j[de];Vi(B,I,_,me)}Xe&&Te.render(_);for(let de=0,ve=j.length;de<ve;de++){const me=j[de];Gi(c,_,me,me.viewport)}}else I.length>0&&Vi(B,I,_,D),Xe&&Te.render(_),Gi(c,_,D);U!==null&&P===0&&(Ge.updateMultisampleRenderTarget(U),Ge.updateRenderTargetMipmap(U)),_.isScene===!0&&_.onAfterRender(S,_,D),le.resetDefaultState(),M=-1,m=null,T.pop(),T.length>0?(o=T[T.length-1],k===!0&&ie.setGlobalState(S.clippingPlanes,o.state.camera)):o=null,R.pop(),R.length>0?c=R[R.length-1]:c=null};function Jn(_,D,F,B){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)F=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)o.pushLight(_),_.castShadow&&o.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||ye.intersectsSprite(_)){B&&Q.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Y);const de=O.update(_),ve=_.material;ve.visible&&c.push(_,de,ve,F,Q.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||ye.intersectsObject(_))){const de=O.update(_),ve=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Q.copy(_.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Q.copy(de.boundingSphere.center)),Q.applyMatrix4(_.matrixWorld).applyMatrix4(Y)),Array.isArray(ve)){const me=de.groups;for(let we=0,Le=me.length;we<Le;we++){const be=me[we],ke=ve[be.materialIndex];ke&&ke.visible&&c.push(_,de,ke,F,Q.z,be)}}else ve.visible&&c.push(_,de,ve,F,Q.z,null)}}const j=_.children;for(let de=0,ve=j.length;de<ve;de++)Jn(j[de],D,F,B)}function Gi(_,D,F,B){const I=_.opaque,j=_.transmissive,de=_.transparent;o.setupLightsView(F),k===!0&&ie.setGlobalState(S.clippingPlanes,F),B&&xe.viewport(w.copy(B)),I.length>0&&wn(I,D,F),j.length>0&&wn(j,D,F),de.length>0&&wn(de,D,F),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Vi(_,D,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;o.state.transmissionRenderTarget[B.id]===void 0&&(o.state.transmissionRenderTarget[B.id]=new un(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?Yn:tn,minFilter:vn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const j=o.state.transmissionRenderTarget[B.id],de=B.viewport||w;j.setSize(de.z*S.transmissionResolutionScale,de.w*S.transmissionResolutionScale);const ve=S.getRenderTarget(),me=S.getActiveCubeFace(),we=S.getActiveMipmapLevel();S.setRenderTarget(j),S.getClearColor(G),Z=S.getClearAlpha(),Z<1&&S.setClearColor(16777215,.5),S.clear(),Xe&&Te.render(F);const Le=S.toneMapping;S.toneMapping=Bt;const be=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),o.setupLightsView(B),k===!0&&ie.setGlobalState(S.clippingPlanes,B),wn(_,F,B),Ge.updateMultisampleRenderTarget(j),Ge.updateRenderTargetMipmap(j),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ke=0,it=D.length;Ke<it;Ke++){const Je=D[Ke],$e=Je.object,Ce=Je.geometry,tt=Je.material,ze=Je.group;if(tt.side===_t&&$e.layers.test(B.layers)){const Et=tt.side;tt.side=Rt,tt.needsUpdate=!0,ki($e,F,B,Ce,tt,ze),tt.side=Et,tt.needsUpdate=!0,ke=!0}}ke===!0&&(Ge.updateMultisampleRenderTarget(j),Ge.updateRenderTargetMipmap(j))}S.setRenderTarget(ve,me,we),S.setClearColor(G,Z),be!==void 0&&(B.viewport=be),S.toneMapping=Le}function wn(_,D,F){const B=D.isScene===!0?D.overrideMaterial:null;for(let I=0,j=_.length;I<j;I++){const de=_[I],ve=de.object,me=de.geometry,we=de.group;let Le=de.material;Le.allowOverride===!0&&B!==null&&(Le=B),ve.layers.test(F.layers)&&ki(ve,D,F,me,Le,we)}}function ki(_,D,F,B,I,j){_.onBeforeRender(S,D,F,B,I,j),_.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),I.onBeforeRender(S,D,F,B,_,j),I.transparent===!0&&I.side===_t&&I.forceSinglePass===!1?(I.side=Rt,I.needsUpdate=!0,S.renderBufferDirect(F,D,B,I,_,j),I.side=xn,I.needsUpdate=!0,S.renderBufferDirect(F,D,B,I,_,j),I.side=_t):S.renderBufferDirect(F,D,B,I,_,j),_.onAfterRender(S,D,F,B,I,j)}function Pn(_,D,F){D.isScene!==!0&&(D=se);const B=ge.get(_),I=o.state.lights,j=o.state.shadowsArray,de=I.state.version,ve=X.getParameters(_,I.state,j,D,F),me=X.getProgramCacheKey(ve);let we=B.programs;B.environment=_.isMeshStandardMaterial?D.environment:null,B.fog=D.fog,B.envMap=(_.isMeshStandardMaterial?rt:ft).get(_.envMap||B.environment),B.envMapRotation=B.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,we===void 0&&(_.addEventListener("dispose",q),we=new Map,B.programs=we);let Le=we.get(me);if(Le!==void 0){if(B.currentProgram===Le&&B.lightsStateVersion===de)return Wi(_,ve),Le}else ve.uniforms=X.getUniforms(_),_.onBeforeCompile(ve,S),Le=X.acquireProgram(ve,me),we.set(me,Le),B.uniforms=ve.uniforms;const be=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(be.clippingPlanes=ie.uniform),Wi(_,ve),B.needsLights=Ba(_),B.lightsStateVersion=de,B.needsLights&&(be.ambientLightColor.value=I.state.ambient,be.lightProbe.value=I.state.probe,be.directionalLights.value=I.state.directional,be.directionalLightShadows.value=I.state.directionalShadow,be.spotLights.value=I.state.spot,be.spotLightShadows.value=I.state.spotShadow,be.rectAreaLights.value=I.state.rectArea,be.ltc_1.value=I.state.rectAreaLTC1,be.ltc_2.value=I.state.rectAreaLTC2,be.pointLights.value=I.state.point,be.pointLightShadows.value=I.state.pointShadow,be.hemisphereLights.value=I.state.hemi,be.directionalShadowMap.value=I.state.directionalShadowMap,be.directionalShadowMatrix.value=I.state.directionalShadowMatrix,be.spotShadowMap.value=I.state.spotShadowMap,be.spotLightMatrix.value=I.state.spotLightMatrix,be.spotLightMap.value=I.state.spotLightMap,be.pointShadowMap.value=I.state.pointShadowMap,be.pointShadowMatrix.value=I.state.pointShadowMatrix),B.currentProgram=Le,B.uniformsList=null,Le}function zi(_){if(_.uniformsList===null){const D=_.currentProgram.getUniforms();_.uniformsList=Gn.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Wi(_,D){const F=ge.get(_);F.outputColorSpace=D.outputColorSpace,F.batching=D.batching,F.batchingColor=D.batchingColor,F.instancing=D.instancing,F.instancingColor=D.instancingColor,F.instancingMorph=D.instancingMorph,F.skinning=D.skinning,F.morphTargets=D.morphTargets,F.morphNormals=D.morphNormals,F.morphColors=D.morphColors,F.morphTargetsCount=D.morphTargetsCount,F.numClippingPlanes=D.numClippingPlanes,F.numIntersection=D.numClipIntersection,F.vertexAlphas=D.vertexAlphas,F.vertexTangents=D.vertexTangents,F.toneMapping=D.toneMapping}function Oa(_,D,F,B,I){D.isScene!==!0&&(D=se),Ge.resetTextureUnits();const j=D.fog,de=B.isMeshStandardMaterial?D.environment:null,ve=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Kn,me=(B.isMeshStandardMaterial?rt:ft).get(B.envMap||de),we=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Le=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),be=!!F.morphAttributes.position,ke=!!F.morphAttributes.normal,Ke=!!F.morphAttributes.color;let it=Bt;B.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(it=S.toneMapping);const Je=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$e=Je!==void 0?Je.length:0,Ce=ge.get(B),tt=o.state.lights;if(k===!0&&(K===!0||_!==m)){const ht=_===m&&B.id===M;ie.setState(B,_,ht)}let ze=!1;B.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==tt.state.version||Ce.outputColorSpace!==ve||I.isBatchedMesh&&Ce.batching===!1||!I.isBatchedMesh&&Ce.batching===!0||I.isBatchedMesh&&Ce.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Ce.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Ce.instancing===!1||!I.isInstancedMesh&&Ce.instancing===!0||I.isSkinnedMesh&&Ce.skinning===!1||!I.isSkinnedMesh&&Ce.skinning===!0||I.isInstancedMesh&&Ce.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Ce.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Ce.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Ce.instancingMorph===!1&&I.morphTexture!==null||Ce.envMap!==me||B.fog===!0&&Ce.fog!==j||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ie.numPlanes||Ce.numIntersection!==ie.numIntersection)||Ce.vertexAlphas!==we||Ce.vertexTangents!==Le||Ce.morphTargets!==be||Ce.morphNormals!==ke||Ce.morphColors!==Ke||Ce.toneMapping!==it||Ce.morphTargetsCount!==$e)&&(ze=!0):(ze=!0,Ce.__version=B.version);let Et=Ce.currentProgram;ze===!0&&(Et=Pn(B,D,I));let nn=!1,Mt=!1,mn=!1;const nt=Et.getUniforms(),bt=Ce.uniforms;if(xe.useProgram(Et.program)&&(nn=!0,Mt=!0,mn=!0),B.id!==M&&(M=B.id,Mt=!0),nn||m!==_){xe.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),nt.setValue(L,"projectionMatrix",_.projectionMatrix),nt.setValue(L,"viewMatrix",_.matrixWorldInverse);const gt=nt.map.cameraPosition;gt!==void 0&&gt.setValue(L,oe.setFromMatrixPosition(_.matrixWorld)),Ve.logarithmicDepthBuffer&&nt.setValue(L,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&nt.setValue(L,"isOrthographic",_.isOrthographicCamera===!0),m!==_&&(m=_,Mt=!0,mn=!0)}if(I.isSkinnedMesh){nt.setOptional(L,I,"bindMatrix"),nt.setOptional(L,I,"bindMatrixInverse");const ht=I.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),nt.setValue(L,"boneTexture",ht.boneTexture,Ge))}I.isBatchedMesh&&(nt.setOptional(L,I,"batchingTexture"),nt.setValue(L,"batchingTexture",I._matricesTexture,Ge),nt.setOptional(L,I,"batchingIdTexture"),nt.setValue(L,"batchingIdTexture",I._indirectTexture,Ge),nt.setOptional(L,I,"batchingColorTexture"),I._colorsTexture!==null&&nt.setValue(L,"batchingColorTexture",I._colorsTexture,Ge));const Ct=F.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&ee.update(I,F,Et),(Mt||Ce.receiveShadow!==I.receiveShadow)&&(Ce.receiveShadow=I.receiveShadow,nt.setValue(L,"receiveShadow",I.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(bt.envMap.value=me,bt.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&D.environment!==null&&(bt.envMapIntensity.value=D.environmentIntensity),Mt&&(nt.setValue(L,"toneMappingExposure",S.toneMappingExposure),Ce.needsLights&&Fa(bt,mn),j&&B.fog===!0&&$.refreshFogUniforms(bt,j),$.refreshMaterialUniforms(bt,B,N,ne,o.state.transmissionRenderTarget[_.id]),Gn.upload(L,zi(Ce),bt,Ge)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Gn.upload(L,zi(Ce),bt,Ge),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&nt.setValue(L,"center",I.center),nt.setValue(L,"modelViewMatrix",I.modelViewMatrix),nt.setValue(L,"normalMatrix",I.normalMatrix),nt.setValue(L,"modelMatrix",I.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const ht=B.uniformsGroups;for(let gt=0,jn=ht.length;gt<jn;gt++){const Gt=ht[gt];Oe.update(Gt,Et),Oe.bind(Gt,Et)}}return Et}function Fa(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function Ba(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(_,D,F){const B=ge.get(_);B.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ge.get(_.texture).__webglTexture=D,ge.get(_.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:F,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){const F=ge.get(_);F.__webglFramebuffer=D,F.__useDefaultFramebuffer=D===void 0};const Ha=L.createFramebuffer();this.setRenderTarget=function(_,D=0,F=0){U=_,C=D,P=F;let B=!0,I=null,j=!1,de=!1;if(_){const me=ge.get(_);if(me.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(L.FRAMEBUFFER,null),B=!1;else if(me.__webglFramebuffer===void 0)Ge.setupRenderTarget(_);else if(me.__hasExternalTextures)Ge.rebindTextures(_,ge.get(_.texture).__webglTexture,ge.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const be=_.depthTexture;if(me.__boundDepthTexture!==be){if(be!==null&&ge.has(be)&&(_.width!==be.image.width||_.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(_)}}const we=_.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(de=!0);const Le=ge.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Le[D])?I=Le[D][F]:I=Le[D],j=!0):_.samples>0&&Ge.useMultisampledRTT(_)===!1?I=ge.get(_).__webglMultisampledFramebuffer:Array.isArray(Le)?I=Le[F]:I=Le,w.copy(_.viewport),V.copy(_.scissor),z=_.scissorTest}else w.copy(he).multiplyScalar(N).floor(),V.copy(Ue).multiplyScalar(N).floor(),z=De;if(F!==0&&(I=Ha),xe.bindFramebuffer(L.FRAMEBUFFER,I)&&B&&xe.drawBuffers(_,I),xe.viewport(w),xe.scissor(V),xe.setScissorTest(z),j){const me=ge.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,me.__webglTexture,F)}else if(de){const me=D;for(let we=0;we<_.textures.length;we++){const Le=ge.get(_.textures[we]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+we,Le.__webglTexture,F,me)}}else if(_!==null&&F!==0){const me=ge.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,me.__webglTexture,F)}M=-1},this.readRenderTargetPixels=function(_,D,F,B,I,j,de,ve=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=ge.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me){xe.bindFramebuffer(L.FRAMEBUFFER,me);try{const we=_.textures[ve],Le=we.format,be=we.type;if(!Ve.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-B&&F>=0&&F<=_.height-I&&(_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve),L.readPixels(D,F,B,I,Ae.convert(Le),Ae.convert(be),j))}finally{const we=U!==null?ge.get(U).__webglFramebuffer:null;xe.bindFramebuffer(L.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(_,D,F,B,I,j,de,ve=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=ge.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me)if(D>=0&&D<=_.width-B&&F>=0&&F<=_.height-I){xe.bindFramebuffer(L.FRAMEBUFFER,me);const we=_.textures[ve],Le=we.format,be=we.type;if(!Ve.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ke),L.bufferData(L.PIXEL_PACK_BUFFER,j.byteLength,L.STREAM_READ),_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve),L.readPixels(D,F,B,I,Ae.convert(Le),Ae.convert(be),0);const Ke=U!==null?ge.get(U).__webglFramebuffer:null;xe.bindFramebuffer(L.FRAMEBUFFER,Ke);const it=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Wa(L,it,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ke),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,j),L.deleteBuffer(ke),L.deleteSync(it),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,F=0){const B=Math.pow(2,-F),I=Math.floor(_.image.width*B),j=Math.floor(_.image.height*B),de=D!==null?D.x:0,ve=D!==null?D.y:0;Ge.setTexture2D(_,0),L.copyTexSubImage2D(L.TEXTURE_2D,F,0,0,de,ve,I,j),xe.unbindTexture()};const Ga=L.createFramebuffer(),Va=L.createFramebuffer();this.copyTextureToTexture=function(_,D,F=null,B=null,I=0,j=null){j===null&&(I!==0?(Bn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=I,I=0):j=0);let de,ve,me,we,Le,be,ke,Ke,it;const Je=_.isCompressedTexture?_.mipmaps[j]:_.image;if(F!==null)de=F.max.x-F.min.x,ve=F.max.y-F.min.y,me=F.isBox3?F.max.z-F.min.z:1,we=F.min.x,Le=F.min.y,be=F.isBox3?F.min.z:0;else{const Ct=Math.pow(2,-I);de=Math.floor(Je.width*Ct),ve=Math.floor(Je.height*Ct),_.isDataArrayTexture?me=Je.depth:_.isData3DTexture?me=Math.floor(Je.depth*Ct):me=1,we=0,Le=0,be=0}B!==null?(ke=B.x,Ke=B.y,it=B.z):(ke=0,Ke=0,it=0);const $e=Ae.convert(D.format),Ce=Ae.convert(D.type);let tt;D.isData3DTexture?(Ge.setTexture3D(D,0),tt=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ge.setTexture2DArray(D,0),tt=L.TEXTURE_2D_ARRAY):(Ge.setTexture2D(D,0),tt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);const ze=L.getParameter(L.UNPACK_ROW_LENGTH),Et=L.getParameter(L.UNPACK_IMAGE_HEIGHT),nn=L.getParameter(L.UNPACK_SKIP_PIXELS),Mt=L.getParameter(L.UNPACK_SKIP_ROWS),mn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Je.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Je.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,we),L.pixelStorei(L.UNPACK_SKIP_ROWS,Le),L.pixelStorei(L.UNPACK_SKIP_IMAGES,be);const nt=_.isDataArrayTexture||_.isData3DTexture,bt=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){const Ct=ge.get(_),ht=ge.get(D),gt=ge.get(Ct.__renderTarget),jn=ge.get(ht.__renderTarget);xe.bindFramebuffer(L.READ_FRAMEBUFFER,gt.__webglFramebuffer),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Gt=0;Gt<me;Gt++)nt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ge.get(_).__webglTexture,I,be+Gt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ge.get(D).__webglTexture,j,it+Gt)),L.blitFramebuffer(we,Le,de,ve,ke,Ke,de,ve,L.DEPTH_BUFFER_BIT,L.NEAREST);xe.bindFramebuffer(L.READ_FRAMEBUFFER,null),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(I!==0||_.isRenderTargetTexture||ge.has(_)){const Ct=ge.get(_),ht=ge.get(D);xe.bindFramebuffer(L.READ_FRAMEBUFFER,Ga),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Va);for(let gt=0;gt<me;gt++)nt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.__webglTexture,I,be+gt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,I),bt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ht.__webglTexture,j,it+gt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ht.__webglTexture,j),I!==0?L.blitFramebuffer(we,Le,de,ve,ke,Ke,de,ve,L.COLOR_BUFFER_BIT,L.NEAREST):bt?L.copyTexSubImage3D(tt,j,ke,Ke,it+gt,we,Le,de,ve):L.copyTexSubImage2D(tt,j,ke,Ke,we,Le,de,ve);xe.bindFramebuffer(L.READ_FRAMEBUFFER,null),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else bt?_.isDataTexture||_.isData3DTexture?L.texSubImage3D(tt,j,ke,Ke,it,de,ve,me,$e,Ce,Je.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(tt,j,ke,Ke,it,de,ve,me,$e,Je.data):L.texSubImage3D(tt,j,ke,Ke,it,de,ve,me,$e,Ce,Je):_.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,j,ke,Ke,de,ve,$e,Ce,Je.data):_.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,j,ke,Ke,Je.width,Je.height,$e,Je.data):L.texSubImage2D(L.TEXTURE_2D,j,ke,Ke,de,ve,$e,Ce,Je);L.pixelStorei(L.UNPACK_ROW_LENGTH,ze),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Et),L.pixelStorei(L.UNPACK_SKIP_PIXELS,nn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Mt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,mn),j===0&&D.generateMipmaps&&L.generateMipmap(tt),xe.unbindTexture()},this.copyTextureToTexture3D=function(_,D,F=null,B=null,I=0){return Bn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,D,F,B,I)},this.initRenderTarget=function(_){ge.get(_).__webglFramebuffer===void 0&&Ge.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ge.setTextureCube(_,0):_.isData3DTexture?Ge.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ge.setTexture2DArray(_,0):Ge.setTexture2D(_,0),xe.unbindTexture()},this.resetState=function(){C=0,P=0,U=null,xe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(n),t.unpackColorSpace=ot._getUnpackColorSpace()}}const hi=["leftSeat","aisleSeat","rightSeat"],mu=Math.PI*2,yi=-1.35;class _u{lastTime;phase=0;lateral=0;forward=0;lastX=0;lastZ=0;water=0;get active(){return this.water>.025||this.phase>0}reset(){this.lastTime=void 0,this.phase=this.lateral=this.forward=this.water=0}update(n,t,i,r,a){const l=this.lastTime;(l===void 0||n<l)&&(this.reset(),this.water=t);const s=Math.max(0,n-(l??n));this.lastTime=n,this.lateral=(this.lateral+s*(i+this.lastX)/34)%1,this.forward=(this.forward+s*(r+this.lastZ)/56)%1,this.lastX=i,this.lastZ=r;const h=a==="on"||a==="auto"&&t>=.12,p=a==="on"?.83:h?.39+t*.51:.53;h?this.phase=(this.phase+s*p)%1:this.phase>0&&(this.phase+=s*p,this.phase>=1&&(this.phase=0));const g=h||this.phase>0,E=t>this.water?2.6:g?3.8:11;return this.water=t+(this.water-t)*Math.exp(-s/E),{lateral:this.lateral,forward:this.forward,water:this.water,wiping:g,blade:yi+(1.08-yi)*(.5-.5*Math.cos(this.phase*mu))}}}const gu=new pe("#10182f"),vu=new pe("#478bb8"),Su=new pe("#536273"),Eu=new pe("#c5d8cc"),Mu=new pe("#1b2841"),xu=new pe("#e9a474"),Tu=new pe("#8f9fa9"),Au=new pe("#cad7d6"),Ru=new pe("#ffc583"),bu=new pe("#fff0ce");function Cu(){const e=new Dt({depthWrite:!1,side:Rt,toneMapped:!1,uniforms:{horizon:{value:new pe},zenith:{value:new pe},sunVector:{value:new Ne},day:{value:1},clouds:{value:0},clock:{value:0},fogAmount:{value:0},lightning:{value:0},flashDirection:{value:new dt(0,1)}},vertexShader:`
      varying vec3 direction;
      void main() {
        direction = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec3 direction;
      uniform vec3 horizon, zenith, sunVector;
      uniform float day, clouds, clock, fogAmount;
      uniform float lightning;
      uniform vec2 flashDirection;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+1.), f.x), f.y);
      }
      void main() {
        vec3 d = normalize(direction);
        float y = max(d.y, 0.);
        vec3 color = mix(horizon, zenith, smoothstep(0., .65, y) * (1. - .65 * fogAmount));
        float facingSun = max(0., dot(d, sunVector));
        float sun = (.25*pow(facingSun, 9.) + .8*pow(facingSun, 460.)) * day * (1.-clouds*.92);
        color += vec3(1., .64, .28)*sun;
        vec2 p = d.xz / (y + .28) * 3.1 + vec2(.0015, -.0009) * clock;
        float textureCloud = noise(p)*.56 + noise(p*2.1)*.27 + noise(p*4.4)*.12 + noise(p*8.)*.05;
        float cover = smoothstep(mix(.62,.29,clouds), mix(.78,.61,clouds), textureCloud) * smoothstep(.01,.18,y);
        vec3 cloudColor = mix(vec3(.047,.061,.09), mix(vec3(.91,.94,.90),vec3(.22,.26,.31),clouds), day);
        color = mix(color, cloudColor, cover*.91);
        vec2 starCell = d.xz / (.3 + y) * 280.;
        float star = step(.993, hash(floor(starCell))) * (1. - smoothstep(.06,.22,length(fract(starCell)-.5)));
        color += star * (1.-day) * (1.-cover) * (1.-fogAmount) * smoothstep(.04,.25,y) * .6;
        float cloudGlow = max(0., dot(d.xz, flashDirection));
        color += vec3(.46,.55,.71) * lightning * (.12 + .78*pow(cloudGlow, 4.)) * (1.-smoothstep(.35,.85,y));
        gl_FragColor = vec4(color, 1.);
        #include <colorspace_fragment>
      }`}),n=new et(new ps(1380,36,22),e);return n.renderOrder=-1,n}function wu(){const n=new Float32Array(5440);let t=9763;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let s=0;s<680;s++){const h=i(),p=i(),g=i();n.set([h,p,g,0,h,p,g,1],s*8)}const r=new Pt;r.setAttribute("position",new fn(new Float32Array(680*6),3)),r.setAttribute("drop",new fn(n,4));const a=new Dt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{clock:{value:0},rain:{value:0},day:{value:1},drift:{value:new dt},relativeWind:{value:new dt}},vertexShader:`
      attribute vec4 drop;
      uniform float clock, rain;
      uniform vec2 drift, relativeWind;
      varying float alpha;
      void main() {
        vec3 p;
        p.x = (fract(drop.x + drift.x)-.5)*17.;
        p.y = (fract(drop.y - clock*(.77 + drop.x*.48))-.5)*13.;
        p.z = -fract(drop.z - drift.y)*28. - 2.34;
        float tail = drop.w * (.16 + .19*drop.y);
        p += vec3(-tail*relativeWind.x, tail, -tail*relativeWind.y);
        alpha = rain * smoothstep(0., .10, rain*.8+.16-drop.x) * (1.-smoothstep(14.,30.,-p.z)) * (.26 + drop.y*.43);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
      }`,fragmentShader:`
      varying float alpha;
      uniform float day;
      void main() { gl_FragColor = vec4(vec3(.53,.65,.78)*(.52+.48*day), alpha); }
    `}),l=new Ii(r,a);return l.frustumCulled=!1,l}function Pu(){const e=new Dt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{clock:{value:0},rain:{value:0},blade:{value:0},wiping:{value:0},day:{value:1}},vertexShader:`
      varying vec2 glassUV;
      void main() { glassUV = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`
      varying vec2 glassUV;
      uniform float clock, rain, blade, wiping, day;
      float hash(vec2 p) { return fract(sin(dot(p,vec2(103.15,297.71))) * 27143.337); }
      void main() {
        vec2 grid = glassUV * vec2(83., 34.);
        float rate = .21 + hash(vec2(floor(grid.x),13.))*1.2;
        grid.y += clock*rate;
        vec2 cell = floor(grid);
        float h = hash(cell);
        vec2 p = fract(grid) - vec2(.29 + h*.37,.2 + hash(cell+7.)*.58);
        float drop = 1.-smoothstep(.07,.19,length(p*vec2(1.,.78)));
        float rim = 1.-smoothstep(.04,.115,length((p-vec2(-.042,.048))*vec2(1.,.9)));
        float smudge = (1.-smoothstep(.029,.076,abs(p.x))) * smoothstep(0.,.14,p.y) * (1.-smoothstep(.16,.48,p.y));
        vec2 fromPivot = (glassUV-.5)*vec2(3.29,1.27) + vec2(-.31,.70);
        float angle = atan(-fromPivot.x,fromPivot.y);
        float inArc = smoothstep(.12,.25,length(fromPivot)) * (1.-smoothstep(.94,1.07,length(fromPivot)));
        float clearArc = inArc * (1.-smoothstep(.11,.75,abs(angle-blade))) * wiping;
        float edge = mix(.477,.454,glassUV.y);
        float pane = (1.-smoothstep(edge-.022,edge,abs(glassUV.x-.5))) * smoothstep(.036,.060,glassUV.y) * (1.-smoothstep(.905,.938,glassUV.y));
        float alpha = (.19*drop + .37*rim + .10*smudge) * rain * step(h,.66) * (1.-clearArc*.95) * pane;
        vec3 color = mix(vec3(.08,.12,.17), vec3(.76,.86,.91)*(.64+.36*day), rim);
        gl_FragColor = vec4(color,alpha);
      }`}),n=new et(new Zn(3.29,1.27),e);return n.position.set(0,.18,-1.967),n.renderOrder=5,n}class Lu{constructor(n,t,i){this.rig=t,n.fog=this.fog,n.add(this.sky,this.fill,this.sun,this.headlight,this.headlight.target),t.add(this.rain),this.cabLight.position.set(.22,.24,-.86),i.add(this.glass,this.cabLight)}rig;sky=Cu();fog=new cs("#adbfbd",.00105);fill=new ls("#bed7f6","#586047",1.9);sun=new fs("#fff0ce",2.1);rain=wu();glass=Pu();cabLight=new ds("#98c1c7",0,3.3,1.8);headlight=new us("#fff4d7",0,110,.37,.64,1.6);scratchColor=new pe;rainMotion=new _u;localWind=new Ne;inverseView=new Ta;fogScale=1;reducedMotion=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");setRenderRange(n,t){this.sky.scale.setScalar(Math.min(1,(n-60)/1380)),this.fogScale=Math.max(1,1550/n);const i=this.rain.geometry.getAttribute("position").count/2;this.rain.geometry.setDrawRange(0,Math.round(i*t)*2)}get glassAnimationActive(){return this.rainMotion.active}resetRainMotion(){this.rainMotion.reset()}update(n,t,i,r,a,l=i){const{daylight:s,twilight:h,clouds:p,rain:g,fog:E,seconds:u,wipers:v}=n,x=this.sun.position.set(n.sunX,n.sunY,n.sunZ);this.sky.material.uniforms.sunVector.value.copy(x),x.multiplyScalar(110);const d=this.sky.material.uniforms;d.zenith.value.copy(gu).lerp(vu,s).lerp(Su,s*p*.73),d.horizon.value.copy(Mu).lerp(Eu,s).lerp(xu,h*(1-p*.68)).lerp(Tu,s*p*.65).lerp(Au,E*(.26+.48*s)),d.clouds.value=p,d.day.value=s,d.clock.value=u,d.fogAmount.value=E;const c=i||this.reducedMotion?.matches?0:n.lightning;d.lightning.value=c,d.flashDirection.value.set(Math.cos(n.lightningBearing),Math.sin(n.lightningBearing)),this.fog.color.copy(d.horizon.value),this.fog.density=i?.0017:.00118*this.fogScale+E*.0062,this.fill.intensity=i?.4+s*.15:.16+s*(1.78-p*.53)+.37*c,this.sun.intensity=i?.04:s*Math.max(0,n.sunY)*(2.48-p*2.25),this.sun.color.copy(this.scratchColor.copy(bu).lerp(Ru,h)),this.headlight.intensity=i?365:100+390*(1-s)+170*E,this.cabLight.intensity=r?.45+(i?1.1:(1-s)*1.2):0;const o=l?0:g,R=this.localWind.set(n.windX-(a?.x??0)*t,0,n.windZ-(a?.z??0)*t).applyQuaternion(this.inverseView.copy(this.rig.quaternion).invert());a||(R.z+=t);const T=this.rainMotion.update(u,o,R.x,R.z,v),S=this.rain.material.uniforms;this.rain.visible=o>.025,S.clock.value=u,S.rain.value=o,S.day.value=s,S.drift.value.set(T.lateral,T.forward),S.relativeWind.value.set(At.clamp(R.x/7.5,-3,3),At.clamp(R.z/7.5,-3,3)),this.glass.visible=r&&T.water>.025;const b=this.glass.material.uniforms;return b.clock.value=u,b.rain.value=T.water,b.blade.value=T.blade,b.wiping.value=Number(T.wiping),b.day.value=s,T.blade}}function yu(e,n,t){return e.userData.wetSurface={minimumRoughness:n,dryRoughness:e.roughness,color:e.color.clone(),darkening:t},e}function zt(e,n,t){const i={value:0};return e.userData.wetSurface={wetness:i},e.customProgramCacheKey=()=>"track-wetness",e.onBeforeCompile=r=>{r.uniforms.trackWetness=i,r.uniforms.trackWetRoughness={value:n},r.uniforms.trackWetDarkening={value:t},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float trackRainExposure;
varying float vTrackRainExposure;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTrackRainExposure = trackRainExposure;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying float vTrackRainExposure;
        uniform float trackWetness;
        uniform float trackWetRoughness;
        uniform float trackWetDarkening;`).replace("#include <color_fragment>",`#include <color_fragment>
        float localWetness = trackWetness * vTrackRainExposure;
        diffuseColor.rgb *= 1.0 - trackWetDarkening * localWetness;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, trackWetRoughness, localWetness);`)},e}function Qr(e,n){const t=e.userData.wetSurface;if(t){if(t.wetness){t.wetness.value=n;return}e.roughness=At.lerp(t.dryRoughness,t.minimumRoughness,n),e.color.copy(t.color).multiplyScalar(1-t.darkening*n)}}function Uu(e,n,t,i){const r=n[0]-e[0],a=n[2]-e[2];for(let l=0;l<t.length;l+=2){const s=(l+2)%t.length,h=t[s]-t[l],p=t[s+1]-t[l+1],g=r*p-a*h;if(Math.abs(g)<1e-7)continue;const E=t[l]-e[0],u=t[l+1]-e[2],v=(E*p-u*h)/g,x=(E*a-u*r)/g;v>0&&v<1&&x>=0&&x<=1&&i.push(v)}}function Du(e,n,t,i,r=0){const a=[0,1],l=n[0]-e[0],s=n[2]-e[2],h=Math.hypot(l,s)||1,p=-s/h*r,g=l/h*r,E=r?[-1,0,1]:[0],u=(d,c,o,R)=>E.some(T=>{const S=d+T*p,b=c+T*g;return Xn(S,b,o)&&!R.some(C=>Xn(S,b,C))}),v=[];for(const d of t){const{2:c,8:o,9:R}=d;if(c==="platform"||c==="roof")continue;const[T,S]=i(d),b=S+(r?.85:0);if(b<Math.min(e[1],n[1])||T>Math.max(e[1],n[1])+2.85)continue;const C=[];for(const U of E){const M=[e[0]+U*p,e[1],e[2]+U*g],m=[n[0]+U*p,n[1],n[2]+U*g];for(const w of[o,...R])Uu(M,m,w,C)}if(!C.length&&!u(e[0],e[2],o,R))continue;const P=n[1]-e[1];if(Math.abs(P)>1e-6)for(const U of[b,T-2.85]){const M=(U-e[1])/P;M>0&&M<1&&C.push(M)}a.push(...C),v.push({outer:o,holes:R,bottom:T,top:b})}if(!v.length)return[[0,1]];a.sort((d,c)=>d-c);const x=[];for(let d=1;d<a.length;d++){const c=a[d-1],o=a[d];if(o-c<1e-6)continue;const R=(c+o)/2,T=e[0]+(n[0]-e[0])*R,S=e[1]+(n[1]-e[1])*R,b=e[2]+(n[2]-e[2])*R;v.some(({outer:C,holes:P,bottom:U,top:M})=>S<=M&&S+2.85>=U&&u(T,b,C,P))||x.push([c,o])}return x}class mi{points=[];colors=[];clip;triangle(n,t,i,r){if(!this.clip){this.write(n,t,i,r);return}for(const[a,...l]of this.clip([n,t,i]))for(let s=0;s+1<l.length;s++)this.write(a,l[s],l[s+1],r)}write(n,t,i,r){this.points.push(...n,...t,...i);for(let a=0;a<3;a++)this.colors.push(r.r,r.g,r.b)}quad(n,t,i,r,a){this.triangle(n,t,i,a),this.triangle(n,i,r,a)}plane(n,t,i,r){const a=p=>{const g=[];for(let E=0;E<p.length;E+=2)g.push(new dt(p[E],p[E+1]));return g},l=a(n),s=t.map(a),h=[...l,...s.flat()].map(({x:p,y:g})=>[p,i(p,g),g]);for(const[p,g,E]of hs.triangulateShape(l,s))this.triangle(h[p],h[E],h[g],r)}add(n,t=.88){if(!this.points.length)return;const i=new Pt;i.setAttribute("position",new wt(this.points,3)),i.setAttribute("color",new wt(this.colors,3)),i.computeVertexNormals();const r=new Ft({vertexColors:!0,roughness:t,side:_t});return n.add(new et(i,r)),r}}const Iu={sentral:"#b1ab9c",mall:"#7b8d93",tbs:"#c8c1ae",station:"#9b9f91",metro:"#a2aeb1",bus:"#b8b6a8",parking:"#9d9686",depot:"#a0aaa2",t1:"#bac2bc",tower:"#b6b5ac",towerGlass:"#34605b",pier:"#b1bcb7",hotel:"#c7b89d",platform:"#8f9b98",gateway:"#b5beb9",t2:"#b4c0c3",roof:"#a7aeac",housing:"#a49279",urban:"#8d999e"},Jr={sentral:"#a35f48",tbs:"#2d807b",station:"#28756d",metro:"#497d95",bus:"#2a7773",depot:"#527064",t1:"#63848a",gateway:"#476d7e",t2:"#3e778a",pier:"#547986",hotel:"#836f59",platform:"#2c716e"},Bi=new pe("#484b50"),Nu=new pe("#575753"),Yt=new pe("#91938c"),Ou=new pe("#d8d4ba"),Da=new pe("#396c68"),jt=["#3d5865","#476470","#546d74","#334e5c"].map(e=>new pe(e)),Fu=new pe("#c8c4b2"),Bu=new pe("#d5ad47"),Hu=new pe("#a2a49b"),Gu=new pe("#5b594e"),Vu=new pe("#536466"),_i=new pe("#889398"),ku=new Set(["platform","roof"]);function en(e,n,t,i,r,a,l){const s=t[0]-n[0],h=t[2]-n[2],p=Math.hypot(s,h);if(p<.005)return;const g=-h/p,E=s/p;Ia(e,n,t,[g,E],[g,E],i,r,a,l)}function Ia(e,n,t,i,r,a,l,s,h){const p=s-a/2,g=s+a/2,E=yn(n,i,p),u=yn(n,i,g),v=yn(t,r,p),x=yn(t,r,g);e.quad(E,v,x,u,h),!(l<=0)&&(e.quad(E,Qt(E,-l),Qt(v,-l),v,h),e.quad(u,x,Qt(x,-l),Qt(u,-l),h))}function Qt(e,n){return[e[0],e[1]+n,e[2]]}function gi(e,n,t){return[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t,e[2]+(n[2]-e[2])*t]}function Nn(e,n,t,i,r,a,l=!1){const s=[];for(let S=0;S<n.length;S+=2){const b=(S+2)%n.length,C=n[b]-n[S],P=n[b+1]-n[S+1];s.push({dx:C,dz:P,span:Math.hypot(C,P)})}const h=s.reduce((S,b)=>S.span>=b.span?S:b),p=h.dx/h.span,g=h.dz/h.span,E=-g,u=p,v=(S,b)=>[S*p+b*g,S*E+b*u],x=[];for(let S=0;S<n.length;S+=2)x.push(v(n[S],n[S+1]));const d=Math.min(...x.map(S=>S[0])),c=Math.max(...x.map(S=>S[0])),o=Math.min(...x.map(S=>S[1])),R=Math.max(...x.map(S=>S[1])),T=(S,b)=>[S*p+b*E,S*g+b*u];for(let S=d+.35;S+i<c;S+=i)for(let b=o+.35;b+i<R;b+=i){const C=i*.49,P=S+C,U=b+C;if(![[-C,-C],[-C,C],[C,-C],[C,C],[0,0]].every(([m,w])=>{const[V,z]=T(P+m,U+w);return Xn(V,z,n)}))continue;const M=(m,w)=>{const[V,z]=T(P+m*C*.98,U+w*C*.98),G=l?r*(.24+.76*(1-m*m)):r*(.12+.8*m*m*w*w+.18*(1-Math.abs(m*w)));return[V,t+G,z]};for(let m=-1;m<1;m+=.5)for(let w=-1;w<1;w+=.5)e.quad(M(m,w),M(m+.5,w),M(m+.5,w+.5),M(m,w+.5),m===-.5&&w===0?jt[2]:a)}}function Na(e,n){const[t,,,,i,r,a,l]=e,s=n(t,a,l),h=(r?Math.max(s.ground+r,s.covered?s.rail+8:-1/0):s.ground)-.28;return[h,Math.max(h+.45,s.ground+i)]}function zu(e,n,t,i,r){const[a,l,s,h,,p,g,E,u,v]=n,[x,d]=Na(n,t),c=new pe(Iu[s]).multiplyScalar(.85+l%21/100),o=c.clone().lerp(new pe("#728083"),.36),R=Jr[s]?new pe(Jr[s]):null,T=r(a),S=!["roof","platform","depot","parking","tower","towerGlass"].includes(s),b=(P,U)=>p?x:Math.min(x,t(a,P,U).ground-.35);let C;for(const P of[u,...v])for(let U=0;U<P.length;U+=2){const M=(U+2)%P.length,m=P[U],w=P[U+1],V=P[M],z=P[M+1],G=V-m,Z=z-w,H=Math.hypot(G,Z);if(H<.3)continue;const ne=(m+V)/2,N=(w+z)/2,re=c.clone().multiplyScalar(.9+(U+l)%9/48),fe=ku.has(s),he=d-.38;if(e.quad([m,fe?he:b(m,w),w],[V,fe?he:b(V,z),z],[V,d,z],[m,d,w],re),s==="platform"&&P===u&&H>5)for(let K=2.5;K<H-1.3;K+=8.4){const Y=K/H,oe=(m+G*Y)*.97+g*.03,Q=(w+Z*Y)*.97+E*.03,se=t(a,oe,Q);se.gap<8||se.ground>he||(en(e,[oe-.13,d,Q],[oe+.13,d,Q],.26,d-se.ground,0,_i),en(e,[oe,d,Q-.13],[oe,d,Q+.13],.26,d-se.ground,0,_i))}if(s==="roof"||s==="tower"||s==="towerGlass"||H<2.65)continue;const Ue=["t1","t2","gateway","tbs","sentral"].includes(s)?4.6:3.5,De=Math.min(R?36:16,Math.max(1,Math.floor(H/(R?4:5.8)))),ye=Math.min(13,Math.max(0,Math.floor((d-x-.7)/Ue))),k=(K,Y,oe,Q,se)=>{const Xe=-Z/H*.026,Fe=G/H*.026,L=(Be,Ee,Ve)=>[m+G*Be+Xe*Ve,Ee,w+Z*Be+Fe*Ve];for(const Be of[-1,1])e.quad(L(K,oe,Be),L(Y,oe,Be),L(Y,oe+Q,Be),L(K,oe+Q,Be),se)};if(S||s==="parking")for(let K=0;K<ye;K++){const Y=x+1.03+K*Ue;for(let oe=0;oe<De;oe++){const Q=s==="parking"?.07:R?.1:.18;k((oe+Q)/De,(oe+1-Q)/De,Y,R?2.35:s==="parking"?1.35:1.45,jt[(l+K+oe)%jt.length])}}if(s==="depot"&&H>12&&H<75){const K=Math.max(1,Math.floor(H/8.2));for(let Y=0;Y<K;Y++){const oe=(Y+.12)/K,Q=(Y+.88)/K;k(oe,Q,x+.32,Math.min(4.8,d-x-1),Vu);for(let se=1;se<=4;se++)k(oe+.012,Q-.012,x+.32+se*.91,.045,_i)}}if(s==="bus"||s==="tbs"||s==="pier")for(let K=0;K<De;K++)k((K+.36)/De,(K+.64)/De,x+.24,Math.min(2.7,d-x-.7),jt[0]);if(R&&k(.025,.975,d-(fe?.34:1.05),fe?.32:.52,R),h&&P===u&&H>8){const Y=Math.hypot(ne-T.x,N-T.z)-Math.min(48,H)*.85;if(!C||Y<C.score){const oe=(T.x-ne)*-Z+(T.z-N)*G<0?-1:1,Q=-Z/H*oe,se=G/H*oe;C={x:ne+Q*.1,z:N+se*.1,face:Math.atan2(Q,se),width:Math.min(H*.9,Math.max(10,h.length*(R?.58:.42))),score:Y}}}}if(e.plane(u,v,()=>d,o),s==="t1"&&Nn(e,u,d,38.4,5.2,new pe("#c4c9bf")),s==="sentral"&&Nn(e,u,d,31,2.8,new pe("#9b9690"),!0),s==="tbs"&&Nn(e,u,d,34,3.5,new pe("#d1d5cc"),!0),(s==="t2"||s==="metro")&&Nn(e,u,d,s==="t2"?39:13,s==="t2"?2.7:1.25,new pe("#b7c2c2"),!0),C){const P=s==="platform"?Math.min(11,C.width):C.width,U=s==="platform"?d-.2:Math.max(x+1.7,d-(R?3.3:2));i(h,C.x,U,C.z,C.face,P)}}function Wu(e,n,t,i){const[r,a,l,s,h]=t;if(a==="field"||a==="forest")return;const p=i(r,l,s),g=a==="lake"?Da:a==="apron"?Yt:Bi;(a==="lake"?n:e).plane(h,[],(u,v)=>{const x=i(r,u,v);return a==="lake"?p.ground+.12:x.ground+.075},g)}function jr(e,n,t){const i=t.get(e);if(i!==void 0)return i;const r=e[5];let a=-1/0;for(let l=0;l+5<r.length;l+=3){const s=Math.max(1,Math.ceil(Math.hypot(r[l+3]-r[l],r[l+4]-r[l+1])/6));for(let h=0;h<=s;h++){const p=h/s,g=n(r[l+2]*(1-p)+r[l+5]*p,r[l]*(1-p)+r[l+3]*p,r[l+1]*(1-p)+r[l+4]*p);g.gap<8+e[3]/2&&(a=Math.max(a,g.rail+7.9))}}return t.set(e,a),a}function Xu(e,n,t,i,r,a,l){const[,s,h,p,g,E]=t,u=s==="road"||s==="street",v=u?qn(E,!1):"",x=u?qn(E,!0):"",d=r.roadBridges.get(v),c=r.roadBridges.get(x),o=d||c?10:21,R=E.slice(0,3);for(let N=3;N<E.length;N+=3){const re=E[N]-E[N-3],fe=E[N+1]-E[N-2],he=E[N+2]-E[N-1],Ue=Math.ceil(Math.hypot(re,fe)/o);for(let De=1;De<=Ue;De++){const ye=De/Ue;R.push(E[N-3]+re*ye,E[N-2]+fe*ye,E[N-1]+he*ye)}}const T=s==="rail"||s==="metro",S=s==="walk",b=s==="runway"||s==="taxi";let C=0,P=-38;const U=Math.max(h,S?1:0),M=U>0?jr(t,i,a):-1/0,m=[],w=[],V=[0],z=[];for(let N=0;N<R.length;N+=3){const re=R[N],fe=R[N+1],he=i(R[N+2],re,fe);z.push(T&&he.gap<7&&(h===0||h<0&&he.covered));const Ue=U>0?Math.max(he.ground+4.6*U+.24,M):he.ground+(s==="river"?.11:.24)+Math.min(h,0)*2.6;m.push([re,Ue,fe]),w.push(he.ground),N&&V.push(V.at(-1)+Math.hypot(re-R[N-3],fe-R[N-2]))}const G=V.at(-1),Z=r.roadJunctions.has(v)?Math.min(p*.7,9):0,H=G-(r.roadJunctions.has(x)?Math.min(p*.7,9):0);if((d||c)&&h>=0){const N=(he,Ue)=>{const De=m[he][1];return(Ue??[]).reduce((ye,k)=>Math.max(ye,w[he]+4.6*k[2]+.24,jr(k,i,a)),De)-De},re=N(0,d),fe=N(m.length-1,c);for(let he=0;he<m.length;he++)m[he]=Qt(m[he],ys(V[he],G,re,fe))}const ne=Ls(m,p/2);for(let N=1;N<m.length;N++){if(z[N-1]||z[N])continue;const re=m[N-1],fe=m[N],he=ne[N-1],Ue=ne[N],De=Math.hypot(fe[0]-re[0],fe[2]-re[2]);if(De<.07)continue;const ye=(Q,se,Xe,Fe,L,Be=0,Ee=0,Ve=1)=>{const xe=Ze=>[he[0]+(Ue[0]-he[0])*Ze,he[1]+(Ue[1]-he[1])*Ze];Ia(Q,Qt(gi(re,fe,Ee),Be),Qt(gi(re,fe,Ve),Be),xe(Ee),xe(Ve),se,Xe,Fe,L)};if(s==="river"){ye(n,p,0,0,Da);continue}if(S){for(const[Q,se]of Du(re,fe,r.nearbyBuildings,l,p/2+.35))if(!((Q>0||se<1)&&(se-Q)*De<.8)){ye(e,p,.115,0,Yt,0,Q,se),ye(e,p+.33,.23,0,Yt,2.85,Q,se);for(const Xe of[-1,1])ye(e,.075,1.95,Xe*(p/2-.04),jt[2],2.48,Q,se),ye(e,.18,.7,Xe*(p/2-.04),Yt,.68,Q,se)}continue}const k=T?Gu:s==="street"?Nu:Bi,K=U>0||u&&Math.max(re[1]-w[N-1],fe[1]-w[N])>1.15;K&&ye(e,p,.61,0,Yt,-.005),ye(e,K?p-.1:p,0,0,k);const Y=Math.max(0,Z-V[N-1]),oe=Math.min(De,H-V[N-1]);if(K&&oe>Y)for(const Q of[-1,1])ye(e,.28,.63,Q*(p/2-.14),Yt,.63,Y/De,oe/De);if(K&&C-P>=39){const Q=gi(re,fe,.5),se=i((R[N*3-1]+R[N*3+2])/2,Q[0],Q[2]);se.gap>9&&Q[1]-se.ground>2.4&&(en(e,[Q[0]-.9,Q[1]-.4,Q[2]],[Q[0]+.9,Q[1]-.4,Q[2]],1.55,Q[1]-se.ground,0,Yt),P=C)}if(T)for(const Q of[-1,1])ye(e,.07,.12,Q*.76,Hu,.18);if((u||b)&&oe>Y){if(s!=="taxi"&&s!=="street")for(const se of[-1,1])ye(e,b?.43:.14,0,se*(p/2-.38),Ou,.022,Y/De,oe/De);s==="taxi"&&ye(e,.28,0,0,Bu,.022);for(let se=1;se<Math.max(b?2:1,g);se++){const Xe=b?0:(se/g-.5)*p,Fe=b?50:12;for(let L=-C%Fe;L<De;L+=Fe){const Be=Math.max(Y,L),Ee=Math.min(oe,L+(b?22:4.5));Be<Ee&&ye(e,b?.56:.12,0,Xe,Fu,.022,Be/De,Ee/De)}}}C+=De}}function qu(e,n,t){const i=[8912,31648,58767],r=new Map,a=["#d9e1db","#469183","#a65d4e","#406689"].map(l=>new pe(l));for(const[l,s,h,p,,g]of n.paths){if(s!=="street"||h!==0||p<3.7||n.roadBridges.has(qn(g,!1))||n.roadBridges.has(qn(g,!0)))continue;const E=i.find(v=>Math.abs(l-v)<115);if(!E)continue;const u=r.get(E)??[];if(r.set(E,u),!(u.length>=5))for(let v=3;v<g.length;v+=3){const x=g[v]-g[v-3],d=g[v+1]-g[v-2],c=Math.hypot(x,d);if(c<17||c>120)continue;const o=(g[v]+g[v-3])/2,R=(g[v+1]+g[v-2])/2,T=t(l,o,R);if(T.gap<16||u.some(P=>Math.hypot(P[0]-o,P[2]-R)<19))continue;const S=[o,T.ground+.26,R];u.push(S);const b=(P,U)=>[o+x*P/c,S[1]+U,R+d*P/c],C=a[u.length%a.length];en(e,b(-5.25,3.27),b(5.25,3.27),2.56,2.85,0,C);for(const P of[-1,1]){en(e,b(-4.9,2.95),b(4.9,2.95),.065,1.08,P*1.3,jt[0]);for(const U of[-3.36,3.31])en(e,b(U-.57,.85),b(U+.57,.85),.36,.84,P*1.1,Bi)}break}}}function Yu(e,n,t){const i=new pe("#d9dfdf"),r=new pe("#b8c7ca"),a=new pe("#28878a"),l=[];for(const[s,h,p,g,E]of n.areas){if(h!=="apron"||s<54800||l.length>=4||l.some(([T,S])=>Math.hypot(T-p,S-g)<46))continue;const u=t(s,p,g).ground+.37;let v=0,x=0;for(let T=0;T<E.length;T+=2){const S=(T+2)%E.length,b=E[S]-E[T],C=E[S+1]-E[T+1];Math.hypot(b,C)>x&&(x=Math.hypot(b,C),v=Math.atan2(b,C))}const d=Math.sin(v),c=Math.cos(v),o=(T,S,b)=>[p+c*T+d*S,u+b,g-d*T+c*S];if(![o(13.6,2,0),o(-13.6,2,0),o(0,14.2,0),o(0,-14.2,0),o(0,0,0)].every(T=>Xn(T[0],T[2],E)))continue;l.push([p,g]);const R=[[-14.2,.28],[-11.9,1.33],[-8.5,1.55],[10.2,1.55],[13,1.12],[14.7,.22]];for(let T=1;T<R.length;T++){const[S,b]=R[T-1],[C,P]=R[T];for(let U=0;U<8;U++){const M=U*Math.PI/4,m=(U+1)*Math.PI/4,w=(V,z,G)=>o(Math.cos(G)*z,V,3.32+Math.sin(G)*z);e.quad(w(S,b,M),w(S,b,m),w(C,P,m),w(C,P,M),T===5&&U<=2?jt[0]:i)}}for(const T of[-1,1])e.quad(o(T,-3.5,3.5),o(T*13.5,1,3.95),o(T*13.6,3.6,3.85),o(T,6.8,3.4),r),e.triangle(o(T,8.8,4.1),o(T*5.2,13,4.3),o(T,13.5,4.05),r),en(e,o(T*4.7,-2.3,3.6),o(T*4.7,2.1,3.6),1.75,1.6,0,i);e.quad(o(0,8.3,4.5),o(0,12,9),o(0,13.9,9.05),o(0,14,4.1),a)}}function Ku(e,n,t,i,r,a){const l=new mi,s=new mi,h=new mi,p=(x,d,c,o,R,T)=>{if(a){const S=Math.max(1,Math.ceil(T/4));for(let b=0;b<=S;b++){const C=T*(b/S-.5);if(a.contains([d+Math.cos(R)*C,c,o-Math.sin(R)*C],.8))return}}i(x,d,c,o,R,T)};for(const x of n.buildings)l.clip=a?.forFootprint(x[8]),zu(l,x,t,p,r);for(const x of n.areas)s.clip=h.clip=a?.forMappedSurface(x[4]),Wu(s,h,x,t);const g=new Map,E=new Map,u=x=>{let d=E.get(x);return d||(d=Na(x,t),E.set(x,d)),d};for(const x of n.paths)s.clip=h.clip=a?.forMappedSurface(x[5],x[3],3),Xu(s,h,x,t,n,g,u);s.clip=void 0,qu(s,n,t),Yu(s,n,t),l.add(e)&&(e.children.at(-1).name="Mapped buildings");const v=s.add(e);v&&yu(v,.38,.29),h.add(e,.26)}const Zu={left:-8.65,right:10.75},On={left:-2.6,right:6.6},$u=8.55,Fn=1,ea=10,Qu=1e-4;function vi(e){return{minX:Math.min(...e.map(n=>n[0])),maxX:Math.max(...e.map(n=>n[0])),minZ:Math.min(...e.map(n=>n[2])),maxZ:Math.max(...e.map(n=>n[2]))}}function ta(e,n){return e.minX<=n.maxX&&e.maxX>=n.minX&&e.minZ<=n.maxZ&&e.maxZ>=n.minZ}function Ju(e,n){return Math.abs(e.position-n)-e.platformLength/2}function Zt(e,n){let t=20;for(const i of e.stations){const r=Ju(i,n);if(r<=4)return 1;t=Math.min(t,r)}return(20-t)/16}function ju(e,n){const t=[],i=[];let r=e.at(-1),a=n(r);for(const l of e){const s=n(l);if(a>=0!=s>=0){const h=a/(a-s),p=[r[0]+(l[0]-r[0])*h,r[1]+(l[1]-r[1])*h,r[2]+(l[2]-r[2])*h];t.push(p),i.push(p)}s>=0?t.push(l):i.push(l),r=l,a=s}return{inside:t,outside:i}}function ep(e,n){if(n.some(r=>e.every(a=>r(a)<0)))return[e];const t=[];let i=e;for(const r of n){const{inside:a,outside:l}=ju(i,r);if(l.length>=3&&t.push(l),a.length<3)break;i=a}return t}class tp{sections=[];surfaceSections=[];constructor(n,t,i=n.structures){const r=[],a=n.stations.find(h=>h.id==="sentral"),l=n.stations.find(h=>h.id==="bandar");a&&l&&r.push([Math.min(a.position,l.position)-40,Math.max(a.position,l.position)+40]);for(const h of n.stations){const p=h.position-h.platformLength/2-3,g=h.position+h.platformLength/2+3;this.addSections(t,p-160,p,On),this.addSections(t,p,g,Zu),this.addSections(t,g,g+160,On),h.id==="putrajaya"&&r.push([p-650,g+650])}for(const[h,p,g]of i)g==="tunnel"&&(this.addSections(t,h-30,p+30,On),r.push([h-30,p+30]));const s=[];for(const[h,p]of r.sort((g,E)=>g[0]-E[0])){const g=s.at(-1);g&&h<=g[1]?g[1]=Math.max(g[1],p):s.push([h,p])}for(const[h,p]of s)this.addSections(t,h,p,On,this.surfaceSections,-.18,7.09)}addSections(n,t,i,{left:r,right:a},l=this.sections,s=-.75,h=$u){for(let p=t;p<i;p+=ea){const g=n(p),E=n(Math.min(p+ea,i)),u=E.x-g.x,v=E.z-g.z,x=Math.hypot(u,v);if(x<Qu)continue;const d=u/x,c=v/x,o=Math.min(g.y,E.y)+s,R=Math.max(g.y,E.y)+h,T=P=>(P[0]-g.x)*d+(P[2]-g.z)*c,S=P=>(P[2]-g.z)*d-(P[0]-g.x)*c,b=[P=>T(P)+Fn,P=>x+Fn-T(P),P=>S(P)-r,P=>a-S(P),P=>P[1]-o,P=>R-P[1]],C=[];for(const P of[r,a])for(const U of[-Fn,x+Fn])C.push([g.x+U*d-P*c,0,g.z+U*c+P*d]);l.push({...vi(C),bottom:o,top:R,planes:b})}}contains(n,t=0){const[i,r,a]=n;return this.sections.some(l=>i>=l.minX-t&&i<=l.maxX+t&&r>=l.bottom-t&&r<=l.top+t&&a>=l.minZ-t&&a<=l.maxZ+t&&l.planes.every(s=>s(n)>=-t))}forFootprint(n){return this.forGeometry(n,this.sections)}forMappedSurface(n,t=0,i=2){return this.forGeometry(n,this.surfaceSections,t/2+1,i)}forGeometry(n,t,i=0,r=2){const a=[];for(let h=0;h<n.length;h+=r)a.push([n[h],0,n[h+1]]);const l=vi(a);l.minX-=i,l.maxX+=i,l.minZ-=i,l.maxZ+=i;const s=t.filter(h=>ta(l,h));if(s.length)return h=>{const p=vi(h),g=Math.min(...h.map(v=>v[1])),E=Math.max(...h.map(v=>v[1]));let u=[h];for(const v of s){if(!u.length)break;v.top<g||v.bottom>E||!ta(p,v)||(u=u.flatMap(x=>ep(x,v.planes)))}return u}}}class np{front=new Ne;rear=new Ne;up=new Ne(0,1,0);basis=new dn;place(n,t,i,r){const{carLength:a,carPitch:l,bogieSpacing:s=a*.7}=n.layout,h=s/2;for(const[p,g]of n.cars.entries()){const E=t-i*(a/2+p*l),u=r(E+i*h),v=r(E-i*h);g.position.copy(u).add(v).multiplyScalar(.5),g.quaternion.setFromRotationMatrix(this.basis.lookAt(v,u,this.up)),g.updateMatrix()}for(const[p,g]of(n.connections??[]).entries())this.front.set(0,1.49,a/2).applyMatrix4(n.cars[p].matrix),this.rear.set(0,1.49,-a/2).applyMatrix4(n.cars[p+1].matrix),g.position.copy(this.front).lerp(this.rear,.5),g.quaternion.setFromRotationMatrix(this.basis.lookAt(this.rear,this.front,this.up)),g.scale.z=this.front.distanceTo(this.rear)+.09}}function Wt(e,n=.74,t=.05){return new Ft({color:e,roughness:n,metalness:t})}function na(e,n,t){const i=document.createElement("canvas");i.width=i.height=512;const r=i.getContext("2d");r.fillStyle="#152124",r.fillRect(0,0,512,512),r.textAlign="center",r.textBaseline="middle";for(let l=0;l<=t;l+=10){const s=(l/t*260+140)*Math.PI/180,h=Math.cos(s),p=Math.sin(s),g=l%20===0;r.beginPath(),r.moveTo(256+h*(g?181:195),256+p*(g?181:195)),r.lineTo(256+h*216,256+p*216),r.strokeStyle=l>n?"#e8a273":"#d8dfcf",r.lineWidth=g?7:3,r.stroke(),g&&(r.font="600 32px sans-serif",r.fillStyle="#e5eddf",r.fillText(String(l),256+h*151,256+p*151))}r.font="600 28px sans-serif",r.fillStyle="#bacdca",r.fillText(e,256,366);const a=new Ra(i);return a.colorSpace=Ui,new mt({map:a,toneMapped:!1})}class ip{constructor(n,t="km/h"){this.limit=n,this.unit=t,this.dialMaximum=Math.ceil((n+10)/20)*20,this.dial=na(t,n,this.dialMaximum),this.root.position.set(0,-.62,-1.49),this.root.rotation.x=.16;const i=new ms;i.moveTo(-1.31,-.45),i.lineTo(1.31,-.45),i.quadraticCurveTo(1.46,-.45,1.46,-.29),i.lineTo(1.46,.42),i.quadraticCurveTo(1.46,.57,1.28,.59),i.lineTo(-1.28,.59),i.quadraticCurveTo(-1.46,.57,-1.46,.42),i.lineTo(-1.46,-.29),i.quadraticCurveTo(-1.46,-.45,-1.31,-.45);const r=new _s(i,{depth:.095,bevelEnabled:!0,bevelThickness:.018,bevelSize:.017,bevelSegments:2});r.rotateX(Math.PI/2),this.root.add(new et(r,this.shell)),this.block(this.root,this.inset,0,.035,-.36,2.52,.08,.11),this.makeGauge(),this.power=this.makeLever(-.38,.02,"#303942"),this.brake=this.makeLever(.38,.02,"#6b5142"),this.makeSwitches()}limit;unit;root=new pt;box=new Cn;round=new Ni(1,1,1,24);shell=Wt("#46535a");inset=Wt("#232e34");grip=Wt("#20262a");steel=Wt("#a3acab",.44,.28);power;brake;needle=new pt;dial;dialMaximum;doorLamp=new mt({color:"#40514d"});brakeLamp=new mt({color:"#593f35"});block(n,t,i,r,a,l,s,h){const p=new et(this.box,t);return p.position.set(i,r,a),p.scale.set(l,s,h),n.add(p),p}cylinder(n,t,i,r,a,l,s){const h=new et(this.round,t);return h.position.set(i,r,a),h.scale.set(l,s,l),n.add(h),h}makeLever(n,t,i){const r=new pt;r.position.set(n,0,t),this.root.add(r),this.block(r,this.inset,0,.018,0,.23,.037,.28),this.block(r,this.steel,0,.039,0,.145,.009,.193),this.block(r,this.grip,0,.045,0,.048,.017,.176);for(const l of[-1,1])for(const s of[-1,1])this.cylinder(r,this.steel,l*.093,.04,s*.111,.011,.007);const a=new pt;a.position.y=.044,r.add(a),this.cylinder(a,this.steel,0,.073,0,.019,.146),this.cylinder(a,Wt(i,.58),0,.151,0,.031,.131).rotation.z=Math.PI/2;for(const l of[-.038,0,.038])this.cylinder(a,this.grip,l,.151,0,.032,.005).rotation.z=Math.PI/2;return a}makeGauge(){const n=new pt;n.position.set(0,.09,-.215),n.rotation.x=-.54,this.root.add(n),this.block(n,this.inset,0,.024,-.009,.314,.272,.093),this.cylinder(n,this.steel,0,.025,.044,.126,.022).rotation.x=Math.PI/2,this.cylinder(n,this.grip,0,.025,.057,.118,.016).rotation.x=Math.PI/2;const t=new et(new Aa(.109,40),this.dial);t.position.set(0,.025,.066),n.add(t),this.needle.position.copy(t.position),n.add(this.needle);const i=new mt({color:"#efb475"});this.block(this.needle,i,.037,0,.003,.104,.006,.004),this.cylinder(n,this.steel,0,.025,.073,.012,.012).rotation.x=Math.PI/2}makeSwitches(){this.block(this.root,this.inset,0,.024,.084,.31,.053,.177);for(const[n,t,i]of[[-.099,"#bbc8bd",this.doorLamp],[0,"#a38042",this.brakeLamp],[.099,"#4d7874",void 0]])this.cylinder(this.root,this.steel,n,.058,.09,.033,.018),this.cylinder(this.root,Wt(t,.54),n,.074,.09,.023,.021),i&&this.cylinder(this.root,i,n,.056,.032,.013,.01);for(const n of[-.67,.67])this.block(this.root,this.inset,n,.022,-.087,.22,.048,.269);for(let n=-3;n<=3;n++)this.block(this.root,this.grip,-.67+n*.024,.051,-.087,.01,.012,.21),this.block(this.root,this.grip,.67+n*.024,.051,-.087,.01,.012,.21);this.cylinder(this.root,this.inset,.64,.018,.164,.053,.033),this.cylinder(this.root,Wt("#a54f47",.58),.64,.056,.164,.045,.05)}setUnit(n){if(n===this.unit)return;const t=na(n,this.limit,this.dialMaximum);this.dial.map?.dispose(),this.dial.map=t.map,t.dispose(),this.unit=n}update(n){const t=n.emergency||n.protection==="intervening";this.power.rotation.x=-.54*n.throttle/Ms,this.brake.rotation.x=.54*(t?1:n.brake/xs),this.needle.rotation.z=At.degToRad(-140-At.clamp(n.speed*3.6/this.dialMaximum,0,1)*260),this.doorLamp.color.set(n.doors?"#83dccd":"#40514d"),this.brakeLamp.color.set(t?"#ff9380":"#593f35")}}function rp(e,n){switch(n.phase){case"ready":return{status:"destination",station:e.stations[e.calls.at(-1)].name};case"overrun":return{status:"interrupted",station:""};case"berth":case"dwelling":return{status:"arrived",station:e.stations[n.stationIndex].name};case"complete":return{status:"terminus",station:e.stations[n.stationIndex].name};default:return{status:"next",station:e.stations[n.stationIndex].name}}}const Vn=126,ia=2.45,ap=6.34,gn=72,yt=16;function sn(e,n){const t=Math.abs(e)/(Vn/2),i=5.25*Math.exp(-((t/.29)**2)),r=2.76*t**5,a=Math.sin(Math.PI*n)**.8*(1.22+.5*(1-t));return 3.68+i+r+a+.22*n}function op(e,n,t,i,r){const a=[],l=[],s=[],h=[],p=[],g=[],E=new pe("#c4c3bd"),u=new pe("#565e64"),v=(S,b,C=0)=>{const P=.25*(Math.abs(S)/(Vn/2))**7;return n(t+S,i+r*b*(ap+P),sn(S,b)+C)},x=[[-Vn/2,-ia],[ia,Vn/2]],d=(S,...b)=>{for(const C of b)S.push(C.x,C.y,C.z)},c=(S,b)=>{const C=S.clone(),P=b.clone();C.y-=.16,P.y-=.16,d(g,S,b,C,b,P,C),d(p,S,b)};for(const[S,b]of x){const C=a.length/3;for(let P=0;P<=gn;P++){const U=At.lerp(S,b,P/gn);for(let m=0;m<=yt;m++){const w=m/yt,V=v(U,w);a.push(V.x,V.y,V.z);const z=Math.abs(U)>27&&Math.abs(U)<48&&w>.27&&w<.67,G=.94+.065*(P%3)/2,Z=z?u:E;if(s.push(Z.r*G,Z.g*G,Z.b*G),P>0&&m>0){const H=C+P*(yt+1)+m,ne=H-yt-2,N=ne+1,re=H-1;r>0?l.push(ne,N,re,N,H,re):l.push(ne,re,N,N,re,H)}}if(P%2===0)for(let m=0;m<yt;m++)d(h,v(U,m/yt,.025),v(U,(m+1)/yt,.025));const M=At.lerp(S,b,(P+1)/gn);if(P<gn)for(const m of[0,1])c(v(U,m),v(M,m));if(P===0||P===gn)for(let m=0;m<yt;m++)c(v(U,m/yt),v(U,(m+1)/yt))}}const o=new Pt;o.setIndex(l),o.setAttribute("position",new wt(a,3)),o.setAttribute("color",new wt(s,3)),o.computeVertexNormals();const R=new et(o,new Ft({vertexColors:!0,side:_t,metalness:.23,roughness:.55}));R.name="Salak Tinggi wave canopy",e.add(R);const T=new Pt;T.setAttribute("position",new wt(g,3)),T.computeVertexNormals(),e.add(new et(T,new Ft({color:"#adb0ab",side:_t,roughness:.75})));for(const[S,b]of[[h,"#808683"],[p,"#596160"]]){const C=new Pt;C.setAttribute("position",new wt(S,3)),e.add(new Ii(C,new gs({color:b})))}}function sp(e,n,t,i,r,a){const l=new Map,s=new Cn,h=new Ni(.5,.5,1,12).rotateX(Math.PI/2),p=new Ne(0,0,1),g=new ba,E=(u,v,x,d,c)=>{const o=new Ne().subVectors(x,v);g.position.copy(v).lerp(x,.5),g.scale.set(d,c,o.length()+.005),g.quaternion.setFromUnitVectors(p,o.normalize()),g.updateMatrix();const R=l.get(u)??[];R.push(g.matrix.clone()),l.set(u,R)};for(const[u,v]of[[-1.98,-1],[5.88,1]]){op(e,n,i,u+v*.06,v);const x=d=>u+v*d;for(let d=t-r/2;d<t+r/2;d+=4){const c=Math.min(d+4,t+r/2);E("#a5a49b",n(d,x(3.05),.15),n(c,x(3.05),.15),6.1,1),E("#ddd1ba",n(d,x(.15),.654),n(c,x(.15),.654),.3,.038),E("#dfac42",n(d,x(.56),.675),n(c,x(.56),.675),.27,.037),E("#7f8179",n(d,x(.72),.66),n(d,x(5.96),.66),.034,.018)}for(const d of[-55,-43,-31,-19,-7,7,19,31,43,55]){const c=i+d;for(const[o,R]of[[1,.15],[5.5,.86]]){const T=sn(d,R)-.19;E("#abb4b2",n(c,x(o),.64),n(c,x(o),T),.28,.29),E("#6b7572",n(c-.28,x(o),.8),n(c+.28,x(o),.8),.52,.3)}if(E("#899391",n(c,x(.94),sn(d,.14)-.2),n(c,x(5.55),sn(d,.87)-.2),.24,.26),E("#f4dfb5",n(c-1.22,x(1.4),sn(d,.2)-.3),n(c+1.22,x(1.4),sn(d,.2)-.3),.18,.1),Math.abs(d)===31||Math.abs(d)===43){const o=x(4.8);E("#787d77",n(c-1.1,o,1.13),n(c+1.1,o,1.13),.48,.12);for(const R of[c-.82,c+.82])E("#53605d",n(R,o,.66),n(R,o,1.11),.14,.15)}}for(const d of[-43,32])a(i+d,x(1),2.69,v)}for(const[u,v]of l){const x=u==="#f4dfb5"?new mt({color:u}):new Ft({color:u,roughness:.81}),d=new Oi(u==="#abb4b2"?h:s,x,v.length);v.forEach((c,o)=>d.setMatrixAt(o,c)),d.computeBoundingSphere(),e.add(d)}}function cp(e){const n=Ts(e),t=e.structures.filter(([i,r,a])=>a==="bridge"&&!n.some(([l,s])=>l<=i&&r<=s));return[...n,...t].sort((i,r)=>i[0]-r[0])}function lp(e,n,t,i,r,a,l){const s=[],h=[],p=[],g=new pe("#384149"),E=new pe("#424c53"),u=Math.max(1,Math.ceil((r-i)/4)),v=3,x=u+1;for(let T=0;T<x;T++){const S=At.lerp(i,r,T/u),b=-7.19-1.7*Zt(n,S),C=10.185,P=[[b,-.78],[b,7.12],[b,7.12],[C,7.12],[C,7.12],[C,-.78]];for(const[U,[M,m]]of P.entries()){const w=t(S,M,m);s.push(w.x,w.y,w.z);const V=U===2||U===3?g:E;p.push(V.r,V.g,V.b)}if(T>0)for(let U=0;U<v;U++){const M=2*(T*v+U),m=M-v*2;h.push(m,m+1,M,m+1,M+1,M)}}const d=new Pt;d.setIndex(h),d.setAttribute("position",new wt(s,3)),d.setAttribute("color",new wt(p,3));const c=new et(d,new mt({vertexColors:!0,side:_t}));c.name="tunnel lining",e.add(c);const o=[],R=T=>{const S=-7.19-1.7*Zt(n,T),b=10.185,C=[[[S-.48,-.78],[S,-.78],[S,7.12],[S-.48,7.12]],[[S-.48,7.12],[b+.48,7.12],[b+.48,7.55],[S-.48,7.55]],[[b,-.78],[b+.48,-.78],[b+.48,7.12],[b,7.12]]];for(const[P,U,M,m]of C)for(const[w,V]of[P,U,M,P,M,m]){const z=t(T,w,V);o.push(z.x,z.y,z.z)}};if(a&&R(i),l&&R(r),o.length){const T=new Pt;T.setAttribute("position",new wt(o,3)),T.computeVertexNormals(),e.add(new et(T,new Ft({color:"#858883",side:_t,roughness:.8})))}}function fp(e,n){return e.find(t=>Math.abs(t.position-n)<=t.platformLength/2)}function dp(e,n){const t=At.radToDeg(2*Math.atan2(8,e));return Math.min(n,Math.max(4,t))}const ra=["cab","window","overview","chase","passenger"],an=new ba,up=new Ne(0,1,0),pp=new Ne(0,0,1),Si=546,ut=new Cn(1,1,1),aa=new Ni(.24,.43,1,7),Ei=new Es(1,1),bn=new Pt;bn.setAttribute("position",new wt([0,0,0,.69,.4,-.23,1.48,.48,0,.69,.4,.23,2.23,.21,0,2.9,-.42,0],3));bn.setIndex([0,1,2,0,2,3,1,4,2,2,4,3,2,4,5]);bn.computeVertexNormals();function Ye(e,n=.86){return new Ft({color:e,roughness:n})}function st(e,n,t,i,r,a,l,s){const h=new et(ut,n);return h.position.set(t,i,r),h.scale.set(a,l,s),e.add(h),h}function xt(e,n,t,i,r,a,l=0){return{p:new Ne(e,n,t),s:new Ne(i,r,a),yaw:l}}function at(e,n,t,i){const r=new Ne().subVectors(n,e),a=r.length();return r.z<0&&r.negate(),{p:e.clone().lerp(n,.5),s:new Ne(t,i,a+.015),q:new Ta().setFromUnitVectors(pp,r.normalize())}}function Tt(e,n,t,i){const r=new Oi(n,t,i.length);for(const[a,l]of i.entries())an.position.copy(l.p),an.scale.copy(l.s),l.q?an.quaternion.copy(l.q):an.quaternion.setFromAxisAngle(up,l.yaw??0),an.updateMatrix(),r.setMatrixAt(a,an.matrix),l.color&&r.setColorAt(a,l.color);r.computeBoundingSphere(),e.add(r)}function Xt(e,n,t,i){const r=n.clone();r.setAttribute("trackRainExposure",new Ss(Float32Array.from(i,a=>a.rainExposure),1)),Tt(e,r,t,i)}function oa(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}class gp{constructor(n,t,i,r,a=As,l="km/h"){this.host=n,this.route=t,this.corridor=i,this.models=r,this.quality=a,this.desk=new ip(t.designSpeed,l),this.renderer=new hu({antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=xa,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.setAttribute("aria-hidden","true"),n.append(this.renderer.domElement),this.atmosphere=new Lu(this.scene,this.rig,this.cab),this.applyQuality(),this.structures=cp(t),this.trackExposure=Rs(t),this.stationClearance=new tp(t,h=>this.track(h),this.structures),this.trafficModels.set("preceding",[r.preceding]),this.trafficModels.set("opposing",[r.opposing]),this.playerTrain=r.player;const s=this.playerTrain.observation;this.coach=s?.car??null,this.passengerCoaches=s?.coaches??(s?[s.car]:[]),this.scene.add(this.rig,r.preceding.root,r.opposing.root,this.playerTrain.root),this.rig.add(this.camera,this.cab),this.camera.rotation.x=-.027,this.makeCab(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(n),this.resize()}host;route;corridor;models;scene=new vs;camera=new En(56,1,.14,1550);overviewWideFov=56;rig=new pt;cab=new pt;desk;renderer;observer;atmosphere;stationClearance;structures;trackExposure;wiper=new pt;wetness=0;chunkSurfaces=new WeakMap;chunks=new Map;signalHeads=new Map;lastChunk=Number.NaN;quality;sampleCache;mode="cab";photo=null;seat="leftSeat";coach;passengerCoaches;aim=new Ne;lastInspection=null;siding=null;switchBlades=null;trafficModels=new Map;playerTrain;doorAmount=0;lastDraw=0;trainPlacement=new np;frame(n){const t=this.sampleCache?.get(n);if(t)return t;const{x:i,z:r}=this.route.point(n),a=this.route.point(n-4),l=this.route.point(n+4),s=l.x-a.x,h=l.z-a.z,p=Math.hypot(s,h)||1,g={x:i,y:this.route.elevation(n)+this.corridor.railDatum(this.route,n),z:r,nx:-h/p,nz:s/p};return this.sampleCache?.set(n,g),g}track(n,t=0,i=0){const r=this.frame(n);return new Ne(r.x+t*r.nx,r.y+i,r.z+t*r.nz)}groundOffset(n,t,i,r){const a=this.frame(n),l=Math.min(1,Math.max(0,(Math.abs(t)-7)/48)),s=this.corridor.groundElevation(i??a.x+a.nx*t,r??a.z+a.nz*t),h=Math.max(-38,Math.min(60,s-a.y)),p=.36*Math.sin(n*.038+t*.041)+.21*Math.cos(t*.093-n*.028),g=this.structures.find(([x,d,c])=>c==="bridge"&&n>=x&&n<=d),E=g?Math.min(6.5,Math.min(n-g[0],g[1]-n)*.25):0,u=-.6+l*(h+p)-E*(1-l),v=Math.max(0,Math.min(1,(14-Math.abs(t))/4.5));return u>-.55&&v?At.lerp(u,-.55,v*Zt(this.route,n)):u}terrainAt(n,t,i){const r=this.corridor.position(this.route,n),a=this.frame(r),l=(t-a.x)*a.nz-(i-a.z)*a.nx,s=r+At.clamp(l,-95,95),h=this.frame(s),p=(t-h.x)*h.nx+(i-h.z)*h.nz,g=Math.hypot(t-h.x,i-h.z),E=this.inTunnel(s);return{ground:h.y+this.groundOffset(s,p,t,i),rail:h.y,gap:g,covered:E}}updateChunks(n){const t=Math.floor(n/Si);if(t===this.lastChunk)return;this.lastChunk=t;const i=Rr[this.quality].ahead;for(const[r,a]of this.chunks)if(!(r>=t-1&&r<=t+i)){this.switchBlades?.parent===a&&(this.switchBlades=null),this.scene.remove(a),this.disposeMeshes(a),this.chunks.delete(r);for(const[l,s]of this.signalHeads)s.chunk===r&&this.signalHeads.delete(l)}for(let r=t-1;r<=t+i;r++){if(this.chunks.has(r))continue;const a=r*Si,l=a+Si,s=new pt;this.sampleCache=new Map;const h=this.corridor.region(this.route,a,l);this.makeTerrain(s,a,l,h),this.makeRailway(s,a,l),this.makeScenery(s,a,l,h),Ku(s,h,(g,E,u)=>this.terrainAt(g,E,u),(g,E,u,v,x,d)=>{const c=new pt;c.position.set(E,u,v),c.rotation.y=x,this.sign(c,g,0,0,0,d,Math.max(1.45,d*.11),"#1f5061","#fff4d3"),s.add(c)},g=>this.route.point(this.corridor.position(this.route,g)),this.stationClearance),this.makeStructures(s,a,l),this.makeSignals(s,r,a,l),this.makeSiding(s,a,l),this.sampleCache=void 0;const p=[];s.traverse(g=>{!(g instanceof et)||!(g.material instanceof Ft)||!g.material.userData.wetSurface||(p.push(g.material),Qr(g.material,this.wetness))}),this.chunkSurfaces.set(s,p),this.chunks.set(r,s),this.scene.add(s)}}makeSiding(n,t,i){const r=this.siding;if(!r||r.end<t||r.from>=i)return;const a=[],l=[],s=[],h=[],p=u=>si(r,u),g=Math.max(0,Math.ceil((t-r.from)/2.7));for(let u=r.from+g*2.7;u<Math.min(i,r.end);u+=2.7){const v=Math.min(u+2.7,r.end),x=(u+v)/2,d=this.trackExposure(x,x);p(u)<-2.6&&s.push({...at(this.track(u,p(u),-.3),this.track(v,p(v),-.3),2.47,.37),rainExposure:d});for(const c of[-.75,.75])a.push({...at(this.track(u,p(u)+c,.055),this.track(v,p(v)+c,.055),.069,.13),rainExposure:d});u>=r.from+74&&h.push(at(this.track(u,p(u),5.73),this.track(v,p(v),5.73),.021,.021))}const E=Math.max(0,Math.ceil((t-r.from)/.76));for(let u=r.from+E*.76;u<Math.min(i,r.end);u+=.76){const v=this.track(u,p(u),-.066);l.push({...xt(v.x,v.y,v.z,2.15,.15,.25,this.signHeading(u)),rainExposure:this.trackExposure(u,u)})}if(Xt(n,ut,zt(Ye("#8e9996",.38),.16,.14),a),s.length&&Xt(n,ut,zt(Ye("#5c564a"),.63,.32),s),Xt(n,ut,zt(Ye("#777367"),.46,.3),l),Tt(n,ut,Ye("#404b41"),h),r.from>=t&&r.from<i){const u=new pt,v=r.from+2.8;u.position.copy(this.track(v,-.04,.125)),u.rotation.y=this.signHeading(v);const x=Ye("#bac6bf",.39);for(const c of[-.61,.61])st(u,x,c,0,-1.95,.067,.072,5.8);const d=this.track(v,-1.65,.18);st(n,Ye("#716d4f"),d.x,d.y,d.z,.68,.43,.66),n.add(u),this.switchBlades=u}if(r.end>=t&&r.end<i){const u=this.track(r.end,p(r.end),.57);st(n,Ye("#7e4840"),u.x,u.y,u.z,2.43,1.03,.48).rotation.y=this.signHeading(r.end);const v=new pt;v.position.copy(this.track(r.end,p(r.end)-1.54)),v.rotation.y=this.signHeading(r.end),st(v,Ye("#6e7167"),0,.73,0,.08,1.47,.09),this.sign(v,"SIDING",0,1.51,0,1.12,.33,"#465255","#fff2d2"),n.add(v)}}makeSignals(n,t,i,r){const a=this.route.signals.filter(h=>h.position>=i&&h.position<r);if(!a.length)return;const l=Ye("#777d77"),s=Ye("#252c2e");for(const h of a){const p=h.position,g=new pt;g.position.copy(this.track(p,-2.9)),g.rotation.y=this.signHeading(p),n.add(g),st(g,l,0,1.55,0,.18,3.1,.2),st(g,s,0,3.31,.08,.49,1.44,.24),st(g,s,0,4.08,.19,.57,.14,.4),this.sign(g,"S"+(h.id+1),0,2.23,.17,.44,.225,"#223435","#fff1cb");const E=new Aa(.145,18),u=v=>{const x=new mt({color:"#232729"}),d=new et(E,x);return d.position.set(0,v,.209),g.add(d),x};this.signalHeads.set(h.id,{chunk:t,lenses:{danger:u(3.72),caution:u(3.31),clear:u(2.9)}})}}makeTerrain(n,t,i,r){const a=[],l=[],s=[],h=[-850,-620,-450,-360,-250,-180,-128,-96,-72,-54,-40,-30,-24,-18,-13,-9,-7,-5,0,5,7,9,13,18,24,30,40,54,72,96,128,180,250,360,450,620,850];for(let g=t,E=0;g<=i;g+=7,E++)for(const[u,v]of h.entries()){const x=this.track(g,v,this.groundOffset(g,v));a.push(x.x,x.y,x.z);const d=.5+.5*Math.sin(g*1.89+v*2.48+Math.sin(g*.63+v)),c=this.corridor.cover(r,x.x,x.z);c==="lake"&&Math.abs(v)>11&&(a[a.length-2]-=.95);const o=new pe().setHSL(.225+d*.066,.42+d*.2,.16+d*.105);if((c==="solid"||c==="lot"||c==="apron")&&o.setHSL(.12,.08,.22+d*.07),c==="lake"&&o.setHSL(.45,.22,.21+d*.05),c==="forest"&&o.multiplyScalar(.8),c==="field"&&o.setHSL(.205+d*.04,.39,.19+d*.075),Math.abs(v)<7&&o.setHSL(.135,.19,.17+d*.07),this.inTunnel(g)&&o.setHSL(.11,.11,.13+d*.03),l.push(o.r,o.g,o.b),u>0&&E>0){const R=E*h.length+u;s.push(R-h.length-1,R-h.length,R-1,R-h.length,R,R-1)}}const p=new Pt;p.setAttribute("position",new wt(a,3)),p.setAttribute("color",new wt(l,3)),p.setIndex(s),p.computeVertexNormals(),n.add(new et(p,new Ft({vertexColors:!0,roughness:1})))}makeRailway(n,t,i){const r=[],a=[],l=[],s=[],h=[],p=[],g=[],E=[],u=[],v=oa(213+t);for(let d=t;d<i;d+=3){const c=this.trackExposure(d+1.5,d+1.5);for(const o of[0,3.9]){l.push({...at(this.track(d,o,-.29),this.track(d+3,o,-.29),2.65,.35),rainExposure:c});for(const R of[-.755,.755])r.push({...at(this.track(d,o+R,.055),this.track(d+3,o+R,.055),.069,.13),rainExposure:c})}}for(let d=Math.ceil(t/.76);d*.76<i;d++){const c=d*.76,o=this.frame(c),R=Math.atan2(-o.nz,o.nx),T=this.trackExposure(c,c);for(const S of[0,3.9]){const b=this.track(c,S,-.066);a.push({...xt(b.x,b.y,b.z,2.16,.15,.25,R),rainExposure:T});const C=this.track(c+v()*.5,S+(v()-.5)*2.55,-.11);s.push({...xt(C.x,C.y,C.z,.09+v()*.14,.06,.09+v()*.15,v()*6),color:new pe().setHSL(.08,.15,.23+v()*.24),rainExposure:T})}}const x=this.route.stations.find(d=>d.id==="salak");for(let d=t;d<i;d+=39){const c=x&&Math.abs(d-x.position)<x.platformLength/2?5.66:6.6,o=this.track(d,c);p.push(xt(o.x,o.y+3.35,o.z,.22,7.45,.24)),E.push(xt(o.x,o.y-.1,o.z,.68,.63,.62)),p.push(at(this.track(d,-1.22,6.58),this.track(d,c,6.58),.145,.16)),p.push(at(this.track(d,c,6.06),this.track(d,c-1.85,6.58),.08,.08));for(const R of[0,3.9])for(let T=0;T<39;T+=6.5){const S=Math.sin(T/39*Math.PI)*.48,b=Math.sin((T+6.5)/39*Math.PI)*.48;h.push(at(this.track(d+T,R,5.73),this.track(d+T+6.5,R,5.73),.022,.022)),h.push(at(this.track(d+T,R,6.51-S),this.track(d+T+6.5,R,6.51-b),.018,.018)),g.push(at(this.track(d+T,R,5.73),this.track(d+T,R,6.51-S),.018,.018))}}for(let d=Math.ceil(t/64)*64;d<i;d+=64){const c=this.track(d,2.03);u.push(xt(c.x,c.y-.08,c.z,.2,.64,.19))}Xt(n,ut,zt(Ye("#8e9996",.38),.16,.14),r),Xt(n,ut,zt(Ye("#6f6b5f"),.46,.3),a),Xt(n,ut,zt(Ye("#57554c"),.63,.32),l),Xt(n,Ei,zt(Ye("#ffffff"),.63,.32),s),Tt(n,ut,Ye("#565e58"),p),Tt(n,ut,Ye("#878376"),E),Tt(n,ut,Ye("#343f37"),h.concat(g)),Tt(n,ut,Ye("#bcb7a2"),u)}besideSiding(n,t){const i=this.siding;return i&&n>=i.from&&n<=i.end&&Math.abs(t-si(i,n))<4}makeScenery(n,t,i,r){const a=oa(52+t),l=[],s=[],h=[],p=[],g=["#38572b","#4c6830","#657a34","#788a3b","#496e46","#274f36"].map(u=>new pe(u));for(let u=t;u<i;u+=4.1){const v=this.route.landscape(u);if(!this.inTunnel(u,5)&&!(v==="city"&&a()<.66||v==="airport"&&a()<.54))for(const x of[-1,1]){const d=9+a()*62,c=u+a()*4;if(this.route.stations.some(U=>Math.abs(c-U.position)<U.platformLength*.62&&d<19)||this.besideSiding(c,x*d))continue;const{x:o,y:R,z:T}=this.track(c,x*d,this.groundOffset(c,x*d));if(this.corridor.occupied(r,o,T))continue;const S=3.6+a()*9.7;l.push(xt(o,R+S*.47,T,.77+S*.049,S,.77+S*.049));const b=g[Math.floor(a()*g.length)];if(a()<.56){const U=a()*6.28;for(let M=0;M<9;M++){const m=.7+a()*.81;h.push({...xt(o,R+S*.97,T,m,m,m,U+M*.698),color:b})}}else for(let U=0;U<4;U++){const M=1.25+S*.19+a();s.push({...xt(o+(a()-.5)*M*1.8,R+S+(a()-.5)*M,T+(a()-.5)*M*1.8,M,M*.68,M,a()*6),color:b})}const C=x*(8+a()*12);if(this.besideSiding(c,C)||Math.abs(C)<11&&Zt(this.route,c))continue;const P=this.track(c,C,this.groundOffset(c,C)+.31);this.corridor.occupied(r,P.x,P.z)||p.push({...xt(P.x,P.y,P.z,1.1+a()*1.25,.48+a()*.77,1.2,a()*6),color:b})}}Tt(n,aa,Ye("#7f7254"),l),Tt(n,Ei,Ye("#ffffff"),s.concat(p));const E=Ye("#ffffff");E.side=_t,Tt(n,bn,E,h);for(const u of this.route.stations)u.position>=t&&u.position<i&&this.makeStation(n,u);for(const{from:u,limit:v}of this.route.speedZones.slice(1)){if(u<t||u>=i)continue;const x=new pt;x.position.copy(this.track(u,2.5)),x.rotation.y=this.signHeading(u),st(x,Ye("#7d8377"),0,.98,0,.08,2,.08),this.sign(x,String(v),0,2.1,0,.8,.6,"#e9d399","#1a2226"),n.add(x)}}makeStructures(n,t,i){const r=[],a=[],l=[],s=[],h=[];for(const[p,g,E]of this.structures)if(!(g<=t||p>=i)){E==="tunnel"&&lp(n,this.route,(u,v,x)=>this.track(u,v,x),Math.max(t,p),Math.min(i,g),p>=t,g<=i);for(let u=Math.max(t,p);u<Math.min(i,g);u+=5){const v=Math.min(u+5,i,g),x=Zt(this.route,u),d=Zt(this.route,v),c=(x+d)/2;if(E==="tunnel")c||s.push(at(this.track(u,-6.78,-.02),this.track(v,-6.78,-.02),.99,.29)),s.push(at(this.track(u,9.51,-.02),this.track(v,9.51,-.02),.99,.29));else{const o=-2.9-5.85*x,R=-2.9-5.85*d;r.push(at(this.track(u,1.95-2.925*x,-.79),this.track(v,1.95-2.925*d,-.79),10.5+5.85*c,.88)),r.push(at(this.track(u,o,.18),this.track(v,R,.18),.26,.64)),r.push(at(this.track(u,6.8,.18),this.track(v,6.8,.18),.26,.64))}}for(let u=Math.ceil(Math.max(t,p)/26)*26;u<Math.min(i,g);u+=26){const v=this.track(u,E==="tunnel"?-5.8:1.95,E==="tunnel"?6.88:-3.45),x=this.signHeading(u);if(E==="tunnel"){for(const d of[-5.8,8.3]){const c=this.track(u,d,6.88);l.push(xt(c.x,c.y,c.z,.24,.13,3.4,x))}for(const d of[-7.12-1.7*Zt(this.route,u),10.12]){const c=this.track(u,d,3.35);h.push(xt(c.x,c.y,c.z,.14,6.8,.22,x))}}else u>=p+5&&u<=g-5&&a.push(xt(v.x,v.y,v.z,2.46,5.5,2,x))}}s.length&&(Tt(n,ut,new mt({color:"#524e49"}),s),Tt(n,ut,new mt({color:"#252e35"}),h),Tt(n,ut,new mt({color:"#f1d3a8"}),l)),r.length&&Tt(n,ut,Ye("#7e827e"),r.concat(a))}sign(n,t,i,r,a,l,s,h,p){const g=document.createElement("canvas");g.width=512,g.height=128;const E=g.getContext("2d");E.fillStyle=h,E.fillRect(0,0,512,128),E.fillStyle=p,E.font="bold 76px Arial",E.textAlign="center",E.textBaseline="middle",E.fillText(t,256,69,465);const u=new Ra(g);u.colorSpace=Ui;const v=new et(new Zn(l,s),new mt({map:u}));v.position.set(i,r,a),n.add(v)}signHeading(n){const{nx:t,nz:i}=this.frame(n);return Math.atan2(-i,t)}makeStation(n,t){const{position:i,name:r,platformLength:a,id:l}=t;if(l==="salak"){const c=this.corridor.position(this.route,46787.1);sp(n,(o,R,T)=>this.track(o,R,T),i,c,a,(o,R,T,S)=>{const b=new pt;b.position.copy(this.track(o,R,T)),b.rotation.y=this.signHeading(o)+(S>0?Math.PI:0),this.sign(b,r,0,0,0,3.25,.76,"#92355c","#fffaf4"),n.add(b)}),this.makeStopSign(n,i);return}const s=l==="sentral"||l==="terminal1"||l==="terminal2",h=Ye(s?"#a6a398":"#8c9185"),p=new mt({color:"#f2d9a2"}),g=Ye("#e4af46"),E=Ye(s?"#354955":l==="bandar"?"#5a7884":l==="putrajaya"?"#808f8d":"#567069"),u=br(t),x=u>0?Ye("#9fa6a6"):null,d=Ye("#c0c0a8");for(let c=-a/2;c<a/2;c+=5){const o=i+c,R=Math.min(i+a/2,o+5),T=[{geometry:at(this.track(o,-5.05,.04),this.track(R,-5.05,.04),6.15,.48),mat:h},{geometry:at(this.track(o,-2.09,.294),this.track(R,-2.09,.294),.18,.026),mat:g},{geometry:at(this.track(o,-5.2,4.4),this.track(R,-5.2,4.4),6.6,.29),mat:E}],S=this.inTunnel(o);x&&!S&&Math.abs(c)<u&&(T.push({geometry:at(this.track(o,1.1,8.04),this.track(R,1.1,8.04),18.9,.75),mat:x}),T.push({geometry:at(this.track(o,8.1,3.22),this.track(R,8.1,3.22),.31,7.48),mat:x}),T.push({geometry:at(this.track(o,2.8,7.57),this.track(R,2.8,7.57),.28,.095),mat:p}));for(const{geometry:b,mat:C}of T)st(n,C,b.p.x,b.p.y,b.p.z,b.s.x,b.s.y,b.s.z).quaternion.copy(b.q);if(Math.round((c+a/2)/5)%3===0){const b=this.track(o,-5.27,2.29);st(n,d,b.x,b.y,b.z,.34,4.15,.37);const C=this.track(o,-3.45,4.19);if(st(n,p,C.x,C.y,C.z,.14,.1,2.8).rotation.y=this.signHeading(o),x&&!S&&Math.abs(c)<a*.41){const P=this.track(o,-7.45,3.96);st(n,d,P.x,P.y,P.z,.53,7.35,.55)}}}for(const c of[-a*.35,21]){const o=new pt;o.position.copy(this.track(i+c,-3.35,3.12)),this.sign(o,r,0,0,0,3,.9,"#155851","#fff4ce");for(const R of[-1.12,1.12])st(o,d,R,.8,-.024,.055,.72,.065);o.rotation.y=this.signHeading(i+c),n.add(o)}this.makeStopSign(n,i)}makeStopSign(n,t){if(t<=0)return;const i=new pt;i.position.copy(this.track(t,-1.62)),i.rotation.y=this.signHeading(t),st(i,Ye("#c0c0a8"),0,.9,0,.09,1.8,.09),this.sign(i,"STOP",0,1.8,0,1.04,.5,"#8a3e2d","#fff4da"),n.add(i)}makeCab(){const n=Ye("#172329");st(this.cab,n,0,-1.13,-2.04,4.6,1.36,.14),st(this.cab,n,0,1.05,-2.05,5,.37,.26);for(const i of[-1,1]){const r=st(this.cab,n,i*1.74,.19,-1.98,.18,1.7,.27);r.rotation.z=i*.085}const t=new mt({color:"#1c2729"});this.wiper.position.set(.31,-.52,-1.945),this.wiper.rotation.z=yi,st(this.wiper,t,0,.31,0,.024,.65,.027),st(this.wiper,t,0,.7,-.013,.038,.58,.023),this.cab.add(this.desk.root,this.wiper)}setSpeedUnit(n){this.desk.setUnit(n)}get benchmarkConfiguration(){const n=this.renderer.domElement;return{quality:this.quality,camera:this.mode,...this.mode==="passenger"&&this.coach!==null?{coach:this.coach+1,seat:this.seat}:{},viewport:[this.host.clientWidth,this.host.clientHeight],buffer:[n.width,n.height]}}get benchmarkRenderer(){const n=this.renderer.getContext(),t=n.getExtension("WEBGL_debug_renderer_info");return String(n.getParameter(t?.UNMASKED_RENDERER_WEBGL??n.RENDERER))}setQuality(n){n!==this.quality&&(this.quality=n,this.lastChunk=Number.NaN,this.applyQuality(),this.resize())}applyQuality(){const{range:n,rainDensity:t}=Rr[this.quality];this.camera.far=n,this.atmosphere.setRenderRange(n,t)}resize(){const{clientWidth:n,clientHeight:t}=this.host;if(!n||!t)return;const i=Math.min(bs(this.quality,devicePixelRatio),this.renderer.capabilities.maxTextureSize/Math.max(n,t));this.renderer.getPixelRatio()!==i&&this.renderer.setPixelRatio(i),this.camera.aspect=n/t;const r=2*Math.atan((this.mode==="overview"?1.43:this.mode==="passenger"?1.91:1.8)/2.02),a=At.radToDeg(2*Math.atan(Math.tan(r/2)/this.camera.aspect));this.camera.fov=this.photo?.fov??Math.min(a,this.inCab?62:90),this.mode==="overview"&&!this.photo&&(this.overviewWideFov=this.camera.fov),this.camera.updateProjectionMatrix(),this.renderer.setSize(n,t,!1)}enterPhoto(n){const t=this.inTunnel(n.position),i=this.track(n.position+(t?-26:10),t?2.8:14,t?4.65:7.9);this.photo=new Cs(i,this.track(n.position-19,0,1.85)),this.playerTrain.root.visible||(this.doorAmount=n.doors?1:0),this.cab.visible=!1,this.resize()}exitPhoto(){this.photo=null,this.setView(this.mode)}movePhoto(n,t){return this.photo?.move(n,t)??!1}rotatePhoto(n,t){this.photo?.rotate(n,t)}zoomPhoto(n){this.photo&&(this.photo.zoom(n),this.camera.fov=this.photo.fov,this.camera.updateProjectionMatrix())}capturePhoto(n,t){return this.photo?(this.resize(),this.draw(n,t),new Promise((i,r)=>this.renderer.domElement.toBlob(a=>{a?i(a):r(new Error("Could not capture the railway scene"))},"image/png"))):Promise.reject(new Error("Photo mode is inactive"))}toggleView(){const n=this.playerTrain.observation?ra:ra.slice(0,-1);return this.setView(n[(n.indexOf(this.mode)+1)%n.length])}setView(n){return this.mode=n==="passenger"&&!this.playerTrain.observation?"cab":n,this.cab.visible=this.mode==="cab",this.resize(),this.mode}nextSeat(){return this.seat=hi[(hi.indexOf(this.seat)+1)%hi.length],this.seat}get currentSeat(){return this.seat}get currentCoach(){return this.coach}setPassengerCoach(n){return this.passengerCoaches.includes(n)&&(this.coach=n),this.coach}get inspectionName(){return this.lastInspection}get inCab(){return this.mode==="cab"}get glassAnimationActive(){return this.inCab&&this.atmosphere.glassAnimationActive}resetWeatherEffects(){this.atmosphere.resetRainMotion()}get insideTrain(){return this.inCab||this.mode==="passenger"}get listeningPosition(){return this.inCab?"cab":this.insideTrain?"passenger":"outside"}inTunnel(n,t=0){return this.structures.some(([i,r,a])=>a==="tunnel"&&n>=i-t&&n<r+t)}listenerPosition(n){const{carLength:t,carPitch:i}=this.playerTrain.layout,r=this.mode==="chase"?26:this.mode==="passenger"&&this.coach!==null?t/2+this.coach*i:0;return n-r}weatherExposed(n){return this.photo&&this.photo.position.y>this.frame(n).y+9?!0:this.mode==="overview"||!this.inTunnel(this.listenerPosition(n))}rainExposed(n){if(!this.weatherExposed(n))return!1;if(this.photo||this.mode==="overview")return!0;const t=this.listenerPosition(n);return!this.route.stations.some(i=>Math.abs(i.position-t)<br(i))}drawOverview(n){const t=fp(this.route.stations,n);if(this.lastInspection=t?.name??null,t){const a=t.position+t.platformLength/2;this.rig.position.copy(this.track(a+16,2,5.1))}else{const a=this.inTunnel(n)||this.inTunnel(n+23);this.rig.position.copy(this.track(n+(a?16:23),a?3:7.1,a?4.6:8.8))}const{carLength:i}=this.playerTrain.layout;this.playerTrain.cars[0].localToWorld(this.aim.set(0,1.8,-i/2));const r=t?dp(this.rig.position.distanceTo(this.aim),this.overviewWideFov):this.overviewWideFov;Math.abs(this.camera.fov-r)>.08&&(this.camera.fov=r,this.camera.updateProjectionMatrix()),this.camera.rotation.set(0,0,0),this.rig.lookAt(this.aim.multiplyScalar(-1).addScaledVector(this.rig.position,2))}placeTrain(n,t,i){const r=a=>t.direction===-1?Ps:i?si(i,a):0;this.trainPlacement.place(n,t.front,t.direction,a=>this.track(a,r(a),.13))}draw(n,t){const{position:i,speed:r}=n,a=n.traffic?.siding??null;this.siding!==a&&(this.siding=a,this.lastChunk=Number.NaN,this.clearChunks());const l=Math.round(t.wet*32)/32;if(l!==this.wetness){this.wetness=l;for(const x of this.chunks.values())for(const d of this.chunkSurfaces.get(x)??[])Qr(d,l)}this.updateChunks(i),this.switchBlades&&a&&this.switchBlades.position.copy(this.track(a.from+2.8,n.traffic?.turnout==="diverging"?-.19:-.04,.125));for(const x of this.trafficModels.values())for(const d of x)d.root.visible=!1;for(const x of n.traffic?.trains??[]){if(Math.abs(x.front-i)>1450)continue;const d=x.service??x.id,c=this.trafficModels.get(d)??[];let o=c.find(R=>!R.root.visible);!o&&x.service&&(o=this.models.createServiceTrain?.(x.service),o&&(c.push(o),this.trafficModels.set(d,c),this.scene.add(o.root))),o&&(o.root.visible=!0,this.placeTrain(o,x,x.id==="preceding"?this.siding:null))}if(this.playerTrain.root.visible=!!this.photo||this.mode==="chase"||this.mode==="overview"||this.mode==="passenger",this.playerTrain.root.visible){this.playerTrain.updatePassengerDisplay&&this.playerTrain.updatePassengerDisplay(rp(this.route,n)),this.placeTrain(this.playerTrain,{front:i,direction:1},null);const x=performance.now(),d=this.photo?0:Math.min(.12,(x-(this.lastDraw||x))/850);this.doorAmount=At.clamp(this.doorAmount+(n.doors?d:-d),0,1),this.playerTrain.animateDoors(this.doorAmount),this.lastDraw=x}const s={danger:"#ff313a",caution:"#ffcd50",clear:"#64ff9b"};for(const[x,d]of this.signalHeads){const c=ws(this.route.signals,x,n.signals.restrictive);if(d.aspect!==c){for(const o of["danger","caution","clear"])d.lenses[o].color.set(o===c?s[o]:"#252a29");d.aspect=c}}if(this.photo){const{position:x,pitch:d,yaw:c}=this.photo;this.rig.position.set(x.x,x.y,x.z),this.rig.rotation.set(d,c,0,"YXZ"),this.camera.rotation.set(0,0,0)}else if(this.mode==="overview")this.drawOverview(i);else if(this.mode==="passenger"&&this.playerTrain.observation&&this.coach!==null){this.lastInspection=null;const x=this.playerTrain.observation,d=this.playerTrain.cars[this.coach],{eye:c,target:o}=x.seats[this.seat];this.rig.position.copy(d.localToWorld(this.rig.position.set(...c))),d.localToWorld(this.aim.set(...o)),this.camera.rotation.set(0,0,0),this.rig.lookAt(this.aim.multiplyScalar(-1).addScaledVector(this.rig.position,2))}else if(this.mode==="chase"){this.lastInspection=null;const x=this.inTunnel(i,26),d=this.route.stations.some(c=>Math.abs(c.position-i)<170);this.rig.position.copy(this.track(i-26,3.3,x||d?4.9:7.5)),this.aim.copy(this.track(i+5,0,2.45)),this.camera.rotation.x=0,this.rig.lookAt(this.aim.multiplyScalar(-1).addScaledVector(this.rig.position,2))}else{this.lastInspection=null;const x=Math.sin(i*.67)*Math.min(r/27,1)*.014;this.rig.position.copy(this.track(i,.09,(this.mode==="cab"?3.18:2.78)+x)),this.camera.rotation.x=-.027,this.rig.rotation.set(0,this.signHeading(i),Math.sin(i*.054)*Math.min(r/30,1)*.003)}const h=!this.weatherExposed(i);this.atmosphere.sky.position.copy(this.rig.position);const g=this.frame(i),E=this.photo||this.mode==="overview"&&this.lastInspection?0:r,u=t.lightning&&(n.phase==="complete"||n.phase==="overrun")?{...t,lightning:0}:t;this.wiper.rotation.z=this.atmosphere.update(u,E,h,!this.photo&&this.mode==="cab",{x:g.nz,z:-g.nx},!this.rainExposed(i)),this.cab.visible&&this.desk.update(n);const v=this.atmosphere.headlight;v.position.copy(this.track(i+.68,0,1.17)),v.target.position.set(v.position.x+g.nz*55,v.position.y-.8,v.position.z-g.nx*55),this.renderer.render(this.scene,this.camera)}clearChunks(){for(const n of this.chunks.values())this.scene.remove(n),this.disposeMeshes(n);this.chunks.clear(),this.signalHeads.clear(),this.switchBlades=null}dispose(){this.observer.disconnect(),this.disposeMeshes(this.scene),this.signalHeads.clear(),this.renderer.dispose(),this.renderer.domElement.remove()}disposeMeshes(n){const t=new Set,i=new Set;n.traverse(r=>{if(!(!(r instanceof et)&&!(r instanceof Ii))){t.add(r.geometry);for(const a of Array.isArray(r.material)?r.material:[r.material])i.add(a);r instanceof Oi&&r.dispose()}});for(const r of t)r!==ut&&r!==aa&&r!==Ei&&r!==bn&&r.dispose();for(const r of i)r instanceof mt&&r.map?.dispose(),r.dispose()}}export{gp as RailwayView};
