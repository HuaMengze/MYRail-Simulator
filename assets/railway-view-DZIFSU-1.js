import{c as Ha,N as Bt,S as yi,C as pe,F as aa,V as Oe,R as Ga,a as Et,w as Fn,M as ln,W as Wi,b as fn,d as ot,L as _n,H as Yn,U as jt,D as _t,B as At,e as Mn,f as Kn,p as Va,E as ka,g as gt,P as Sn,A as za,h as ei,i as Ot,j as kn,k as Ui,l as xn,m as Tn,n as oa,o as Wa,q as rn,r as zn,s as Xa,t as qa,u as hn,O as Ya,v as Ka,x as Za,y as $a,z as Qa,G as Ja,I as ja,J as eo,K as to,Q as no,T as io,X as ro,Y as ao,Z as oo,_ as so,$ as co,a0 as lo,a1 as fo,a2 as ti,a3 as on,a4 as Pn,a5 as uo,a6 as En,a7 as po,a8 as ho,a9 as mo,aa as _o,ab as sa,ac as go,ad as vo,ae as So,af as Eo,ag as We,ah as Mo,ai as xo,aj as To,ak as Dt,al as Pt,am as cn,an as et,ao as ca,ap as $t,aq as Nt,ar as Wn,as as la,at as fa,au as Zn,av as Ao,aw as Ro,ax as bo,ay as da,az as Kt,aA as Co,aB as wo,aC as Po,aD as ua,aE as Lo,aF as pa,aG as ha,aH as ni,aI as ii,aJ as ri,aK as ai,aL as je,aM as Xi,aN as qi,aO as Yi,aP as Ki,aQ as Zi,aR as $i,aS as Qi,aT as Ji,aU as ji,aV as er,aW as tr,aX as nr,aY as ir,aZ as rr,a_ as ar,a$ as or,b0 as sr,b1 as cr,b2 as lr,b3 as fr,b4 as dr,b5 as oi,b6 as ur,b7 as pr,b8 as yo,b9 as hr,ba as mr,bb as _r,bc as Mi,bd as xi,be as Ti,bf as Ai,bg as Ri,bh as bi,bi as Ci,bj as Uo,bk as gr,bl as Do,bm as Bn,bn as Io,bo as vr,bp as Sr,bq as Er,br as wi,bs as Pi,bt as No,bu as ma,bv as Oo,bw as $n,bx as Fo,by as Bo,bz as _a,bA as bn,bB as Mr,bC as ga,bD as va,bE as xr,bF as Sa,bG as An,bH as dn,bI as Ho,bJ as mt,bK as Go,bL as Vo,bM as ko,bN as Tr,bO as St,bP as zo,bQ as Wo,bR as Xo,bS as qo,bT as Yo,bU as Ea,bV as Ko,bW as Zo,bX as $o,bY as Qo,bZ as Jo,b_ as jo,b$ as es,c0 as ts,c1 as ns,c2 as is,c3 as rs,c4 as as,c5 as os,c6 as ss,c7 as cs,c8 as ls,c9 as wt,ca as fs,cb as Di,cc as ds,cd as Ct,ce as Ft,cf as us,cg as ps,ch as pt,ci as Ii,cj as Ma,ck as xa,cl as Ta,cm as Ni,cn as hs,co as ms,cp as _s,cq as gs}from"./three.core-tXpMqBYA.js";import{p as vs,b as Ss,d as Es,q as Ar,s as si,r as Ms,P as xs,a as Ts,o as As}from"./index-DjEBZ0_j.js";import{i as Xn,r as qn,a as Rs,o as Ln,b as bs}from"./corridor-BNW3jXh-.js";function Aa(){let e=null,n=!1,t=null,i=null;function r(a,c){t(a,c),i=e.requestAnimationFrame(r)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function Cs(e){const n=new WeakMap;function t(s,_){const h=s.array,v=s.usage,E=h.byteLength,f=e.createBuffer();e.bindBuffer(_,f),e.bufferData(_,h,v),s.onUploadCallback();let u;if(h instanceof Float32Array)u=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=e.HALF_FLOAT;else if(h instanceof Uint16Array)s.isFloat16BufferAttribute?u=e.HALF_FLOAT:u=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=e.SHORT;else if(h instanceof Uint32Array)u=e.UNSIGNED_INT;else if(h instanceof Int32Array)u=e.INT;else if(h instanceof Int8Array)u=e.BYTE;else if(h instanceof Uint8Array)u=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:s.version,size:E}}function i(s,_,h){const v=_.array,E=_.updateRanges;if(e.bindBuffer(h,s),E.length===0)e.bufferSubData(h,0,v);else{E.sort((u,x)=>u.start-x.start);let f=0;for(let u=1;u<E.length;u++){const x=E[f],p=E[u];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,E[f]=p)}E.length=f+1;for(let u=0,x=E.length;u<x;u++){const p=E[u];e.bufferSubData(h,p.start*v.BYTES_PER_ELEMENT,v,p.start,p.count)}_.clearUpdateRanges()}_.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const _=n.get(s);_&&(e.deleteBuffer(_.buffer),n.delete(s))}function c(s,_){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const v=n.get(s);(!v||v.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const h=n.get(s);if(h===void 0)n.set(s,t(s,_));else if(h.version<s.version){if(h.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,s,_),h.version=s.version}}return{get:r,remove:a,update:c}}var ws=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ps=`#ifdef USE_ALPHAHASH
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
#endif`,Ls=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ys=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Us=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ds=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Is=`#ifdef USE_AOMAP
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
#endif`,Ns=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Os=`#ifdef USE_BATCHING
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
#endif`,Fs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gs=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vs=`#ifdef USE_IRIDESCENCE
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
#endif`,ks=`#ifdef USE_BUMPMAP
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
#endif`,zs=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ws=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ys=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ks=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$s=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qs=`#define PI 3.141592653589793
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
} // validated`,Js=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,js=`vec3 transformedNormal = objectNormal;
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
#endif`,ec=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ic=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rc="gl_FragColor = linearToOutputTexel( gl_FragColor );",ac=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oc=`#ifdef USE_ENVMAP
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
#endif`,sc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cc=`#ifdef USE_ENVMAP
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
#endif`,lc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fc=`#ifdef USE_ENVMAP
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
#endif`,dc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mc=`#ifdef USE_GRADIENTMAP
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
}`,_c=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sc=`uniform bool receiveShadow;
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
#endif`,Ec=`#ifdef USE_ENVMAP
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
#endif`,Mc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ac=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rc=`PhysicalMaterial material;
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
#endif`,bc=`struct PhysicalMaterial {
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
}`,Cc=`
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
#endif`,wc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lc=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yc=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dc=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ic=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fc=`#if defined( USE_POINTS_UV )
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
#endif`,Bc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zc=`#ifdef USE_MORPHTARGETS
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
#endif`,Wc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$c=`#ifdef USE_NORMALMAP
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
#endif`,Qc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,el=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,il=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,al=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ol=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ll=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ul=`float getShadowMask() {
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
}`,pl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hl=`#ifdef USE_SKINNING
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
#endif`,ml=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_l=`#ifdef USE_SKINNING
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
#endif`,gl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,El=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ml=`#ifdef USE_TRANSMISSION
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
#endif`,xl=`#ifdef USE_TRANSMISSION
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
#endif`,Tl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Al=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wl=`uniform sampler2D t2D;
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
}`,Pl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ll=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ul=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dl=`#include <common>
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
}`,Il=`#if DEPTH_PACKING == 3200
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
}`,Nl=`#define DISTANCE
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
}`,Ol=`#define DISTANCE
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
}`,Fl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hl=`uniform float scale;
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
}`,Gl=`uniform vec3 diffuse;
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
}`,Vl=`#include <common>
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
}`,kl=`uniform vec3 diffuse;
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
}`,zl=`#define LAMBERT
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
}`,Wl=`#define LAMBERT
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
}`,Xl=`#define MATCAP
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
}`,ql=`#define MATCAP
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
}`,Yl=`#define NORMAL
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
}`,Kl=`#define NORMAL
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
}`,Zl=`#define PHONG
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
}`,$l=`#define PHONG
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
}`,Ql=`#define STANDARD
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
}`,Jl=`#define STANDARD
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
}`,jl=`#define TOON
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
}`,ef=`#define TOON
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
}`,tf=`uniform float size;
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
}`,nf=`uniform vec3 diffuse;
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
}`,rf=`#include <common>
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
}`,af=`uniform vec3 color;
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
}`,of=`uniform float rotation;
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
}`,sf=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:ws,alphahash_pars_fragment:Ps,alphamap_fragment:Ls,alphamap_pars_fragment:ys,alphatest_fragment:Us,alphatest_pars_fragment:Ds,aomap_fragment:Is,aomap_pars_fragment:Ns,batching_pars_vertex:Os,batching_vertex:Fs,begin_vertex:Bs,beginnormal_vertex:Hs,bsdfs:Gs,iridescence_fragment:Vs,bumpmap_pars_fragment:ks,clipping_planes_fragment:zs,clipping_planes_pars_fragment:Ws,clipping_planes_pars_vertex:Xs,clipping_planes_vertex:qs,color_fragment:Ys,color_pars_fragment:Ks,color_pars_vertex:Zs,color_vertex:$s,common:Qs,cube_uv_reflection_fragment:Js,defaultnormal_vertex:js,displacementmap_pars_vertex:ec,displacementmap_vertex:tc,emissivemap_fragment:nc,emissivemap_pars_fragment:ic,colorspace_fragment:rc,colorspace_pars_fragment:ac,envmap_fragment:oc,envmap_common_pars_fragment:sc,envmap_pars_fragment:cc,envmap_pars_vertex:lc,envmap_physical_pars_fragment:Ec,envmap_vertex:fc,fog_vertex:dc,fog_pars_vertex:uc,fog_fragment:pc,fog_pars_fragment:hc,gradientmap_pars_fragment:mc,lightmap_pars_fragment:_c,lights_lambert_fragment:gc,lights_lambert_pars_fragment:vc,lights_pars_begin:Sc,lights_toon_fragment:Mc,lights_toon_pars_fragment:xc,lights_phong_fragment:Tc,lights_phong_pars_fragment:Ac,lights_physical_fragment:Rc,lights_physical_pars_fragment:bc,lights_fragment_begin:Cc,lights_fragment_maps:wc,lights_fragment_end:Pc,logdepthbuf_fragment:Lc,logdepthbuf_pars_fragment:yc,logdepthbuf_pars_vertex:Uc,logdepthbuf_vertex:Dc,map_fragment:Ic,map_pars_fragment:Nc,map_particle_fragment:Oc,map_particle_pars_fragment:Fc,metalnessmap_fragment:Bc,metalnessmap_pars_fragment:Hc,morphinstance_vertex:Gc,morphcolor_vertex:Vc,morphnormal_vertex:kc,morphtarget_pars_vertex:zc,morphtarget_vertex:Wc,normal_fragment_begin:Xc,normal_fragment_maps:qc,normal_pars_fragment:Yc,normal_pars_vertex:Kc,normal_vertex:Zc,normalmap_pars_fragment:$c,clearcoat_normal_fragment_begin:Qc,clearcoat_normal_fragment_maps:Jc,clearcoat_pars_fragment:jc,iridescence_pars_fragment:el,opaque_fragment:tl,packing:nl,premultiplied_alpha_fragment:il,project_vertex:rl,dithering_fragment:al,dithering_pars_fragment:ol,roughnessmap_fragment:sl,roughnessmap_pars_fragment:cl,shadowmap_pars_fragment:ll,shadowmap_pars_vertex:fl,shadowmap_vertex:dl,shadowmask_pars_fragment:ul,skinbase_vertex:pl,skinning_pars_vertex:hl,skinning_vertex:ml,skinnormal_vertex:_l,specularmap_fragment:gl,specularmap_pars_fragment:vl,tonemapping_fragment:Sl,tonemapping_pars_fragment:El,transmission_fragment:Ml,transmission_pars_fragment:xl,uv_pars_fragment:Tl,uv_pars_vertex:Al,uv_vertex:Rl,worldpos_vertex:bl,background_vert:Cl,background_frag:wl,backgroundCube_vert:Pl,backgroundCube_frag:Ll,cube_vert:yl,cube_frag:Ul,depth_vert:Dl,depth_frag:Il,distanceRGBA_vert:Nl,distanceRGBA_frag:Ol,equirect_vert:Fl,equirect_frag:Bl,linedashed_vert:Hl,linedashed_frag:Gl,meshbasic_vert:Vl,meshbasic_frag:kl,meshlambert_vert:zl,meshlambert_frag:Wl,meshmatcap_vert:Xl,meshmatcap_frag:ql,meshnormal_vert:Yl,meshnormal_frag:Kl,meshphong_vert:Zl,meshphong_frag:$l,meshphysical_vert:Ql,meshphysical_frag:Jl,meshtoon_vert:jl,meshtoon_frag:ef,points_vert:tf,points_frag:nf,shadow_vert:rf,shadow_frag:af,sprite_vert:of,sprite_frag:sf},ce={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ut={basic:{uniforms:St([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:St([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new pe(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:St([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:St([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:St([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new pe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:St([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:St([ce.points,ce.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:St([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:St([ce.common,ce.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:St([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:St([ce.sprite,ce.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:St([ce.common,ce.displacementmap,{referencePosition:{value:new Oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:St([ce.lights,ce.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Ut.physical={uniforms:St([Ut.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const yn={r:0,b:0,g:0},Vt=new ga,cf=new ln;function lf(e,n,t,i,r,a,c){const s=new pe(0);let _=a===!0?0:1,h,v,E=null,f=0,u=null;function x(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?t:n).get(S)),S}function p(T){let S=!1;const w=x(T);w===null?o(s,_):w&&w.isColor&&(o(w,1),S=!0);const R=e.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,c):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(e.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function l(T,S){const w=x(S);w&&(w.isCubeTexture||w.mapping===$n)?(v===void 0&&(v=new et(new bn(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Mr(Ut.backgroundCube.uniforms),vertexShader:Ut.backgroundCube.vertexShader,fragmentShader:Ut.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(R,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(v)),Vt.copy(S.backgroundRotation),Vt.x*=-1,Vt.y*=-1,Vt.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Vt.y*=-1,Vt.z*=-1),v.material.uniforms.envMap.value=w,v.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(cf.makeRotationFromEuler(Vt)),v.material.toneMapped=ot.getTransfer(w.colorSpace)!==je,(E!==w||f!==w.version||u!==e.toneMapping)&&(v.material.needsUpdate=!0,E=w,f=w.version,u=e.toneMapping),v.layers.enableAll(),T.unshift(v,v.geometry,v.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new et(new Zn(2,2),new Dt({name:"BackgroundMaterial",uniforms:Mr(Ut.background.uniforms),vertexShader:Ut.background.vertexShader,fragmentShader:Ut.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=ot.getTransfer(w.colorSpace)!==je,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(E!==w||f!==w.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,E=w,f=w.version,u=e.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function o(T,S){T.getRGB(yn,_a(e)),i.buffers.color.setClear(yn.r,yn.g,yn.b,S,c)}function b(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return s},setClearColor:function(T,S=1){s.set(T),_=S,o(s,_)},getClearAlpha:function(){return _},setClearAlpha:function(T){_=T,o(s,_)},render:p,addToRenderList:l,dispose:b}}function ff(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=f(null);let a=r,c=!1;function s(m,C,V,z,G){let Z=!1;const H=E(z,V,C);a!==H&&(a=H,h(a.object)),Z=u(m,z,V,G),Z&&x(m,z,V,G),G!==null&&n.update(G,e.ELEMENT_ARRAY_BUFFER),(Z||c)&&(c=!1,S(m,C,V,z),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(G).buffer))}function _(){return e.createVertexArray()}function h(m){return e.bindVertexArray(m)}function v(m){return e.deleteVertexArray(m)}function E(m,C,V){const z=V.wireframe===!0;let G=i[m.id];G===void 0&&(G={},i[m.id]=G);let Z=G[C.id];Z===void 0&&(Z={},G[C.id]=Z);let H=Z[z];return H===void 0&&(H=f(_()),Z[z]=H),H}function f(m){const C=[],V=[],z=[];for(let G=0;G<t;G++)C[G]=0,V[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:V,attributeDivisors:z,object:m,attributes:{},index:null}}function u(m,C,V,z){const G=a.attributes,Z=C.attributes;let H=0;const ne=V.getAttributes();for(const N in ne)if(ne[N].location>=0){const fe=G[N];let he=Z[N];if(he===void 0&&(N==="instanceMatrix"&&m.instanceMatrix&&(he=m.instanceMatrix),N==="instanceColor"&&m.instanceColor&&(he=m.instanceColor)),fe===void 0||fe.attribute!==he||he&&fe.data!==he.data)return!0;H++}return a.attributesNum!==H||a.index!==z}function x(m,C,V,z){const G={},Z=C.attributes;let H=0;const ne=V.getAttributes();for(const N in ne)if(ne[N].location>=0){let fe=Z[N];fe===void 0&&(N==="instanceMatrix"&&m.instanceMatrix&&(fe=m.instanceMatrix),N==="instanceColor"&&m.instanceColor&&(fe=m.instanceColor));const he={};he.attribute=fe,fe&&fe.data&&(he.data=fe.data),G[N]=he,H++}a.attributes=G,a.attributesNum=H,a.index=z}function p(){const m=a.newAttributes;for(let C=0,V=m.length;C<V;C++)m[C]=0}function l(m){o(m,0)}function o(m,C){const V=a.newAttributes,z=a.enabledAttributes,G=a.attributeDivisors;V[m]=1,z[m]===0&&(e.enableVertexAttribArray(m),z[m]=1),G[m]!==C&&(e.vertexAttribDivisor(m,C),G[m]=C)}function b(){const m=a.newAttributes,C=a.enabledAttributes;for(let V=0,z=C.length;V<z;V++)C[V]!==m[V]&&(e.disableVertexAttribArray(V),C[V]=0)}function T(m,C,V,z,G,Z,H){H===!0?e.vertexAttribIPointer(m,C,V,G,Z):e.vertexAttribPointer(m,C,V,z,G,Z)}function S(m,C,V,z){p();const G=z.attributes,Z=V.getAttributes(),H=C.defaultAttributeValues;for(const ne in Z){const N=Z[ne];if(N.location>=0){let re=G[ne];if(re===void 0&&(ne==="instanceMatrix"&&m.instanceMatrix&&(re=m.instanceMatrix),ne==="instanceColor"&&m.instanceColor&&(re=m.instanceColor)),re!==void 0){const fe=re.normalized,he=re.itemSize,Ue=n.get(re);if(Ue===void 0)continue;const De=Ue.buffer,ye=Ue.type,k=Ue.bytesPerElement,K=ye===e.INT||ye===e.UNSIGNED_INT||re.gpuType===da;if(re.isInterleavedBufferAttribute){const Y=re.data,oe=Y.stride,Q=re.offset;if(Y.isInstancedInterleavedBuffer){for(let se=0;se<N.locationSize;se++)o(N.location+se,Y.meshPerAttribute);m.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let se=0;se<N.locationSize;se++)l(N.location+se);e.bindBuffer(e.ARRAY_BUFFER,De);for(let se=0;se<N.locationSize;se++)T(N.location+se,he/N.locationSize,ye,fe,oe*k,(Q+he/N.locationSize*se)*k,K)}else{if(re.isInstancedBufferAttribute){for(let Y=0;Y<N.locationSize;Y++)o(N.location+Y,re.meshPerAttribute);m.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Y=0;Y<N.locationSize;Y++)l(N.location+Y);e.bindBuffer(e.ARRAY_BUFFER,De);for(let Y=0;Y<N.locationSize;Y++)T(N.location+Y,he/N.locationSize,ye,fe,he*k,he/N.locationSize*Y*k,K)}}else if(H!==void 0){const fe=H[ne];if(fe!==void 0)switch(fe.length){case 2:e.vertexAttrib2fv(N.location,fe);break;case 3:e.vertexAttrib3fv(N.location,fe);break;case 4:e.vertexAttrib4fv(N.location,fe);break;default:e.vertexAttrib1fv(N.location,fe)}}}}b()}function w(){U();for(const m in i){const C=i[m];for(const V in C){const z=C[V];for(const G in z)v(z[G].object),delete z[G];delete C[V]}delete i[m]}}function R(m){if(i[m.id]===void 0)return;const C=i[m.id];for(const V in C){const z=C[V];for(const G in z)v(z[G].object),delete z[G];delete C[V]}delete i[m.id]}function L(m){for(const C in i){const V=i[C];if(V[m.id]===void 0)continue;const z=V[m.id];for(const G in z)v(z[G].object),delete z[G];delete V[m.id]}}function U(){M(),c=!0,a!==r&&(a=r,h(a.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:U,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:p,enableAttribute:l,disableUnusedAttributes:b}}function df(e,n,t){let i;function r(h){i=h}function a(h,v){e.drawArrays(i,h,v),t.update(v,i,1)}function c(h,v,E){E!==0&&(e.drawArraysInstanced(i,h,v,E),t.update(v,i,E))}function s(h,v,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,v,0,E);let u=0;for(let x=0;x<E;x++)u+=v[x];t.update(u,i,1)}function _(h,v,E,f){if(E===0)return;const u=n.get("WEBGL_multi_draw");if(u===null)for(let x=0;x<h.length;x++)c(h[x],v[x],f[x]);else{u.multiDrawArraysInstancedWEBGL(i,h,0,v,0,f,0,E);let x=0;for(let p=0;p<E;p++)x+=v[p]*f[p];t.update(x,i,1)}}this.setMode=r,this.render=a,this.renderInstances=c,this.renderMultiDraw=s,this.renderMultiDrawInstances=_}function uf(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const L=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function c(L){return!(L!==Ot&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(L){const U=L===Yn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(L!==jt&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Kt&&!U)}function _(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const v=_(h);v!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",v,"instead."),h=v);const E=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),o=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,R=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:_,textureFormatReadable:c,textureTypeReadable:s,precision:h,logarithmicDepthBuffer:E,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:x,maxTextureSize:p,maxCubemapSize:l,maxAttributes:o,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:S,vertexTextures:w,maxSamples:R}}function pf(e){const n=this;let t=null,i=0,r=!1,a=!1;const c=new Eo,s=new We,_={value:null,needsUpdate:!1};this.uniform=_,this.numPlanes=0,this.numIntersection=0,this.init=function(E,f){const u=E.length!==0||f||i!==0||r;return r=f,i=E.length,u},this.beginShadows=function(){a=!0,v(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(E,f){t=v(E,f,0)},this.setState=function(E,f,u){const x=E.clippingPlanes,p=E.clipIntersection,l=E.clipShadows,o=e.get(E);if(!r||x===null||x.length===0||a&&!l)a?v(null):h();else{const b=a?0:i,T=b*4;let S=o.clippingState||null;_.value=S,S=v(x,f,T,u);for(let w=0;w!==T;++w)S[w]=t[w];o.clippingState=S,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=b}};function h(){_.value!==t&&(_.value=t,_.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function v(E,f,u,x){const p=E!==null?E.length:0;let l=null;if(p!==0){if(l=_.value,x!==!0||l===null){const o=u+p*4,b=f.matrixWorldInverse;s.getNormalMatrix(b),(l===null||l.length<o)&&(l=new Float32Array(o));for(let T=0,S=u;T!==p;++T,S+=4)c.copy(E[T]).applyMatrix4(b,s),c.normal.toArray(l,S),l[S+3]=c.constant}_.value=l,_.needsUpdate=!0}return n.numPlanes=p,n.numIntersection=0,l}}function hf(e){let n=new WeakMap;function t(c,s){return s===wi?c.mapping=An:s===Pi&&(c.mapping=dn),c}function i(c){if(c&&c.isTexture){const s=c.mapping;if(s===wi||s===Pi)if(n.has(c)){const _=n.get(c).texture;return t(_,c.mapping)}else{const _=c.image;if(_&&_.height>0){const h=new No(_.height);return h.fromEquirectangularTexture(e,c),n.set(c,h),c.addEventListener("dispose",r),t(h.texture,c.mapping)}else return null}}return c}function r(c){const s=c.target;s.removeEventListener("dispose",r);const _=n.get(s);_!==void 0&&(n.delete(s),_.dispose())}function a(){n=new WeakMap}return{get:i,dispose:a}}const sn=4,Rr=[.125,.215,.35,.446,.526,.582],qt=20,ci=new Ho,br=new pe;let li=null,fi=0,di=0,ui=!1;const Wt=(1+Math.sqrt(5))/2,tn=1/Wt,Cr=[new Oe(-Wt,tn,0),new Oe(Wt,tn,0),new Oe(-tn,0,Wt),new Oe(tn,0,Wt),new Oe(0,Wt,-tn),new Oe(0,Wt,tn),new Oe(-1,1,-1),new Oe(1,1,-1),new Oe(-1,1,1),new Oe(1,1,1)],mf=new Oe;class wr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,r=100,a={}){const{size:c=256,position:s=mf}=a;li=this._renderer.getRenderTarget(),fi=this._renderer.getActiveCubeFace(),di=this._renderer.getActiveMipmapLevel(),ui=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const _=this._allocateTargets();return _.depthBuffer=!0,this._sceneToCubeUV(n,i,r,_,s),t>0&&this._blur(_,0,0,t),this._applyPMREM(_),this._cleanup(_),_}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(li,fi,di),this._renderer.xr.enabled=ui,n.scissorTest=!1,Un(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===An||n.mapping===dn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),li=this._renderer.getRenderTarget(),fi=this._renderer.getActiveCubeFace(),di=this._renderer.getActiveMipmapLevel(),ui=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:Yn,format:Ot,colorSpace:Kn,depthBuffer:!1},r=Pr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pr(n,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_f(a)),this._blurMaterial=gf(a,n,t)}return r}_compileMaterial(n){const t=new et(this._lodPlanes[0],n);this._renderer.compile(t,ci)}_sceneToCubeUV(n,t,i,r,a){const _=new Sn(90,1,t,i),h=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],E=this._renderer,f=E.autoClear,u=E.toneMapping;E.getClearColor(br),E.toneMapping=Bt,E.autoClear=!1,E.state.buffers.depth.getReversed()&&(E.setRenderTarget(r),E.clearDepth(),E.setRenderTarget(null));const p=new mt({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),l=new et(new bn,p);let o=!1;const b=n.background;b?b.isColor&&(p.color.copy(b),n.background=null,o=!0):(p.color.copy(br),o=!0);for(let T=0;T<6;T++){const S=T%3;S===0?(_.up.set(0,h[T],0),_.position.set(a.x,a.y,a.z),_.lookAt(a.x+v[T],a.y,a.z)):S===1?(_.up.set(0,0,h[T]),_.position.set(a.x,a.y,a.z),_.lookAt(a.x,a.y+v[T],a.z)):(_.up.set(0,h[T],0),_.position.set(a.x,a.y,a.z),_.lookAt(a.x,a.y,a.z+v[T]));const w=this._cubeSize;Un(r,S*w,T>2?w:0,w,w),E.setRenderTarget(r),o&&E.render(l,_),E.render(n,_)}l.geometry.dispose(),l.material.dispose(),E.toneMapping=u,E.autoClear=f,n.background=b}_textureToCubeUV(n,t){const i=this._renderer,r=n.mapping===An||n.mapping===dn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yr()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lr());const a=r?this._cubemapMaterial:this._equirectMaterial,c=new et(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=n;const _=this._cubeSize;Un(t,0,0,3*_,2*_),i.setRenderTarget(t),i.render(c,ci)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Cr[(r-a-1)%Cr.length];this._blur(n,a-1,a,c,s)}t.autoClear=i}_blur(n,t,i,r,a){const c=this._pingPongRenderTarget;this._halfBlur(n,c,t,i,r,"latitudinal",a),this._halfBlur(c,n,i,i,r,"longitudinal",a)}_halfBlur(n,t,i,r,a,c,s){const _=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,E=new et(this._lodPlanes[r],h),f=h.uniforms,u=this._sizeLods[i]-1,x=isFinite(a)?Math.PI/(2*u):2*Math.PI/(2*qt-1),p=a/x,l=isFinite(a)?1+Math.floor(v*p):qt;l>qt&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${l} samples when the maximum is set to ${qt}`);const o=[];let b=0;for(let L=0;L<qt;++L){const U=L/p,M=Math.exp(-U*U/2);o.push(M),L===0?b+=M:L<l&&(b+=2*M)}for(let L=0;L<o.length;L++)o[L]=o[L]/b;f.envMap.value=n.texture,f.samples.value=l,f.weights.value=o,f.latitudinal.value=c==="latitudinal",s&&(f.poleAxis.value=s);const{_lodMax:T}=this;f.dTheta.value=x,f.mipInt.value=T-i;const S=this._sizeLods[r],w=3*S*(r>T-sn?r-T+sn:0),R=4*(this._cubeSize-S);Un(t,w,R,3*S,2*S),_.setRenderTarget(t),_.render(E,ci)}}function _f(e){const n=[],t=[],i=[];let r=e;const a=e-sn+1+Rr.length;for(let c=0;c<a;c++){const s=Math.pow(2,r);t.push(s);let _=1/s;c>e-sn?_=Rr[c-e+sn-1]:c===0&&(_=0),i.push(_);const h=1/(s-2),v=-h,E=1+h,f=[v,v,E,v,E,E,v,v,E,E,v,E],u=6,x=6,p=3,l=2,o=1,b=new Float32Array(p*x*u),T=new Float32Array(l*x*u),S=new Float32Array(o*x*u);for(let R=0;R<u;R++){const L=R%3*2/3-1,U=R>2?0:-1,M=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];b.set(M,p*x*R),T.set(f,l*x*R);const m=[R,R,R,R,R,R];S.set(m,o*x*R)}const w=new Pt;w.setAttribute("position",new cn(b,p)),w.setAttribute("uv",new cn(T,l)),w.setAttribute("faceIndex",new cn(S,o)),n.push(w),r>sn&&r--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Pr(e,n,t){const i=new fn(e,n,t);return i.texture.mapping=$n,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Un(e,n,t,i,r){e.viewport.set(n,t,i,r),e.scissor.set(n,t,i,r)}function gf(e,n,t){const i=new Float32Array(qt),r=new Oe(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:qt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Oi(),fragmentShader:`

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
		`,blending:$t,depthTest:!1,depthWrite:!1})}function Lr(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oi(),fragmentShader:`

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
		`,blending:$t,depthTest:!1,depthWrite:!1})}function yr(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$t,depthTest:!1,depthWrite:!1})}function Oi(){return`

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
	`}function vf(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const _=s.mapping,h=_===wi||_===Pi,v=_===An||_===dn;if(h||v){let E=n.get(s);const f=E!==void 0?E.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==f)return t===null&&(t=new wr(e)),E=h?t.fromEquirectangular(s,E):t.fromCubemap(s,E),E.texture.pmremVersion=s.pmremVersion,n.set(s,E),E.texture;if(E!==void 0)return E.texture;{const u=s.image;return h&&u&&u.height>0||v&&u&&r(u)?(t===null&&(t=new wr(e)),E=h?t.fromEquirectangular(s):t.fromCubemap(s),E.texture.pmremVersion=s.pmremVersion,n.set(s,E),s.addEventListener("dispose",a),E.texture):null}}}return s}function r(s){let _=0;const h=6;for(let v=0;v<h;v++)s[v]!==void 0&&_++;return _===h}function a(s){const _=s.target;_.removeEventListener("dispose",a);const h=n.get(_);h!==void 0&&(n.delete(_),h.dispose())}function c(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:c}}function Sf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Fn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ef(e,n,t,i){const r={},a=new WeakMap;function c(E){const f=E.target;f.index!==null&&n.remove(f.index);for(const x in f.attributes)n.remove(f.attributes[x]);f.removeEventListener("dispose",c),delete r[f.id];const u=a.get(f);u&&(n.remove(u),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function s(E,f){return r[f.id]===!0||(f.addEventListener("dispose",c),r[f.id]=!0,t.memory.geometries++),f}function _(E){const f=E.attributes;for(const u in f)n.update(f[u],e.ARRAY_BUFFER)}function h(E){const f=[],u=E.index,x=E.attributes.position;let p=0;if(u!==null){const b=u.array;p=u.version;for(let T=0,S=b.length;T<S;T+=3){const w=b[T+0],R=b[T+1],L=b[T+2];f.push(w,R,R,L,L,w)}}else if(x!==void 0){const b=x.array;p=x.version;for(let T=0,S=b.length/3-1;T<S;T+=3){const w=T+0,R=T+1,L=T+2;f.push(w,R,R,L,L,w)}}else return;const l=new(ko(f)?Go:Vo)(f,1);l.version=p;const o=a.get(E);o&&n.remove(o),a.set(E,l)}function v(E){const f=a.get(E);if(f){const u=E.index;u!==null&&f.version<u.version&&h(E)}else h(E);return a.get(E)}return{get:s,update:_,getWireframeAttribute:v}}function Mf(e,n,t){let i;function r(f){i=f}let a,c;function s(f){a=f.type,c=f.bytesPerElement}function _(f,u){e.drawElements(i,u,a,f*c),t.update(u,i,1)}function h(f,u,x){x!==0&&(e.drawElementsInstanced(i,u,a,f*c,x),t.update(u,i,x))}function v(f,u,x){if(x===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,f,0,x);let l=0;for(let o=0;o<x;o++)l+=u[o];t.update(l,i,1)}function E(f,u,x,p){if(x===0)return;const l=n.get("WEBGL_multi_draw");if(l===null)for(let o=0;o<f.length;o++)h(f[o]/c,u[o],p[o]);else{l.multiDrawElementsInstancedWEBGL(i,u,0,a,f,0,p,0,x);let o=0;for(let b=0;b<x;b++)o+=u[b]*p[b];t.update(o,i,1)}}this.setMode=r,this.setIndex=s,this.render=_,this.renderInstances=h,this.renderMultiDraw=v,this.renderMultiDrawInstances=E}function xf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,c,s){switch(t.calls++,c){case e.TRIANGLES:t.triangles+=s*(a/3);break;case e.LINES:t.lines+=s*(a/2);break;case e.LINE_STRIP:t.lines+=s*(a-1);break;case e.LINE_LOOP:t.lines+=s*a;break;case e.POINTS:t.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Tf(e,n,t){const i=new WeakMap,r=new Et;function a(c,s,_){const h=c.morphTargetInfluences,v=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,E=v!==void 0?v.length:0;let f=i.get(s);if(f===void 0||f.count!==E){let M=function(){L.dispose(),i.delete(s),s.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const u=s.morphAttributes.position!==void 0,x=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,l=s.morphAttributes.position||[],o=s.morphAttributes.normal||[],b=s.morphAttributes.color||[];let T=0;u===!0&&(T=1),x===!0&&(T=2),p===!0&&(T=3);let S=s.attributes.position.count*T,w=1;S>n.maxTextureSize&&(w=Math.ceil(S/n.maxTextureSize),S=n.maxTextureSize);const R=new Float32Array(S*w*4*E),L=new ma(R,S,w,E);L.type=Kt,L.needsUpdate=!0;const U=T*4;for(let m=0;m<E;m++){const C=l[m],V=o[m],z=b[m],G=S*w*4*m;for(let Z=0;Z<C.count;Z++){const H=Z*U;u===!0&&(r.fromBufferAttribute(C,Z),R[G+H+0]=r.x,R[G+H+1]=r.y,R[G+H+2]=r.z,R[G+H+3]=0),x===!0&&(r.fromBufferAttribute(V,Z),R[G+H+4]=r.x,R[G+H+5]=r.y,R[G+H+6]=r.z,R[G+H+7]=0),p===!0&&(r.fromBufferAttribute(z,Z),R[G+H+8]=r.x,R[G+H+9]=r.y,R[G+H+10]=r.z,R[G+H+11]=z.itemSize===4?r.w:1)}}f={count:E,texture:L,size:new gt(S,w)},i.set(s,f),s.addEventListener("dispose",M)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)_.getUniforms().setValue(e,"morphTexture",c.morphTexture,t);else{let u=0;for(let p=0;p<h.length;p++)u+=h[p];const x=s.morphTargetsRelative?1:1-u;_.getUniforms().setValue(e,"morphTargetBaseInfluence",x),_.getUniforms().setValue(e,"morphTargetInfluences",h)}_.getUniforms().setValue(e,"morphTargetsTexture",f.texture,t),_.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:a}}function Af(e,n,t,i){let r=new WeakMap;function a(_){const h=i.render.frame,v=_.geometry,E=n.get(_,v);if(r.get(E)!==h&&(n.update(E),r.set(E,h)),_.isInstancedMesh&&(_.hasEventListener("dispose",s)===!1&&_.addEventListener("dispose",s),r.get(_)!==h&&(t.update(_.instanceMatrix,e.ARRAY_BUFFER),_.instanceColor!==null&&t.update(_.instanceColor,e.ARRAY_BUFFER),r.set(_,h))),_.isSkinnedMesh){const f=_.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return E}function c(){r=new WeakMap}function s(_){const h=_.target;h.removeEventListener("dispose",s),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:c}}const Ra=new va,Ur=new oa(1,1),ba=new ma,Ca=new Jo,wa=new Qo,Dr=[],Ir=[],Nr=new Float32Array(16),Or=new Float32Array(9),Fr=new Float32Array(4);function un(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=Dr[r];if(a===void 0&&(a=new Float32Array(r),Dr[r]=a),n!==0){i.toArray(a,0);for(let c=1,s=0;c!==n;++c)s+=t,e[c].toArray(a,s)}return a}function lt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ft(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Qn(e,n){let t=Ir[n];t===void 0&&(t=new Int32Array(n),Ir[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Rf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function bf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2fv(this.addr,n),ft(t,n)}}function Cf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(lt(t,n))return;e.uniform3fv(this.addr,n),ft(t,n)}}function wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4fv(this.addr,n),ft(t,n)}}function Pf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ft(t,n)}else{if(lt(t,i))return;Fr.set(i),e.uniformMatrix2fv(this.addr,!1,Fr),ft(t,i)}}function Lf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ft(t,n)}else{if(lt(t,i))return;Or.set(i),e.uniformMatrix3fv(this.addr,!1,Or),ft(t,i)}}function yf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ft(t,n)}else{if(lt(t,i))return;Nr.set(i),e.uniformMatrix4fv(this.addr,!1,Nr),ft(t,i)}}function Uf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Df(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2iv(this.addr,n),ft(t,n)}}function If(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(lt(t,n))return;e.uniform3iv(this.addr,n),ft(t,n)}}function Nf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4iv(this.addr,n),ft(t,n)}}function Of(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Ff(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2uiv(this.addr,n),ft(t,n)}}function Bf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(lt(t,n))return;e.uniform3uiv(this.addr,n),ft(t,n)}}function Hf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4uiv(this.addr,n),ft(t,n)}}function Gf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?(Ur.compareFunction=sa,a=Ur):a=Ra,t.setTexture2D(n||a,r)}function Vf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Ca,r)}function kf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(n||wa,r)}function zf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||ba,r)}function Wf(e){switch(e){case 5126:return Rf;case 35664:return bf;case 35665:return Cf;case 35666:return wf;case 35674:return Pf;case 35675:return Lf;case 35676:return yf;case 5124:case 35670:return Uf;case 35667:case 35671:return Df;case 35668:case 35672:return If;case 35669:case 35673:return Nf;case 5125:return Of;case 36294:return Ff;case 36295:return Bf;case 36296:return Hf;case 35678:case 36198:case 36298:case 36306:case 35682:return Gf;case 35679:case 36299:case 36307:return Vf;case 35680:case 36300:case 36308:case 36293:return kf;case 36289:case 36303:case 36311:case 36292:return zf}}function Xf(e,n){e.uniform1fv(this.addr,n)}function qf(e,n){const t=un(n,this.size,2);e.uniform2fv(this.addr,t)}function Yf(e,n){const t=un(n,this.size,3);e.uniform3fv(this.addr,t)}function Kf(e,n){const t=un(n,this.size,4);e.uniform4fv(this.addr,t)}function Zf(e,n){const t=un(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function $f(e,n){const t=un(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Qf(e,n){const t=un(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Jf(e,n){e.uniform1iv(this.addr,n)}function jf(e,n){e.uniform2iv(this.addr,n)}function ed(e,n){e.uniform3iv(this.addr,n)}function td(e,n){e.uniform4iv(this.addr,n)}function nd(e,n){e.uniform1uiv(this.addr,n)}function id(e,n){e.uniform2uiv(this.addr,n)}function rd(e,n){e.uniform3uiv(this.addr,n)}function ad(e,n){e.uniform4uiv(this.addr,n)}function od(e,n,t){const i=this.cache,r=n.length,a=Qn(t,r);lt(i,a)||(e.uniform1iv(this.addr,a),ft(i,a));for(let c=0;c!==r;++c)t.setTexture2D(n[c]||Ra,a[c])}function sd(e,n,t){const i=this.cache,r=n.length,a=Qn(t,r);lt(i,a)||(e.uniform1iv(this.addr,a),ft(i,a));for(let c=0;c!==r;++c)t.setTexture3D(n[c]||Ca,a[c])}function cd(e,n,t){const i=this.cache,r=n.length,a=Qn(t,r);lt(i,a)||(e.uniform1iv(this.addr,a),ft(i,a));for(let c=0;c!==r;++c)t.setTextureCube(n[c]||wa,a[c])}function ld(e,n,t){const i=this.cache,r=n.length,a=Qn(t,r);lt(i,a)||(e.uniform1iv(this.addr,a),ft(i,a));for(let c=0;c!==r;++c)t.setTexture2DArray(n[c]||ba,a[c])}function fd(e){switch(e){case 5126:return Xf;case 35664:return qf;case 35665:return Yf;case 35666:return Kf;case 35674:return Zf;case 35675:return $f;case 35676:return Qf;case 5124:case 35670:return Jf;case 35667:case 35671:return jf;case 35668:case 35672:return ed;case 35669:case 35673:return td;case 5125:return nd;case 36294:return id;case 36295:return rd;case 36296:return ad;case 35678:case 36198:case 36298:case 36306:case 35682:return od;case 35679:case 36299:case 36307:return sd;case 35680:case 36300:case 36308:case 36293:return cd;case 36289:case 36303:case 36311:case 36292:return ld}}class dd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Wf(t.type)}}class ud{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fd(t.type)}}class pd{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,c=r.length;a!==c;++a){const s=r[a];s.setValue(n,t[s.id],i)}}}const pi=/(\w+)(\])?(\[|\.)?/g;function Br(e,n){e.seq.push(n),e.map[n.id]=n}function hd(e,n,t){const i=e.name,r=i.length;for(pi.lastIndex=0;;){const a=pi.exec(i),c=pi.lastIndex;let s=a[1];const _=a[2]==="]",h=a[3];if(_&&(s=s|0),h===void 0||h==="["&&c+2===r){Br(t,h===void 0?new dd(s,e,n):new ud(s,e,n));break}else{let E=t.map[s];E===void 0&&(E=new pd(s),Br(t,E)),t=E}}}class Hn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=n.getActiveUniform(t,r),c=n.getUniformLocation(t,a.name);hd(a,c,this)}}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,c=t.length;a!==c;++a){const s=t[a],_=i[s.id];_.needsUpdate!==!1&&s.setValue(n,_.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const c=n[r];c.id in t&&i.push(c)}return i}}function Hr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const md=37297;let _d=0;function gd(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let c=r;c<a;c++){const s=c+1;i.push(`${s===n?">":" "} ${s}: ${t[c]}`)}return i.join(`
`)}const Gr=new We;function vd(e){ot._getMatrix(Gr,ot.workingColorSpace,e);const n=`mat3( ${Gr.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(e)){case Sa:return[n,"LinearTransferOETF"];case je:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Vr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const c=/ERROR: 0:(\d+)/.exec(a);if(c){const s=parseInt(c[1]);return t.toUpperCase()+`

`+a+`

`+gd(e.getShaderSource(n),s)}else return a}function Sd(e,n){const t=vd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ed(e,n){let t;switch(n){case $o:t="Linear";break;case Zo:t="Reinhard";break;case Ko:t="Cineon";break;case Ea:t="ACESFilmic";break;case Yo:t="AgX";break;case qo:t="Neutral";break;case Xo:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Dn=new Oe;function Md(){ot.getLuminanceCoefficients(Dn);const e=Dn.x.toFixed(4),n=Dn.y.toFixed(4),t=Dn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gn).join(`
`)}function Td(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Ad(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),c=a.name;let s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),t[c]={type:a.type,location:e.getAttribLocation(n,c),locationSize:s}}return t}function gn(e){return e!==""}function kr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function zr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Rd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Li(e){return e.replace(Rd,Cd)}const bd=new Map;function Cd(e,n){let t=He[n];if(t===void 0){const i=bd.get(n);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Li(t)}const wd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wr(e){return e.replace(wd,Pd)}function Pd(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Xr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}function Ld(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ca?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Wo?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Nt&&(n="SHADOWMAP_TYPE_VSM"),n}function yd(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case An:case dn:n="ENVMAP_TYPE_CUBE";break;case $n:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Ud(e){let n="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===dn&&(n="ENVMAP_MODE_REFRACTION"),n}function Dd(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case ns:n="ENVMAP_BLENDING_MULTIPLY";break;case ts:n="ENVMAP_BLENDING_MIX";break;case es:n="ENVMAP_BLENDING_ADD";break}return n}function Id(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Nd(e,n,t,i){const r=e.getContext(),a=t.defines;let c=t.vertexShader,s=t.fragmentShader;const _=Ld(t),h=yd(t),v=Ud(t),E=Dd(t),f=Id(t),u=xd(t),x=Td(a),p=r.createProgram();let l,o,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(gn).join(`
`),l.length>0&&(l+=`
`),o=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(gn).join(`
`),o.length>0&&(o+=`
`)):(l=[Xr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+_:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gn).join(`
`),o=[Xr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+v:"",t.envMap?"#define "+E:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+_:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bt?"#define TONE_MAPPING":"",t.toneMapping!==Bt?He.tonemapping_pars_fragment:"",t.toneMapping!==Bt?Ed("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Sd("linearToOutputTexel",t.outputColorSpace),Md(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gn).join(`
`)),c=Li(c),c=kr(c,t),c=zr(c,t),s=Li(s),s=kr(s,t),s=zr(s,t),c=Wr(c),s=Wr(s),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,l=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+l,o=["#define varying in",t.glslVersion===Tr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+o);const T=b+l+c,S=b+o+s,w=Hr(r,r.VERTEX_SHADER,T),R=Hr(r,r.FRAGMENT_SHADER,S);r.attachShader(p,w),r.attachShader(p,R),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function L(C){if(e.debug.checkShaderErrors){const V=r.getProgramInfoLog(p)||"",z=r.getShaderInfoLog(w)||"",G=r.getShaderInfoLog(R)||"",Z=V.trim(),H=z.trim(),ne=G.trim();let N=!0,re=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(N=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,p,w,R);else{const fe=Vr(r,w,"vertex"),he=Vr(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Z+`
`+fe+`
`+he)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(H===""||ne==="")&&(re=!1);re&&(C.diagnostics={runnable:N,programLog:Z,vertexShader:{log:H,prefix:l},fragmentShader:{log:ne,prefix:o}})}r.deleteShader(w),r.deleteShader(R),U=new Hn(r,p),M=Ad(r,p)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let m=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=r.getProgramParameter(p,md)),m},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_d++,this.cacheKey=n,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}let Od=0;class Fd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),c=this._getShaderCacheForMaterial(n);return c.has(r)===!1&&(c.add(r),r.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Bd(n),t.set(n,i)),i}}class Bd{constructor(n){this.id=Od++,this.code=n,this.usedTimes=0}}function Hd(e,n,t,i,r,a,c){const s=new zo,_=new Fd,h=new Set,v=[],E=r.logarithmicDepthBuffer,f=r.vertexTextures;let u=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return h.add(M),M===0?"uv":`uv${M}`}function l(M,m,C,V,z){const G=V.fog,Z=z.geometry,H=M.isMeshStandardMaterial?V.environment:null,ne=(M.isMeshStandardMaterial?t:n).get(M.envMap||H),N=ne&&ne.mapping===$n?ne.image.height:null,re=x[M.type];M.precision!==null&&(u=r.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));const fe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,he=fe!==void 0?fe.length:0;let Ue=0;Z.morphAttributes.position!==void 0&&(Ue=1),Z.morphAttributes.normal!==void 0&&(Ue=2),Z.morphAttributes.color!==void 0&&(Ue=3);let De,ye,k,K;if(re){const qe=Ut[re];De=qe.vertexShader,ye=qe.fragmentShader}else De=M.vertexShader,ye=M.fragmentShader,_.update(M),k=_.getVertexShaderID(M),K=_.getFragmentShaderID(M);const Y=e.getRenderTarget(),oe=e.state.buffers.depth.getReversed(),Q=z.isInstancedMesh===!0,se=z.isBatchedMesh===!0,Xe=!!M.map,Fe=!!M.matcap,P=!!ne,Be=!!M.aoMap,Ee=!!M.lightMap,Ve=!!M.bumpMap,xe=!!M.normalMap,Ze=!!M.displacementMap,ge=!!M.emissiveMap,Ge=!!M.metalnessMap,dt=!!M.roughnessMap,rt=M.anisotropy>0,A=M.clearcoat>0,d=M.dispersion>0,O=M.iridescence>0,X=M.sheen>0,$=M.transmission>0,W=rt&&!!M.anisotropyMap,Re=A&&!!M.clearcoatMap,ie=A&&!!M.clearcoatNormalMap,Me=A&&!!M.clearcoatRoughnessMap,Te=O&&!!M.iridescenceMap,ee=O&&!!M.iridescenceThicknessMap,ue=X&&!!M.sheenColorMap,Pe=X&&!!M.sheenRoughnessMap,Ae=!!M.specularMap,le=!!M.specularColorMap,Ne=!!M.specularIntensityMap,y=$&&!!M.transmissionMap,te=$&&!!M.thicknessMap,ae=!!M.gradientMap,_e=!!M.alphaMap,J=M.alphaTest>0,q=!!M.alphaHash,Se=!!M.extensions;let Ie=Bt;M.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ie=e.toneMapping);const Qe={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:De,fragmentShader:ye,defines:M.defines,customVertexShaderID:k,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:se,batchingColor:se&&z._colorsTexture!==null,instancing:Q,instancingColor:Q&&z.instanceColor!==null,instancingMorph:Q&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?e.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Kn,alphaToCoverage:!!M.alphaToCoverage,map:Xe,matcap:Fe,envMap:P,envMapMode:P&&ne.mapping,envMapCubeUVHeight:N,aoMap:Be,lightMap:Ee,bumpMap:Ve,normalMap:xe,displacementMap:f&&Ze,emissiveMap:ge,normalMapObjectSpace:xe&&M.normalMapType===Bo,normalMapTangentSpace:xe&&M.normalMapType===Fo,metalnessMap:Ge,roughnessMap:dt,anisotropy:rt,anisotropyMap:W,clearcoat:A,clearcoatMap:Re,clearcoatNormalMap:ie,clearcoatRoughnessMap:Me,dispersion:d,iridescence:O,iridescenceMap:Te,iridescenceThicknessMap:ee,sheen:X,sheenColorMap:ue,sheenRoughnessMap:Pe,specularMap:Ae,specularColorMap:le,specularIntensityMap:Ne,transmission:$,transmissionMap:y,thicknessMap:te,gradientMap:ae,opaque:M.transparent===!1&&M.blending===Bn&&M.alphaToCoverage===!1,alphaMap:_e,alphaTest:J,alphaHash:q,combine:M.combine,mapUv:Xe&&p(M.map.channel),aoMapUv:Be&&p(M.aoMap.channel),lightMapUv:Ee&&p(M.lightMap.channel),bumpMapUv:Ve&&p(M.bumpMap.channel),normalMapUv:xe&&p(M.normalMap.channel),displacementMapUv:Ze&&p(M.displacementMap.channel),emissiveMapUv:ge&&p(M.emissiveMap.channel),metalnessMapUv:Ge&&p(M.metalnessMap.channel),roughnessMapUv:dt&&p(M.roughnessMap.channel),anisotropyMapUv:W&&p(M.anisotropyMap.channel),clearcoatMapUv:Re&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:ie&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&p(M.sheenRoughnessMap.channel),specularMapUv:Ae&&p(M.specularMap.channel),specularColorMapUv:le&&p(M.specularColorMap.channel),specularIntensityMapUv:Ne&&p(M.specularIntensityMap.channel),transmissionMapUv:y&&p(M.transmissionMap.channel),thicknessMapUv:te&&p(M.thicknessMap.channel),alphaMapUv:_e&&p(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(xe||rt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(Xe||_e),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:oe,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ue,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Xe&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===je,decodeVideoTextureEmissive:ge&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===je,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_t,flipSided:M.side===At,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Se&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&M.extensions.multiDraw===!0||se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qe.vertexUv1s=h.has(1),Qe.vertexUv2s=h.has(2),Qe.vertexUv3s=h.has(3),h.clear(),Qe}function o(M){const m=[];if(M.shaderID?m.push(M.shaderID):(m.push(M.customVertexShaderID),m.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)m.push(C),m.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(b(m,M),T(m,M),m.push(e.outputColorSpace)),m.push(M.customProgramCacheKey),m.join()}function b(M,m){M.push(m.precision),M.push(m.outputColorSpace),M.push(m.envMapMode),M.push(m.envMapCubeUVHeight),M.push(m.mapUv),M.push(m.alphaMapUv),M.push(m.lightMapUv),M.push(m.aoMapUv),M.push(m.bumpMapUv),M.push(m.normalMapUv),M.push(m.displacementMapUv),M.push(m.emissiveMapUv),M.push(m.metalnessMapUv),M.push(m.roughnessMapUv),M.push(m.anisotropyMapUv),M.push(m.clearcoatMapUv),M.push(m.clearcoatNormalMapUv),M.push(m.clearcoatRoughnessMapUv),M.push(m.iridescenceMapUv),M.push(m.iridescenceThicknessMapUv),M.push(m.sheenColorMapUv),M.push(m.sheenRoughnessMapUv),M.push(m.specularMapUv),M.push(m.specularColorMapUv),M.push(m.specularIntensityMapUv),M.push(m.transmissionMapUv),M.push(m.thicknessMapUv),M.push(m.combine),M.push(m.fogExp2),M.push(m.sizeAttenuation),M.push(m.morphTargetsCount),M.push(m.morphAttributeCount),M.push(m.numDirLights),M.push(m.numPointLights),M.push(m.numSpotLights),M.push(m.numSpotLightMaps),M.push(m.numHemiLights),M.push(m.numRectAreaLights),M.push(m.numDirLightShadows),M.push(m.numPointLightShadows),M.push(m.numSpotLightShadows),M.push(m.numSpotLightShadowsWithMaps),M.push(m.numLightProbes),M.push(m.shadowMapType),M.push(m.toneMapping),M.push(m.numClippingPlanes),M.push(m.numClipIntersection),M.push(m.depthPacking)}function T(M,m){s.disableAll(),m.supportsVertexTextures&&s.enable(0),m.instancing&&s.enable(1),m.instancingColor&&s.enable(2),m.instancingMorph&&s.enable(3),m.matcap&&s.enable(4),m.envMap&&s.enable(5),m.normalMapObjectSpace&&s.enable(6),m.normalMapTangentSpace&&s.enable(7),m.clearcoat&&s.enable(8),m.iridescence&&s.enable(9),m.alphaTest&&s.enable(10),m.vertexColors&&s.enable(11),m.vertexAlphas&&s.enable(12),m.vertexUv1s&&s.enable(13),m.vertexUv2s&&s.enable(14),m.vertexUv3s&&s.enable(15),m.vertexTangents&&s.enable(16),m.anisotropy&&s.enable(17),m.alphaHash&&s.enable(18),m.batching&&s.enable(19),m.dispersion&&s.enable(20),m.batchingColor&&s.enable(21),m.gradientMap&&s.enable(22),M.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),M.push(s.mask)}function S(M){const m=x[M.type];let C;if(m){const V=Ut[m];C=Oo.clone(V.uniforms)}else C=M.uniforms;return C}function w(M,m){let C;for(let V=0,z=v.length;V<z;V++){const G=v[V];if(G.cacheKey===m){C=G,++C.usedTimes;break}}return C===void 0&&(C=new Nd(e,m,M,a),v.push(C)),C}function R(M){if(--M.usedTimes===0){const m=v.indexOf(M);v[m]=v[v.length-1],v.pop(),M.destroy()}}function L(M){_.remove(M)}function U(){_.dispose()}return{getParameters:l,getProgramCacheKey:o,getUniforms:S,acquireProgram:w,releaseProgram:R,releaseShaderCache:L,programs:v,dispose:U}}function Gd(){let e=new WeakMap;function n(c){return e.has(c)}function t(c){let s=e.get(c);return s===void 0&&(s={},e.set(c,s)),s}function i(c){e.delete(c)}function r(c,s,_){e.get(c)[s]=_}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function Vd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function qr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Yr(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function c(E,f,u,x,p,l){let o=e[n];return o===void 0?(o={id:E.id,object:E,geometry:f,material:u,groupOrder:x,renderOrder:E.renderOrder,z:p,group:l},e[n]=o):(o.id=E.id,o.object=E,o.geometry=f,o.material=u,o.groupOrder=x,o.renderOrder=E.renderOrder,o.z=p,o.group=l),n++,o}function s(E,f,u,x,p,l){const o=c(E,f,u,x,p,l);u.transmission>0?i.push(o):u.transparent===!0?r.push(o):t.push(o)}function _(E,f,u,x,p,l){const o=c(E,f,u,x,p,l);u.transmission>0?i.unshift(o):u.transparent===!0?r.unshift(o):t.unshift(o)}function h(E,f){t.length>1&&t.sort(E||Vd),i.length>1&&i.sort(f||qr),r.length>1&&r.sort(f||qr)}function v(){for(let E=n,f=e.length;E<f;E++){const u=e[E];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:s,unshift:_,finish:v,sort:h}}function kd(){let e=new WeakMap;function n(i,r){const a=e.get(i);let c;return a===void 0?(c=new Yr,e.set(i,[c])):r>=a.length?(c=new Yr,a.push(c)):c=a[r],c}function t(){e=new WeakMap}return{get:n,dispose:t}}function zd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Oe,color:new pe};break;case"SpotLight":t={position:new Oe,direction:new Oe,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Oe,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Oe,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new Oe,halfWidth:new Oe,halfHeight:new Oe};break}return e[n.id]=t,t}}}function Wd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Xd=0;function qd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Yd(e){const n=new zd,t=Wd(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new Oe);const r=new Oe,a=new ln,c=new ln;function s(h){let v=0,E=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let u=0,x=0,p=0,l=0,o=0,b=0,T=0,S=0,w=0,R=0,L=0;h.sort(qd);for(let M=0,m=h.length;M<m;M++){const C=h[M],V=C.color,z=C.intensity,G=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)v+=V.r*z,E+=V.g*z,f+=V.b*z;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],z);L++}else if(C.isDirectionalLight){const H=n.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const ne=C.shadow,N=t.get(C);N.shadowIntensity=ne.intensity,N.shadowBias=ne.bias,N.shadowNormalBias=ne.normalBias,N.shadowRadius=ne.radius,N.shadowMapSize=ne.mapSize,i.directionalShadow[u]=N,i.directionalShadowMap[u]=Z,i.directionalShadowMatrix[u]=C.shadow.matrix,b++}i.directional[u]=H,u++}else if(C.isSpotLight){const H=n.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(V).multiplyScalar(z),H.distance=G,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[p]=H;const ne=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,ne.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[p]=ne.matrix,C.castShadow){const N=t.get(C);N.shadowIntensity=ne.intensity,N.shadowBias=ne.bias,N.shadowNormalBias=ne.normalBias,N.shadowRadius=ne.radius,N.shadowMapSize=ne.mapSize,i.spotShadow[p]=N,i.spotShadowMap[p]=Z,S++}p++}else if(C.isRectAreaLight){const H=n.get(C);H.color.copy(V).multiplyScalar(z),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[l]=H,l++}else if(C.isPointLight){const H=n.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const ne=C.shadow,N=t.get(C);N.shadowIntensity=ne.intensity,N.shadowBias=ne.bias,N.shadowNormalBias=ne.normalBias,N.shadowRadius=ne.radius,N.shadowMapSize=ne.mapSize,N.shadowCameraNear=ne.camera.near,N.shadowCameraFar=ne.camera.far,i.pointShadow[x]=N,i.pointShadowMap[x]=Z,i.pointShadowMatrix[x]=C.shadow.matrix,T++}i.point[x]=H,x++}else if(C.isHemisphereLight){const H=n.get(C);H.skyColor.copy(C.color).multiplyScalar(z),H.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[o]=H,o++}}l>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=v,i.ambient[1]=E,i.ambient[2]=f;const U=i.hash;(U.directionalLength!==u||U.pointLength!==x||U.spotLength!==p||U.rectAreaLength!==l||U.hemiLength!==o||U.numDirectionalShadows!==b||U.numPointShadows!==T||U.numSpotShadows!==S||U.numSpotMaps!==w||U.numLightProbes!==L)&&(i.directional.length=u,i.spot.length=p,i.rectArea.length=l,i.point.length=x,i.hemi.length=o,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=S+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,U.directionalLength=u,U.pointLength=x,U.spotLength=p,U.rectAreaLength=l,U.hemiLength=o,U.numDirectionalShadows=b,U.numPointShadows=T,U.numSpotShadows=S,U.numSpotMaps=w,U.numLightProbes=L,i.version=Xd++)}function _(h,v){let E=0,f=0,u=0,x=0,p=0;const l=v.matrixWorldInverse;for(let o=0,b=h.length;o<b;o++){const T=h[o];if(T.isDirectionalLight){const S=i.directional[E];S.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(l),E++}else if(T.isSpotLight){const S=i.spot[u];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(l),S.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(l),u++}else if(T.isRectAreaLight){const S=i.rectArea[x];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(l),c.identity(),a.copy(T.matrixWorld),a.premultiply(l),c.extractRotation(a),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(c),S.halfHeight.applyMatrix4(c),x++}else if(T.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(l),f++}else if(T.isHemisphereLight){const S=i.hemi[p];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(l),p++}}}return{setup:s,setupView:_,state:i}}function Kr(e){const n=new Yd(e),t=[],i=[];function r(v){h.camera=v,t.length=0,i.length=0}function a(v){t.push(v)}function c(v){i.push(v)}function s(){n.setup(t)}function _(v){n.setupView(t,v)}const h={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:s,setupLightsView:_,pushLight:a,pushShadow:c}}function Kd(e){let n=new WeakMap;function t(r,a=0){const c=n.get(r);let s;return c===void 0?(s=new Kr(e),n.set(r,[s])):a>=c.length?(s=new Kr(e),c.push(s)):s=c[a],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const Zd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$d=`uniform sampler2D shadow_pass;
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
}`;function Qd(e,n,t){let i=new aa;const r=new gt,a=new gt,c=new Et,s=new Mo({depthPacking:xo}),_=new To,h={},v=t.maxTextureSize,E={[Mn]:At,[At]:Mn,[_t]:_t},f=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Zd,fragmentShader:$d}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const x=new Pt;x.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new et(x,f),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let o=this.type;this.render=function(R,L,U){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||R.length===0)return;const M=e.getRenderTarget(),m=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),V=e.state;V.setBlending($t),V.buffers.depth.getReversed()?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const z=o!==Nt&&this.type===Nt,G=o===Nt&&this.type!==Nt;for(let Z=0,H=R.length;Z<H;Z++){const ne=R[Z],N=ne.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const re=N.getFrameExtents();if(r.multiply(re),a.copy(N.mapSize),(r.x>v||r.y>v)&&(r.x>v&&(a.x=Math.floor(v/re.x),r.x=a.x*re.x,N.mapSize.x=a.x),r.y>v&&(a.y=Math.floor(v/re.y),r.y=a.y*re.y,N.mapSize.y=a.y)),N.map===null||z===!0||G===!0){const he=this.type!==Nt?{minFilter:En,magFilter:En}:{};N.map!==null&&N.map.dispose(),N.map=new fn(r.x,r.y,he),N.map.texture.name=ne.name+".shadowMap",N.camera.updateProjectionMatrix()}e.setRenderTarget(N.map),e.clear();const fe=N.getViewportCount();for(let he=0;he<fe;he++){const Ue=N.getViewport(he);c.set(a.x*Ue.x,a.y*Ue.y,a.x*Ue.z,a.y*Ue.w),V.viewport(c),N.updateMatrices(ne,he),i=N.getFrustum(),S(L,U,N.camera,ne,this.type)}N.isPointLightShadow!==!0&&this.type===Nt&&b(N,U),N.needsUpdate=!1}o=this.type,l.needsUpdate=!1,e.setRenderTarget(M,m,C)};function b(R,L){const U=n.update(p);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new fn(r.x,r.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(L,null,U,f,p,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(L,null,U,u,p,null)}function T(R,L,U,M){let m=null;const C=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)m=C;else if(m=U.isPointLight===!0?_:s,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const V=m.uuid,z=L.uuid;let G=h[V];G===void 0&&(G={},h[V]=G);let Z=G[z];Z===void 0&&(Z=m.clone(),G[z]=Z,L.addEventListener("dispose",w)),m=Z}if(m.visible=L.visible,m.wireframe=L.wireframe,M===Nt?m.side=L.shadowSide!==null?L.shadowSide:L.side:m.side=L.shadowSide!==null?L.shadowSide:E[L.side],m.alphaMap=L.alphaMap,m.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,m.map=L.map,m.clipShadows=L.clipShadows,m.clippingPlanes=L.clippingPlanes,m.clipIntersection=L.clipIntersection,m.displacementMap=L.displacementMap,m.displacementScale=L.displacementScale,m.displacementBias=L.displacementBias,m.wireframeLinewidth=L.wireframeLinewidth,m.linewidth=L.linewidth,U.isPointLight===!0&&m.isMeshDistanceMaterial===!0){const V=e.properties.get(m);V.light=U}return m}function S(R,L,U,M,m){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&m===Nt)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);const z=n.update(R),G=R.material;if(Array.isArray(G)){const Z=z.groups;for(let H=0,ne=Z.length;H<ne;H++){const N=Z[H],re=G[N.materialIndex];if(re&&re.visible){const fe=T(R,re,M,m);R.onBeforeShadow(e,R,L,U,z,fe,N),e.renderBufferDirect(U,null,z,fe,R,N),R.onAfterShadow(e,R,L,U,z,fe,N)}}}else if(G.visible){const Z=T(R,G,M,m);R.onBeforeShadow(e,R,L,U,z,Z,null),e.renderBufferDirect(U,null,z,Z,R,null),R.onAfterShadow(e,R,L,U,z,Z,null)}}const V=R.children;for(let z=0,G=V.length;z<G;z++)S(V[z],L,U,M,m)}function w(R){R.target.removeEventListener("dispose",w);for(const U in h){const M=h[U],m=R.target.uuid;m in M&&(M[m].dispose(),delete M[m])}}}const Jd={[Ci]:bi,[Ri]:xi,[Ai]:Mi,[zn]:Ti,[bi]:Ci,[xi]:Ri,[Mi]:Ai,[Ti]:zn};function jd(e,n){function t(){let y=!1;const te=new Et;let ae=null;const _e=new Et(0,0,0,0);return{setMask:function(J){ae!==J&&!y&&(e.colorMask(J,J,J,J),ae=J)},setLocked:function(J){y=J},setClear:function(J,q,Se,Ie,Qe){Qe===!0&&(J*=Ie,q*=Ie,Se*=Ie),te.set(J,q,Se,Ie),_e.equals(te)===!1&&(e.clearColor(J,q,Se,Ie),_e.copy(te))},reset:function(){y=!1,ae=null,_e.set(-1,0,0,0)}}}function i(){let y=!1,te=!1,ae=null,_e=null,J=null;return{setReversed:function(q){if(te!==q){const Se=n.get("EXT_clip_control");q?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),te=q;const Ie=J;J=null,this.setClear(Ie)}},getReversed:function(){return te},setTest:function(q){q?Y(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(q){ae!==q&&!y&&(e.depthMask(q),ae=q)},setFunc:function(q){if(te&&(q=Jd[q]),_e!==q){switch(q){case Ci:e.depthFunc(e.NEVER);break;case bi:e.depthFunc(e.ALWAYS);break;case Ri:e.depthFunc(e.LESS);break;case zn:e.depthFunc(e.LEQUAL);break;case Ai:e.depthFunc(e.EQUAL);break;case Ti:e.depthFunc(e.GEQUAL);break;case xi:e.depthFunc(e.GREATER);break;case Mi:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_e=q}},setLocked:function(q){y=q},setClear:function(q){J!==q&&(te&&(q=1-q),e.clearDepth(q),J=q)},reset:function(){y=!1,ae=null,_e=null,J=null,te=!1}}}function r(){let y=!1,te=null,ae=null,_e=null,J=null,q=null,Se=null,Ie=null,Qe=null;return{setTest:function(qe){y||(qe?Y(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(qe){te!==qe&&!y&&(e.stencilMask(qe),te=qe)},setFunc:function(qe,It,Lt){(ae!==qe||_e!==It||J!==Lt)&&(e.stencilFunc(qe,It,Lt),ae=qe,_e=It,J=Lt)},setOp:function(qe,It,Lt){(q!==qe||Se!==It||Ie!==Lt)&&(e.stencilOp(qe,It,Lt),q=qe,Se=It,Ie=Lt)},setLocked:function(qe){y=qe},setClear:function(qe){Qe!==qe&&(e.clearStencil(qe),Qe=qe)},reset:function(){y=!1,te=null,ae=null,_e=null,J=null,q=null,Se=null,Ie=null,Qe=null}}}const a=new t,c=new i,s=new r,_=new WeakMap,h=new WeakMap;let v={},E={},f=new WeakMap,u=[],x=null,p=!1,l=null,o=null,b=null,T=null,S=null,w=null,R=null,L=new pe(0,0,0),U=0,M=!1,m=null,C=null,V=null,z=null,G=null;const Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ne=0;const N=e.getParameter(e.VERSION);N.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(N)[1]),H=ne>=1):N.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),H=ne>=2);let re=null,fe={};const he=e.getParameter(e.SCISSOR_BOX),Ue=e.getParameter(e.VIEWPORT),De=new Et().fromArray(he),ye=new Et().fromArray(Ue);function k(y,te,ae,_e){const J=new Uint8Array(4),q=e.createTexture();e.bindTexture(y,q),e.texParameteri(y,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(y,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<ae;Se++)y===e.TEXTURE_3D||y===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,_e,0,e.RGBA,e.UNSIGNED_BYTE,J):e.texImage2D(te+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,J);return q}const K={};K[e.TEXTURE_2D]=k(e.TEXTURE_2D,e.TEXTURE_2D,1),K[e.TEXTURE_CUBE_MAP]=k(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[e.TEXTURE_2D_ARRAY]=k(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),K[e.TEXTURE_3D]=k(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),s.setClear(0),Y(e.DEPTH_TEST),c.setFunc(zn),Ve(!1),xe(gr),Y(e.CULL_FACE),Be($t);function Y(y){v[y]!==!0&&(e.enable(y),v[y]=!0)}function oe(y){v[y]!==!1&&(e.disable(y),v[y]=!1)}function Q(y,te){return E[y]!==te?(e.bindFramebuffer(y,te),E[y]=te,y===e.DRAW_FRAMEBUFFER&&(E[e.FRAMEBUFFER]=te),y===e.FRAMEBUFFER&&(E[e.DRAW_FRAMEBUFFER]=te),!0):!1}function se(y,te){let ae=u,_e=!1;if(y){ae=f.get(te),ae===void 0&&(ae=[],f.set(te,ae));const J=y.textures;if(ae.length!==J.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let q=0,Se=J.length;q<Se;q++)ae[q]=e.COLOR_ATTACHMENT0+q;ae.length=J.length,_e=!0}}else ae[0]!==e.BACK&&(ae[0]=e.BACK,_e=!0);_e&&e.drawBuffers(ae)}function Xe(y){return x!==y?(e.useProgram(y),x=y,!0):!1}const Fe={[hn]:e.FUNC_ADD,[qa]:e.FUNC_SUBTRACT,[Xa]:e.FUNC_REVERSE_SUBTRACT};Fe[is]=e.MIN,Fe[rs]=e.MAX;const P={[so]:e.ZERO,[oo]:e.ONE,[ao]:e.SRC_COLOR,[ro]:e.SRC_ALPHA,[io]:e.SRC_ALPHA_SATURATE,[no]:e.DST_COLOR,[to]:e.DST_ALPHA,[eo]:e.ONE_MINUS_SRC_COLOR,[ja]:e.ONE_MINUS_SRC_ALPHA,[Ja]:e.ONE_MINUS_DST_COLOR,[Qa]:e.ONE_MINUS_DST_ALPHA,[$a]:e.CONSTANT_COLOR,[Za]:e.ONE_MINUS_CONSTANT_COLOR,[Ka]:e.CONSTANT_ALPHA,[Ya]:e.ONE_MINUS_CONSTANT_ALPHA};function Be(y,te,ae,_e,J,q,Se,Ie,Qe,qe){if(y===$t){p===!0&&(oe(e.BLEND),p=!1);return}if(p===!1&&(Y(e.BLEND),p=!0),y!==Io){if(y!==l||qe!==M){if((o!==hn||S!==hn)&&(e.blendEquation(e.FUNC_ADD),o=hn,S=hn),qe)switch(y){case Bn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Er:e.blendFunc(e.ONE,e.ONE);break;case Sr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case vr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}else switch(y){case Bn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Er:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Sr:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}b=null,T=null,w=null,R=null,L.set(0,0,0),U=0,l=y,M=qe}return}J=J||te,q=q||ae,Se=Se||_e,(te!==o||J!==S)&&(e.blendEquationSeparate(Fe[te],Fe[J]),o=te,S=J),(ae!==b||_e!==T||q!==w||Se!==R)&&(e.blendFuncSeparate(P[ae],P[_e],P[q],P[Se]),b=ae,T=_e,w=q,R=Se),(Ie.equals(L)===!1||Qe!==U)&&(e.blendColor(Ie.r,Ie.g,Ie.b,Qe),L.copy(Ie),U=Qe),l=y,M=!1}function Ee(y,te){y.side===_t?oe(e.CULL_FACE):Y(e.CULL_FACE);let ae=y.side===At;te&&(ae=!ae),Ve(ae),y.blending===Bn&&y.transparent===!1?Be($t):Be(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),c.setFunc(y.depthFunc),c.setTest(y.depthTest),c.setMask(y.depthWrite),a.setMask(y.colorWrite);const _e=y.stencilWrite;s.setTest(_e),_e&&(s.setMask(y.stencilWriteMask),s.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),s.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),ge(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?Y(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(y){m!==y&&(y?e.frontFace(e.CW):e.frontFace(e.CCW),m=y)}function xe(y){y!==Uo?(Y(e.CULL_FACE),y!==C&&(y===gr?e.cullFace(e.BACK):y===Do?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):oe(e.CULL_FACE),C=y}function Ze(y){y!==V&&(H&&e.lineWidth(y),V=y)}function ge(y,te,ae){y?(Y(e.POLYGON_OFFSET_FILL),(z!==te||G!==ae)&&(e.polygonOffset(te,ae),z=te,G=ae)):oe(e.POLYGON_OFFSET_FILL)}function Ge(y){y?Y(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function dt(y){y===void 0&&(y=e.TEXTURE0+Z-1),re!==y&&(e.activeTexture(y),re=y)}function rt(y,te,ae){ae===void 0&&(re===null?ae=e.TEXTURE0+Z-1:ae=re);let _e=fe[ae];_e===void 0&&(_e={type:void 0,texture:void 0},fe[ae]=_e),(_e.type!==y||_e.texture!==te)&&(re!==ae&&(e.activeTexture(ae),re=ae),e.bindTexture(y,te||K[y]),_e.type=y,_e.texture=te)}function A(){const y=fe[re];y!==void 0&&y.type!==void 0&&(e.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)}function d(){try{e.compressedTexImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function O(){try{e.compressedTexImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function X(){try{e.texSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function $(){try{e.texSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function W(){try{e.compressedTexSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Re(){try{e.compressedTexSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function ie(){try{e.texStorage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Me(){try{e.texStorage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Te(){try{e.texImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function ee(){try{e.texImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function ue(y){De.equals(y)===!1&&(e.scissor(y.x,y.y,y.z,y.w),De.copy(y))}function Pe(y){ye.equals(y)===!1&&(e.viewport(y.x,y.y,y.z,y.w),ye.copy(y))}function Ae(y,te){let ae=h.get(te);ae===void 0&&(ae=new WeakMap,h.set(te,ae));let _e=ae.get(y);_e===void 0&&(_e=e.getUniformBlockIndex(te,y.name),ae.set(y,_e))}function le(y,te){const _e=h.get(te).get(y);_.get(te)!==_e&&(e.uniformBlockBinding(te,_e,y.__bindingPointIndex),_.set(te,_e))}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),c.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),v={},re=null,fe={},E={},f=new WeakMap,u=[],x=null,p=!1,l=null,o=null,b=null,T=null,S=null,w=null,R=null,L=new pe(0,0,0),U=0,M=!1,m=null,C=null,V=null,z=null,G=null,De.set(0,0,e.canvas.width,e.canvas.height),ye.set(0,0,e.canvas.width,e.canvas.height),a.reset(),c.reset(),s.reset()}return{buffers:{color:a,depth:c,stencil:s},enable:Y,disable:oe,bindFramebuffer:Q,drawBuffers:se,useProgram:Xe,setBlending:Be,setMaterial:Ee,setFlipSided:Ve,setCullFace:xe,setLineWidth:Ze,setPolygonOffset:ge,setScissorTest:Ge,activeTexture:dt,bindTexture:rt,unbindTexture:A,compressedTexImage2D:d,compressedTexImage3D:O,texImage2D:Te,texImage3D:ee,updateUBOMapping:Ae,uniformBlockBinding:le,texStorage2D:ie,texStorage3D:Me,texSubImage2D:X,texSubImage3D:$,compressedTexSubImage2D:W,compressedTexSubImage3D:Re,scissor:ue,viewport:Pe,reset:Ne}}function eu(e,n,t,i,r,a,c){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new gt,v=new WeakMap;let E;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,d){return u?new OffscreenCanvas(A,d):jo("canvas")}function p(A,d,O){let X=1;const $=rt(A);if(($.width>O||$.height>O)&&(X=O/Math.max($.width,$.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const W=Math.floor(X*$.width),Re=Math.floor(X*$.height);E===void 0&&(E=x(W,Re));const ie=d?x(W,Re):E;return ie.width=W,ie.height=Re,ie.getContext("2d").drawImage(A,0,0,W,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+W+"x"+Re+")."),ie}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function l(A){return A.generateMipmaps}function o(A){e.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?e.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(A,d,O,X,$=!1){if(A!==null){if(e[A]!==void 0)return e[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=d;if(d===e.RED&&(O===e.FLOAT&&(W=e.R32F),O===e.HALF_FLOAT&&(W=e.R16F),O===e.UNSIGNED_BYTE&&(W=e.R8)),d===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&(W=e.R8UI),O===e.UNSIGNED_SHORT&&(W=e.R16UI),O===e.UNSIGNED_INT&&(W=e.R32UI),O===e.BYTE&&(W=e.R8I),O===e.SHORT&&(W=e.R16I),O===e.INT&&(W=e.R32I)),d===e.RG&&(O===e.FLOAT&&(W=e.RG32F),O===e.HALF_FLOAT&&(W=e.RG16F),O===e.UNSIGNED_BYTE&&(W=e.RG8)),d===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&(W=e.RG8UI),O===e.UNSIGNED_SHORT&&(W=e.RG16UI),O===e.UNSIGNED_INT&&(W=e.RG32UI),O===e.BYTE&&(W=e.RG8I),O===e.SHORT&&(W=e.RG16I),O===e.INT&&(W=e.RG32I)),d===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&(W=e.RGB8UI),O===e.UNSIGNED_SHORT&&(W=e.RGB16UI),O===e.UNSIGNED_INT&&(W=e.RGB32UI),O===e.BYTE&&(W=e.RGB8I),O===e.SHORT&&(W=e.RGB16I),O===e.INT&&(W=e.RGB32I)),d===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&(W=e.RGBA8UI),O===e.UNSIGNED_SHORT&&(W=e.RGBA16UI),O===e.UNSIGNED_INT&&(W=e.RGBA32UI),O===e.BYTE&&(W=e.RGBA8I),O===e.SHORT&&(W=e.RGBA16I),O===e.INT&&(W=e.RGBA32I)),d===e.RGB&&O===e.UNSIGNED_INT_5_9_9_9_REV&&(W=e.RGB9_E5),d===e.RGBA){const Re=$?Sa:ot.getTransfer(X);O===e.FLOAT&&(W=e.RGBA32F),O===e.HALF_FLOAT&&(W=e.RGBA16F),O===e.UNSIGNED_BYTE&&(W=Re===je?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT_4_4_4_4&&(W=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&(W=e.RGB5_A1)}return(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)&&n.get("EXT_color_buffer_float"),W}function S(A,d){let O;return A?d===null||d===Tn||d===xn?O=e.DEPTH24_STENCIL8:d===Kt?O=e.DEPTH32F_STENCIL8:d===Wn&&(O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):d===null||d===Tn||d===xn?O=e.DEPTH_COMPONENT24:d===Kt?O=e.DEPTH_COMPONENT32F:d===Wn&&(O=e.DEPTH_COMPONENT16),O}function w(A,d){return l(A)===!0||A.isFramebufferTexture&&A.minFilter!==En&&A.minFilter!==on?Math.log2(Math.max(d.width,d.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?d.mipmaps.length:1}function R(A){const d=A.target;d.removeEventListener("dispose",R),U(d),d.isVideoTexture&&v.delete(d)}function L(A){const d=A.target;d.removeEventListener("dispose",L),m(d)}function U(A){const d=i.get(A);if(d.__webglInit===void 0)return;const O=A.source,X=f.get(O);if(X){const $=X[d.__cacheKey];$.usedTimes--,$.usedTimes===0&&M(A),Object.keys(X).length===0&&f.delete(O)}i.remove(A)}function M(A){const d=i.get(A);e.deleteTexture(d.__webglTexture);const O=A.source,X=f.get(O);delete X[d.__cacheKey],c.memory.textures--}function m(A){const d=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(d.__webglFramebuffer[X]))for(let $=0;$<d.__webglFramebuffer[X].length;$++)e.deleteFramebuffer(d.__webglFramebuffer[X][$]);else e.deleteFramebuffer(d.__webglFramebuffer[X]);d.__webglDepthbuffer&&e.deleteRenderbuffer(d.__webglDepthbuffer[X])}else{if(Array.isArray(d.__webglFramebuffer))for(let X=0;X<d.__webglFramebuffer.length;X++)e.deleteFramebuffer(d.__webglFramebuffer[X]);else e.deleteFramebuffer(d.__webglFramebuffer);if(d.__webglDepthbuffer&&e.deleteRenderbuffer(d.__webglDepthbuffer),d.__webglMultisampledFramebuffer&&e.deleteFramebuffer(d.__webglMultisampledFramebuffer),d.__webglColorRenderbuffer)for(let X=0;X<d.__webglColorRenderbuffer.length;X++)d.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(d.__webglColorRenderbuffer[X]);d.__webglDepthRenderbuffer&&e.deleteRenderbuffer(d.__webglDepthRenderbuffer)}const O=A.textures;for(let X=0,$=O.length;X<$;X++){const W=i.get(O[X]);W.__webglTexture&&(e.deleteTexture(W.__webglTexture),c.memory.textures--),i.remove(O[X])}i.remove(A)}let C=0;function V(){C=0}function z(){const A=C;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),C+=1,A}function G(A){const d=[];return d.push(A.wrapS),d.push(A.wrapT),d.push(A.wrapR||0),d.push(A.magFilter),d.push(A.minFilter),d.push(A.anisotropy),d.push(A.internalFormat),d.push(A.format),d.push(A.type),d.push(A.generateMipmaps),d.push(A.premultiplyAlpha),d.push(A.flipY),d.push(A.unpackAlignment),d.push(A.colorSpace),d.join()}function Z(A,d){const O=i.get(A);if(A.isVideoTexture&&Ge(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,A,d);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+d)}function H(A,d){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){K(O,A,d);return}t.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+d)}function ne(A,d){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){K(O,A,d);return}t.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+d)}function N(A,d){const O=i.get(A);if(A.version>0&&O.__version!==A.version){Y(O,A,d);return}t.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+d)}const re={[fo]:e.REPEAT,[lo]:e.CLAMP_TO_EDGE,[co]:e.MIRRORED_REPEAT},fe={[En]:e.NEAREST,[uo]:e.NEAREST_MIPMAP_NEAREST,[Pn]:e.NEAREST_MIPMAP_LINEAR,[on]:e.LINEAR,[ti]:e.LINEAR_MIPMAP_NEAREST,[_n]:e.LINEAR_MIPMAP_LINEAR},he={[So]:e.NEVER,[vo]:e.ALWAYS,[go]:e.LESS,[sa]:e.LEQUAL,[_o]:e.EQUAL,[mo]:e.GEQUAL,[ho]:e.GREATER,[po]:e.NOTEQUAL};function Ue(A,d){if(d.type===Kt&&n.has("OES_texture_float_linear")===!1&&(d.magFilter===on||d.magFilter===ti||d.magFilter===Pn||d.magFilter===_n||d.minFilter===on||d.minFilter===ti||d.minFilter===Pn||d.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(A,e.TEXTURE_WRAP_S,re[d.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,re[d.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,re[d.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,fe[d.magFilter]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,fe[d.minFilter]),d.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,he[d.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(d.magFilter===En||d.minFilter!==Pn&&d.minFilter!==_n||d.type===Kt&&n.has("OES_texture_float_linear")===!1)return;if(d.anisotropy>1||i.get(d).__currentAnisotropy){const O=n.get("EXT_texture_filter_anisotropic");e.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(d.anisotropy,r.getMaxAnisotropy())),i.get(d).__currentAnisotropy=d.anisotropy}}}function De(A,d){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,d.addEventListener("dispose",R));const X=d.source;let $=f.get(X);$===void 0&&($={},f.set(X,$));const W=G(d);if(W!==A.__cacheKey){$[W]===void 0&&($[W]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,O=!0),$[W].usedTimes++;const Re=$[A.__cacheKey];Re!==void 0&&($[A.__cacheKey].usedTimes--,Re.usedTimes===0&&M(d)),A.__cacheKey=W,A.__webglTexture=$[W].texture}return O}function ye(A,d,O){return Math.floor(Math.floor(A/O)/d)}function k(A,d,O,X){const W=A.updateRanges;if(W.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,d.width,d.height,O,X,d.data);else{W.sort((ee,ue)=>ee.start-ue.start);let Re=0;for(let ee=1;ee<W.length;ee++){const ue=W[Re],Pe=W[ee],Ae=ue.start+ue.count,le=ye(Pe.start,d.width,4),Ne=ye(ue.start,d.width,4);Pe.start<=Ae+1&&le===Ne&&ye(Pe.start+Pe.count-1,d.width,4)===le?ue.count=Math.max(ue.count,Pe.start+Pe.count-ue.start):(++Re,W[Re]=Pe)}W.length=Re+1;const ie=e.getParameter(e.UNPACK_ROW_LENGTH),Me=e.getParameter(e.UNPACK_SKIP_PIXELS),Te=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,d.width);for(let ee=0,ue=W.length;ee<ue;ee++){const Pe=W[ee],Ae=Math.floor(Pe.start/4),le=Math.ceil(Pe.count/4),Ne=Ae%d.width,y=Math.floor(Ae/d.width),te=le,ae=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ne),e.pixelStorei(e.UNPACK_SKIP_ROWS,y),t.texSubImage2D(e.TEXTURE_2D,0,Ne,y,te,ae,O,X,d.data)}A.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ie),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),e.pixelStorei(e.UNPACK_SKIP_ROWS,Te)}}function K(A,d,O){let X=e.TEXTURE_2D;(d.isDataArrayTexture||d.isCompressedArrayTexture)&&(X=e.TEXTURE_2D_ARRAY),d.isData3DTexture&&(X=e.TEXTURE_3D);const $=De(A,d),W=d.source;t.bindTexture(X,A.__webglTexture,e.TEXTURE0+O);const Re=i.get(W);if(W.version!==Re.__version||$===!0){t.activeTexture(e.TEXTURE0+O);const ie=ot.getPrimaries(ot.workingColorSpace),Me=d.colorSpace===rn?null:ot.getPrimaries(d.colorSpace),Te=d.colorSpace===rn||ie===Me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,d.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,d.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ee=p(d.image,!1,r.maxTextureSize);ee=dt(d,ee);const ue=a.convert(d.format,d.colorSpace),Pe=a.convert(d.type);let Ae=T(d.internalFormat,ue,Pe,d.colorSpace,d.isVideoTexture);Ue(X,d);let le;const Ne=d.mipmaps,y=d.isVideoTexture!==!0,te=Re.__version===void 0||$===!0,ae=W.dataReady,_e=w(d,ee);if(d.isDepthTexture)Ae=S(d.format===kn,d.type),te&&(y?t.texStorage2D(e.TEXTURE_2D,1,Ae,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,Ae,ee.width,ee.height,0,ue,Pe,null));else if(d.isDataTexture)if(Ne.length>0){y&&te&&t.texStorage2D(e.TEXTURE_2D,_e,Ae,Ne[0].width,Ne[0].height);for(let J=0,q=Ne.length;J<q;J++)le=Ne[J],y?ae&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,le.width,le.height,ue,Pe,le.data):t.texImage2D(e.TEXTURE_2D,J,Ae,le.width,le.height,0,ue,Pe,le.data);d.generateMipmaps=!1}else y?(te&&t.texStorage2D(e.TEXTURE_2D,_e,Ae,ee.width,ee.height),ae&&k(d,ee,ue,Pe)):t.texImage2D(e.TEXTURE_2D,0,Ae,ee.width,ee.height,0,ue,Pe,ee.data);else if(d.isCompressedTexture)if(d.isCompressedArrayTexture){y&&te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Ae,Ne[0].width,Ne[0].height,ee.depth);for(let J=0,q=Ne.length;J<q;J++)if(le=Ne[J],d.format!==Ot)if(ue!==null)if(y){if(ae)if(d.layerUpdates.size>0){const Se=xr(le.width,le.height,d.format,d.type);for(const Ie of d.layerUpdates){const Qe=le.data.subarray(Ie*Se/le.data.BYTES_PER_ELEMENT,(Ie+1)*Se/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,Ie,le.width,le.height,1,ue,Qe)}d.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,le.width,le.height,ee.depth,ue,le.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,Ae,le.width,le.height,ee.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else y?ae&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,le.width,le.height,ee.depth,ue,Pe,le.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,Ae,le.width,le.height,ee.depth,0,ue,Pe,le.data)}else{y&&te&&t.texStorage2D(e.TEXTURE_2D,_e,Ae,Ne[0].width,Ne[0].height);for(let J=0,q=Ne.length;J<q;J++)le=Ne[J],d.format!==Ot?ue!==null?y?ae&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,le.width,le.height,ue,le.data):t.compressedTexImage2D(e.TEXTURE_2D,J,Ae,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):y?ae&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,le.width,le.height,ue,Pe,le.data):t.texImage2D(e.TEXTURE_2D,J,Ae,le.width,le.height,0,ue,Pe,le.data)}else if(d.isDataArrayTexture)if(y){if(te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Ae,ee.width,ee.height,ee.depth),ae)if(d.layerUpdates.size>0){const J=xr(ee.width,ee.height,d.format,d.type);for(const q of d.layerUpdates){const Se=ee.data.subarray(q*J/ee.data.BYTES_PER_ELEMENT,(q+1)*J/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,q,ee.width,ee.height,1,ue,Pe,Se)}d.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,Pe,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Ae,ee.width,ee.height,ee.depth,0,ue,Pe,ee.data);else if(d.isData3DTexture)y?(te&&t.texStorage3D(e.TEXTURE_3D,_e,Ae,ee.width,ee.height,ee.depth),ae&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,Pe,ee.data)):t.texImage3D(e.TEXTURE_3D,0,Ae,ee.width,ee.height,ee.depth,0,ue,Pe,ee.data);else if(d.isFramebufferTexture){if(te)if(y)t.texStorage2D(e.TEXTURE_2D,_e,Ae,ee.width,ee.height);else{let J=ee.width,q=ee.height;for(let Se=0;Se<_e;Se++)t.texImage2D(e.TEXTURE_2D,Se,Ae,J,q,0,ue,Pe,null),J>>=1,q>>=1}}else if(Ne.length>0){if(y&&te){const J=rt(Ne[0]);t.texStorage2D(e.TEXTURE_2D,_e,Ae,J.width,J.height)}for(let J=0,q=Ne.length;J<q;J++)le=Ne[J],y?ae&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,ue,Pe,le):t.texImage2D(e.TEXTURE_2D,J,Ae,ue,Pe,le);d.generateMipmaps=!1}else if(y){if(te){const J=rt(ee);t.texStorage2D(e.TEXTURE_2D,_e,Ae,J.width,J.height)}ae&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Pe,ee)}else t.texImage2D(e.TEXTURE_2D,0,Ae,ue,Pe,ee);l(d)&&o(X),Re.__version=W.version,d.onUpdate&&d.onUpdate(d)}A.__version=d.version}function Y(A,d,O){if(d.image.length!==6)return;const X=De(A,d),$=d.source;t.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+O);const W=i.get($);if($.version!==W.__version||X===!0){t.activeTexture(e.TEXTURE0+O);const Re=ot.getPrimaries(ot.workingColorSpace),ie=d.colorSpace===rn?null:ot.getPrimaries(d.colorSpace),Me=d.colorSpace===rn||Re===ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,d.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,d.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Te=d.isCompressedTexture||d.image[0].isCompressedTexture,ee=d.image[0]&&d.image[0].isDataTexture,ue=[];for(let q=0;q<6;q++)!Te&&!ee?ue[q]=p(d.image[q],!0,r.maxCubemapSize):ue[q]=ee?d.image[q].image:d.image[q],ue[q]=dt(d,ue[q]);const Pe=ue[0],Ae=a.convert(d.format,d.colorSpace),le=a.convert(d.type),Ne=T(d.internalFormat,Ae,le,d.colorSpace),y=d.isVideoTexture!==!0,te=W.__version===void 0||X===!0,ae=$.dataReady;let _e=w(d,Pe);Ue(e.TEXTURE_CUBE_MAP,d);let J;if(Te){y&&te&&t.texStorage2D(e.TEXTURE_CUBE_MAP,_e,Ne,Pe.width,Pe.height);for(let q=0;q<6;q++){J=ue[q].mipmaps;for(let Se=0;Se<J.length;Se++){const Ie=J[Se];d.format!==Ot?Ae!==null?y?ae&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se,0,0,Ie.width,Ie.height,Ae,Ie.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se,Ne,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):y?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se,0,0,Ie.width,Ie.height,Ae,le,Ie.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se,Ne,Ie.width,Ie.height,0,Ae,le,Ie.data)}}}else{if(J=d.mipmaps,y&&te){J.length>0&&_e++;const q=rt(ue[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,_e,Ne,q.width,q.height)}for(let q=0;q<6;q++)if(ee){y?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ue[q].width,ue[q].height,Ae,le,ue[q].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ne,ue[q].width,ue[q].height,0,Ae,le,ue[q].data);for(let Se=0;Se<J.length;Se++){const Qe=J[Se].image[q].image;y?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se+1,0,0,Qe.width,Qe.height,Ae,le,Qe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se+1,Ne,Qe.width,Qe.height,0,Ae,le,Qe.data)}}else{y?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Ae,le,ue[q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ne,Ae,le,ue[q]);for(let Se=0;Se<J.length;Se++){const Ie=J[Se];y?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se+1,0,0,Ae,le,Ie.image[q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se+1,Ne,Ae,le,Ie.image[q])}}}l(d)&&o(e.TEXTURE_CUBE_MAP),W.__version=$.version,d.onUpdate&&d.onUpdate(d)}A.__version=d.version}function oe(A,d,O,X,$,W){const Re=a.convert(O.format,O.colorSpace),ie=a.convert(O.type),Me=T(O.internalFormat,Re,ie,O.colorSpace),Te=i.get(d),ee=i.get(O);if(ee.__renderTarget=d,!Te.__hasExternalTextures){const ue=Math.max(1,d.width>>W),Pe=Math.max(1,d.height>>W);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?t.texImage3D($,W,Me,ue,Pe,d.depth,0,Re,ie,null):t.texImage2D($,W,Me,ue,Pe,0,Re,ie,null)}t.bindFramebuffer(e.FRAMEBUFFER,A),ge(d)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,X,$,ee.__webglTexture,0,Ze(d)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,X,$,ee.__webglTexture,W),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Q(A,d,O){if(e.bindRenderbuffer(e.RENDERBUFFER,A),d.depthBuffer){const X=d.depthTexture,$=X&&X.isDepthTexture?X.type:null,W=S(d.stencilBuffer,$),Re=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=Ze(d);ge(d)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ie,W,d.width,d.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,W,d.width,d.height):e.renderbufferStorage(e.RENDERBUFFER,W,d.width,d.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Re,e.RENDERBUFFER,A)}else{const X=d.textures;for(let $=0;$<X.length;$++){const W=X[$],Re=a.convert(W.format,W.colorSpace),ie=a.convert(W.type),Me=T(W.internalFormat,Re,ie,W.colorSpace),Te=Ze(d);O&&ge(d)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te,Me,d.width,d.height):ge(d)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te,Me,d.width,d.height):e.renderbufferStorage(e.RENDERBUFFER,Me,d.width,d.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(A,d){if(d&&d.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,A),!(d.depthTexture&&d.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(d.depthTexture);X.__renderTarget=d,(!X.__webglTexture||d.depthTexture.image.width!==d.width||d.depthTexture.image.height!==d.height)&&(d.depthTexture.image.width=d.width,d.depthTexture.image.height=d.height,d.depthTexture.needsUpdate=!0),Z(d.depthTexture,0);const $=X.__webglTexture,W=Ze(d);if(d.depthTexture.format===Ui)ge(d)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0,W):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0);else if(d.depthTexture.format===kn)ge(d)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0,W):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Xe(A){const d=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(d.__boundDepthTexture!==A.depthTexture){const X=A.depthTexture;if(d.__depthDisposeCallback&&d.__depthDisposeCallback(),X){const $=()=>{delete d.__boundDepthTexture,delete d.__depthDisposeCallback,X.removeEventListener("dispose",$)};X.addEventListener("dispose",$),d.__depthDisposeCallback=$}d.__boundDepthTexture=X}if(A.depthTexture&&!d.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const X=A.texture.mipmaps;X&&X.length>0?se(d.__webglFramebuffer[0],A):se(d.__webglFramebuffer,A)}else if(O){d.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer[X]),d.__webglDepthbuffer[X]===void 0)d.__webglDepthbuffer[X]=e.createRenderbuffer(),Q(d.__webglDepthbuffer[X],A,!1);else{const $=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=d.__webglDepthbuffer[X];e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,W)}}else{const X=A.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),d.__webglDepthbuffer===void 0)d.__webglDepthbuffer=e.createRenderbuffer(),Q(d.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=d.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,W)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Fe(A,d,O){const X=i.get(A);d!==void 0&&oe(X.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&Xe(A)}function P(A){const d=A.texture,O=i.get(A),X=i.get(d);A.addEventListener("dispose",L);const $=A.textures,W=A.isWebGLCubeRenderTarget===!0,Re=$.length>1;if(Re||(X.__webglTexture===void 0&&(X.__webglTexture=e.createTexture()),X.__version=d.version,c.memory.textures++),W){O.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(d.mipmaps&&d.mipmaps.length>0){O.__webglFramebuffer[ie]=[];for(let Me=0;Me<d.mipmaps.length;Me++)O.__webglFramebuffer[ie][Me]=e.createFramebuffer()}else O.__webglFramebuffer[ie]=e.createFramebuffer()}else{if(d.mipmaps&&d.mipmaps.length>0){O.__webglFramebuffer=[];for(let ie=0;ie<d.mipmaps.length;ie++)O.__webglFramebuffer[ie]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(Re)for(let ie=0,Me=$.length;ie<Me;ie++){const Te=i.get($[ie]);Te.__webglTexture===void 0&&(Te.__webglTexture=e.createTexture(),c.memory.textures++)}if(A.samples>0&&ge(A)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ie=0;ie<$.length;ie++){const Me=$[ie];O.__webglColorRenderbuffer[ie]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[ie]);const Te=a.convert(Me.format,Me.colorSpace),ee=a.convert(Me.type),ue=T(Me.internalFormat,Te,ee,Me.colorSpace,A.isXRRenderTarget===!0),Pe=Ze(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe,ue,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,O.__webglColorRenderbuffer[ie])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),Q(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(W){t.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture),Ue(e.TEXTURE_CUBE_MAP,d);for(let ie=0;ie<6;ie++)if(d.mipmaps&&d.mipmaps.length>0)for(let Me=0;Me<d.mipmaps.length;Me++)oe(O.__webglFramebuffer[ie][Me],A,d,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Me);else oe(O.__webglFramebuffer[ie],A,d,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);l(d)&&o(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ie=0,Me=$.length;ie<Me;ie++){const Te=$[ie],ee=i.get(Te);let ue=e.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ue,ee.__webglTexture),Ue(ue,Te),oe(O.__webglFramebuffer,A,Te,e.COLOR_ATTACHMENT0+ie,ue,0),l(Te)&&o(ue)}t.unbindTexture()}else{let ie=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ie=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ie,X.__webglTexture),Ue(ie,d),d.mipmaps&&d.mipmaps.length>0)for(let Me=0;Me<d.mipmaps.length;Me++)oe(O.__webglFramebuffer[Me],A,d,e.COLOR_ATTACHMENT0,ie,Me);else oe(O.__webglFramebuffer,A,d,e.COLOR_ATTACHMENT0,ie,0);l(d)&&o(ie),t.unbindTexture()}A.depthBuffer&&Xe(A)}function Be(A){const d=A.textures;for(let O=0,X=d.length;O<X;O++){const $=d[O];if(l($)){const W=b(A),Re=i.get($).__webglTexture;t.bindTexture(W,Re),o(W),t.unbindTexture()}}}const Ee=[],Ve=[];function xe(A){if(A.samples>0){if(ge(A)===!1){const d=A.textures,O=A.width,X=A.height;let $=e.COLOR_BUFFER_BIT;const W=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Re=i.get(A),ie=d.length>1;if(ie)for(let Te=0;Te<d.length;Te++)t.bindFramebuffer(e.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Me=A.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Te=0;Te<d.length;Te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),ie){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);const ee=i.get(d[Te]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0)}e.blitFramebuffer(0,0,O,X,0,0,O,X,$,e.NEAREST),_===!0&&(Ee.length=0,Ve.length=0,Ee.push(e.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ee.push(W),Ve.push(W),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ve)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ie)for(let Te=0;Te<d.length;Te++){t.bindFramebuffer(e.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);const ee=i.get(d[Te]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,ee,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&_){const d=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[d])}}}function Ze(A){return Math.min(r.maxSamples,A.samples)}function ge(A){const d=i.get(A);return A.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&d.__useRenderToTexture!==!1}function Ge(A){const d=c.render.frame;v.get(A)!==d&&(v.set(A,d),A.update())}function dt(A,d){const O=A.colorSpace,X=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Kn&&O!==rn&&(ot.getTransfer(O)===je?(X!==Ot||$!==jt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),d}function rt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=ne,this.setTextureCube=N,this.rebindTextures=Fe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ge}function tu(e,n){function t(i,r=rn){let a;const c=ot.getTransfer(r);if(i===jt)return e.UNSIGNED_BYTE;if(i===la)return e.UNSIGNED_SHORT_4_4_4_4;if(i===fa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ao)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ro)return e.BYTE;if(i===bo)return e.SHORT;if(i===Wn)return e.UNSIGNED_SHORT;if(i===da)return e.INT;if(i===Tn)return e.UNSIGNED_INT;if(i===Kt)return e.FLOAT;if(i===Yn)return e.HALF_FLOAT;if(i===Co)return e.ALPHA;if(i===wo)return e.RGB;if(i===Ot)return e.RGBA;if(i===Ui)return e.DEPTH_COMPONENT;if(i===kn)return e.DEPTH_STENCIL;if(i===Po)return e.RED;if(i===ua)return e.RED_INTEGER;if(i===Lo)return e.RG;if(i===pa)return e.RG_INTEGER;if(i===ha)return e.RGBA_INTEGER;if(i===ni||i===ii||i===ri||i===ai)if(c===je)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ni)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ii)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ri)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ai)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ni)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ii)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ri)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ai)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xi||i===qi||i===Yi||i===Ki)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Xi)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qi)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yi)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ki)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zi||i===$i||i===Qi)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Zi||i===$i)return c===je?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Qi)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ji||i===ji||i===er||i===tr||i===nr||i===ir||i===rr||i===ar||i===or||i===sr||i===cr||i===lr||i===fr||i===dr)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ji)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ji)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===er)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tr)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nr)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ir)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rr)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ar)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===or)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sr)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cr)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lr)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fr)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dr)return c===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oi||i===ur||i===pr)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===oi)return c===je?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ur)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yo||i===hr||i===mr||i===_r)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===oi)return a.COMPRESSED_RED_RGTC1_EXT;if(i===hr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_r)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}class Pa extends va{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}}const nu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iu=`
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

}`;class ru{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Pa(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Dt({vertexShader:nu,fragmentShader:iu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class au extends ka{constructor(n,t){super();const i=this;let r=null,a=1,c=null,s="local-floor",_=1,h=null,v=null,E=null,f=null,u=null,x=null;const p=new ru,l={},o=t.getContextAttributes();let b=null,T=null;const S=[],w=[],R=new gt;let L=null;const U=new Sn;U.viewport=new Et;const M=new Sn;M.viewport=new Et;const m=[U,M],C=new za;let V=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=S[k];return K===void 0&&(K=new ei,S[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=S[k];return K===void 0&&(K=new ei,S[k]=K),K.getGripSpace()},this.getHand=function(k){let K=S[k];return K===void 0&&(K=new ei,S[k]=K),K.getHandSpace()};function G(k){const K=w.indexOf(k.inputSource);if(K===-1)return;const Y=S[K];Y!==void 0&&(Y.update(k.inputSource,k.frame,h||c),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function Z(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",H);for(let k=0;k<S.length;k++){const K=w[k];K!==null&&(w[k]=null,S[k].disconnect(K))}V=null,z=null,p.reset();for(const k in l)delete l[k];n.setRenderTarget(b),u=null,f=null,E=null,r=null,T=null,ye.stop(),i.isPresenting=!1,n.setPixelRatio(L),n.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){s=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(k){h=k},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return E},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(b=n.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",H),o.xrCompatible!==!0&&await t.makeXRCompatible(),L=n.getPixelRatio(),n.getSize(R),typeof XRWebGLBinding<"u"&&(E=new XRWebGLBinding(r,t)),E!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,oe=null,Q=null;o.depth&&(Q=o.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=o.stencil?kn:Ui,oe=o.stencil?xn:Tn);const se={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:a};f=E.createProjectionLayer(se),r.updateRenderState({layers:[f]}),n.setPixelRatio(1),n.setSize(f.textureWidth,f.textureHeight,!1),T=new fn(f.textureWidth,f.textureHeight,{format:Ot,type:jt,depthTexture:new oa(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:o.stencil,colorSpace:n.outputColorSpace,samples:o.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Y={antialias:o.antialias,alpha:!0,depth:o.depth,stencil:o.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:u}),n.setPixelRatio(1),n.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new fn(u.framebufferWidth,u.framebufferHeight,{format:Ot,type:jt,colorSpace:n.outputColorSpace,stencilBuffer:o.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(_),h=null,c=await r.requestReferenceSpace(s),ye.setContext(r),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(k){for(let K=0;K<k.removed.length;K++){const Y=k.removed[K],oe=w.indexOf(Y);oe>=0&&(w[oe]=null,S[oe].disconnect(Y))}for(let K=0;K<k.added.length;K++){const Y=k.added[K];let oe=w.indexOf(Y);if(oe===-1){for(let se=0;se<S.length;se++)if(se>=w.length){w.push(Y),oe=se;break}else if(w[se]===null){w[se]=Y,oe=se;break}if(oe===-1)break}const Q=S[oe];Q&&Q.connect(Y)}}const ne=new Oe,N=new Oe;function re(k,K,Y){ne.setFromMatrixPosition(K.matrixWorld),N.setFromMatrixPosition(Y.matrixWorld);const oe=ne.distanceTo(N),Q=K.projectionMatrix.elements,se=Y.projectionMatrix.elements,Xe=Q[14]/(Q[10]-1),Fe=Q[14]/(Q[10]+1),P=(Q[9]+1)/Q[5],Be=(Q[9]-1)/Q[5],Ee=(Q[8]-1)/Q[0],Ve=(se[8]+1)/se[0],xe=Xe*Ee,Ze=Xe*Ve,ge=oe/(-Ee+Ve),Ge=ge*-Ee;if(K.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ge),k.translateZ(ge),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Q[10]===-1)k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const dt=Xe+ge,rt=Fe+ge,A=xe-Ge,d=Ze+(oe-Ge),O=P*Fe/rt*dt,X=Be*Fe/rt*dt;k.projectionMatrix.makePerspective(A,d,O,X,dt,rt),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function fe(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let K=k.near,Y=k.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(Y=p.depthFar)),C.near=M.near=U.near=K,C.far=M.far=U.far=Y,(V!==C.near||z!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),V=C.near,z=C.far),C.layers.mask=k.layers.mask|6,U.layers.mask=C.layers.mask&3,M.layers.mask=C.layers.mask&5;const oe=k.parent,Q=C.cameras;fe(C,oe);for(let se=0;se<Q.length;se++)fe(Q[se],oe);Q.length===2?re(C,U,M):C.projectionMatrix.copy(U.projectionMatrix),he(k,C,oe)};function he(k,K,Y){Y===null?k.matrix.copy(K.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(K.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Wa*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&u===null))return _},this.setFoveation=function(k){_=k,f!==null&&(f.fixedFoveation=k),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(k){return l[k]};let Ue=null;function De(k,K){if(v=K.getViewerPose(h||c),x=K,v!==null){const Y=v.views;u!==null&&(n.setRenderTargetFramebuffer(T,u.framebuffer),n.setRenderTarget(T));let oe=!1;Y.length!==C.cameras.length&&(C.cameras.length=0,oe=!0);for(let Fe=0;Fe<Y.length;Fe++){const P=Y[Fe];let Be=null;if(u!==null)Be=u.getViewport(P);else{const Ve=E.getViewSubImage(f,P);Be=Ve.viewport,Fe===0&&(n.setRenderTargetTextures(T,Ve.colorTexture,Ve.depthStencilTexture),n.setRenderTarget(T))}let Ee=m[Fe];Ee===void 0&&(Ee=new Sn,Ee.layers.enable(Fe),Ee.viewport=new Et,m[Fe]=Ee),Ee.matrix.fromArray(P.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(P.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Be.x,Be.y,Be.width,Be.height),Fe===0&&(C.matrix.copy(Ee.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),oe===!0&&C.cameras.push(Ee)}const Q=r.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){const Fe=E.getDepthInformation(Y[0]);Fe&&Fe.isValid&&Fe.texture&&p.init(Fe,r.renderState)}if(Q&&Q.includes("camera-access")&&(n.state.unbindTexture(),E))for(let Fe=0;Fe<Y.length;Fe++){const P=Y[Fe].camera;if(P){let Be=l[P];Be||(Be=new Pa,l[P]=Be);const Ee=E.getCameraImage(P);Be.sourceTexture=Ee}}}for(let Y=0;Y<S.length;Y++){const oe=w[Y],Q=S[Y];oe!==null&&Q!==void 0&&Q.update(oe,K,h||c)}Ue&&Ue(k,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),x=null}const ye=new Aa;ye.setAnimationLoop(De),this.setAnimationLoop=function(k){Ue=k},this.dispose=function(){}}}const kt=new ga,ou=new ln;function su(e,n){function t(l,o){l.matrixAutoUpdate===!0&&l.updateMatrix(),o.value.copy(l.matrix)}function i(l,o){o.color.getRGB(l.fogColor.value,_a(e)),o.isFog?(l.fogNear.value=o.near,l.fogFar.value=o.far):o.isFogExp2&&(l.fogDensity.value=o.density)}function r(l,o,b,T,S){o.isMeshBasicMaterial||o.isMeshLambertMaterial?a(l,o):o.isMeshToonMaterial?(a(l,o),E(l,o)):o.isMeshPhongMaterial?(a(l,o),v(l,o)):o.isMeshStandardMaterial?(a(l,o),f(l,o),o.isMeshPhysicalMaterial&&u(l,o,S)):o.isMeshMatcapMaterial?(a(l,o),x(l,o)):o.isMeshDepthMaterial?a(l,o):o.isMeshDistanceMaterial?(a(l,o),p(l,o)):o.isMeshNormalMaterial?a(l,o):o.isLineBasicMaterial?(c(l,o),o.isLineDashedMaterial&&s(l,o)):o.isPointsMaterial?_(l,o,b,T):o.isSpriteMaterial?h(l,o):o.isShadowMaterial?(l.color.value.copy(o.color),l.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function a(l,o){l.opacity.value=o.opacity,o.color&&l.diffuse.value.copy(o.color),o.emissive&&l.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(l.map.value=o.map,t(o.map,l.mapTransform)),o.alphaMap&&(l.alphaMap.value=o.alphaMap,t(o.alphaMap,l.alphaMapTransform)),o.bumpMap&&(l.bumpMap.value=o.bumpMap,t(o.bumpMap,l.bumpMapTransform),l.bumpScale.value=o.bumpScale,o.side===At&&(l.bumpScale.value*=-1)),o.normalMap&&(l.normalMap.value=o.normalMap,t(o.normalMap,l.normalMapTransform),l.normalScale.value.copy(o.normalScale),o.side===At&&l.normalScale.value.negate()),o.displacementMap&&(l.displacementMap.value=o.displacementMap,t(o.displacementMap,l.displacementMapTransform),l.displacementScale.value=o.displacementScale,l.displacementBias.value=o.displacementBias),o.emissiveMap&&(l.emissiveMap.value=o.emissiveMap,t(o.emissiveMap,l.emissiveMapTransform)),o.specularMap&&(l.specularMap.value=o.specularMap,t(o.specularMap,l.specularMapTransform)),o.alphaTest>0&&(l.alphaTest.value=o.alphaTest);const b=n.get(o),T=b.envMap,S=b.envMapRotation;T&&(l.envMap.value=T,kt.copy(S),kt.x*=-1,kt.y*=-1,kt.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(kt.y*=-1,kt.z*=-1),l.envMapRotation.value.setFromMatrix4(ou.makeRotationFromEuler(kt)),l.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,l.reflectivity.value=o.reflectivity,l.ior.value=o.ior,l.refractionRatio.value=o.refractionRatio),o.lightMap&&(l.lightMap.value=o.lightMap,l.lightMapIntensity.value=o.lightMapIntensity,t(o.lightMap,l.lightMapTransform)),o.aoMap&&(l.aoMap.value=o.aoMap,l.aoMapIntensity.value=o.aoMapIntensity,t(o.aoMap,l.aoMapTransform))}function c(l,o){l.diffuse.value.copy(o.color),l.opacity.value=o.opacity,o.map&&(l.map.value=o.map,t(o.map,l.mapTransform))}function s(l,o){l.dashSize.value=o.dashSize,l.totalSize.value=o.dashSize+o.gapSize,l.scale.value=o.scale}function _(l,o,b,T){l.diffuse.value.copy(o.color),l.opacity.value=o.opacity,l.size.value=o.size*b,l.scale.value=T*.5,o.map&&(l.map.value=o.map,t(o.map,l.uvTransform)),o.alphaMap&&(l.alphaMap.value=o.alphaMap,t(o.alphaMap,l.alphaMapTransform)),o.alphaTest>0&&(l.alphaTest.value=o.alphaTest)}function h(l,o){l.diffuse.value.copy(o.color),l.opacity.value=o.opacity,l.rotation.value=o.rotation,o.map&&(l.map.value=o.map,t(o.map,l.mapTransform)),o.alphaMap&&(l.alphaMap.value=o.alphaMap,t(o.alphaMap,l.alphaMapTransform)),o.alphaTest>0&&(l.alphaTest.value=o.alphaTest)}function v(l,o){l.specular.value.copy(o.specular),l.shininess.value=Math.max(o.shininess,1e-4)}function E(l,o){o.gradientMap&&(l.gradientMap.value=o.gradientMap)}function f(l,o){l.metalness.value=o.metalness,o.metalnessMap&&(l.metalnessMap.value=o.metalnessMap,t(o.metalnessMap,l.metalnessMapTransform)),l.roughness.value=o.roughness,o.roughnessMap&&(l.roughnessMap.value=o.roughnessMap,t(o.roughnessMap,l.roughnessMapTransform)),o.envMap&&(l.envMapIntensity.value=o.envMapIntensity)}function u(l,o,b){l.ior.value=o.ior,o.sheen>0&&(l.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),l.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(l.sheenColorMap.value=o.sheenColorMap,t(o.sheenColorMap,l.sheenColorMapTransform)),o.sheenRoughnessMap&&(l.sheenRoughnessMap.value=o.sheenRoughnessMap,t(o.sheenRoughnessMap,l.sheenRoughnessMapTransform))),o.clearcoat>0&&(l.clearcoat.value=o.clearcoat,l.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(l.clearcoatMap.value=o.clearcoatMap,t(o.clearcoatMap,l.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,t(o.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(l.clearcoatNormalMap.value=o.clearcoatNormalMap,t(o.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===At&&l.clearcoatNormalScale.value.negate())),o.dispersion>0&&(l.dispersion.value=o.dispersion),o.iridescence>0&&(l.iridescence.value=o.iridescence,l.iridescenceIOR.value=o.iridescenceIOR,l.iridescenceThicknessMinimum.value=o.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=o.iridescenceThicknessRange[1],o.iridescenceMap&&(l.iridescenceMap.value=o.iridescenceMap,t(o.iridescenceMap,l.iridescenceMapTransform)),o.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=o.iridescenceThicknessMap,t(o.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),o.transmission>0&&(l.transmission.value=o.transmission,l.transmissionSamplerMap.value=b.texture,l.transmissionSamplerSize.value.set(b.width,b.height),o.transmissionMap&&(l.transmissionMap.value=o.transmissionMap,t(o.transmissionMap,l.transmissionMapTransform)),l.thickness.value=o.thickness,o.thicknessMap&&(l.thicknessMap.value=o.thicknessMap,t(o.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=o.attenuationDistance,l.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(l.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(l.anisotropyMap.value=o.anisotropyMap,t(o.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=o.specularIntensity,l.specularColor.value.copy(o.specularColor),o.specularColorMap&&(l.specularColorMap.value=o.specularColorMap,t(o.specularColorMap,l.specularColorMapTransform)),o.specularIntensityMap&&(l.specularIntensityMap.value=o.specularIntensityMap,t(o.specularIntensityMap,l.specularIntensityMapTransform))}function x(l,o){o.matcap&&(l.matcap.value=o.matcap)}function p(l,o){const b=n.get(o).light;l.referencePosition.value.setFromMatrixPosition(b.matrixWorld),l.nearDistance.value=b.shadow.camera.near,l.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function cu(e,n,t,i){let r={},a={},c=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function _(b,T){const S=T.program;i.uniformBlockBinding(b,S)}function h(b,T){let S=r[b.id];S===void 0&&(x(b),S=v(b),r[b.id]=S,b.addEventListener("dispose",l));const w=T.program;i.updateUBOMapping(b,w);const R=n.render.frame;a[b.id]!==R&&(f(b),a[b.id]=R)}function v(b){const T=E();b.__bindingPointIndex=T;const S=e.createBuffer(),w=b.__size,R=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,w,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,T,S),S}function E(){for(let b=0;b<s;b++)if(c.indexOf(b)===-1)return c.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const T=r[b.id],S=b.uniforms,w=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let R=0,L=S.length;R<L;R++){const U=Array.isArray(S[R])?S[R]:[S[R]];for(let M=0,m=U.length;M<m;M++){const C=U[M];if(u(C,R,M,w)===!0){const V=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let G=0;for(let Z=0;Z<z.length;Z++){const H=z[Z],ne=p(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,e.bufferSubData(e.UNIFORM_BUFFER,V+G,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,G),G+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,V,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(b,T,S,w){const R=b.value,L=T+"_"+S;if(w[L]===void 0)return typeof R=="number"||typeof R=="boolean"?w[L]=R:w[L]=R.clone(),!0;{const U=w[L];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return w[L]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function x(b){const T=b.uniforms;let S=0;const w=16;for(let L=0,U=T.length;L<U;L++){const M=Array.isArray(T[L])?T[L]:[T[L]];for(let m=0,C=M.length;m<C;m++){const V=M[m],z=Array.isArray(V.value)?V.value:[V.value];for(let G=0,Z=z.length;G<Z;G++){const H=z[G],ne=p(H),N=S%w,re=N%ne.boundary,fe=N+re;S+=re,fe!==0&&w-fe<ne.storage&&(S+=w-fe),V.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=S,S+=ne.storage}}}const R=S%w;return R>0&&(S+=w-R),b.__size=S,b.__cache={},this}function p(b){const T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function l(b){const T=b.target;T.removeEventListener("dispose",l);const S=c.indexOf(T.__bindingPointIndex);c.splice(S,1),e.deleteBuffer(r[T.id]),delete r[T.id],delete a[T.id]}function o(){for(const b in r)e.deleteBuffer(r[b]);c=[],r={},a={}}return{bind:_,update:h,dispose:o}}class lu{constructor(n={}){const{canvas:t=Ha(),context:i=null,depth:r=!0,stencil:a=!1,alpha:c=!1,antialias:s=!1,premultipliedAlpha:_=!0,preserveDrawingBuffer:h=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:E=!1,reversedDepthBuffer:f=!1}=n;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=c;const x=new Uint32Array(4),p=new Int32Array(4);let l=null,o=null;const b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let w=!1;this._outputColorSpace=yi;let R=0,L=0,U=null,M=-1,m=null;const C=new Et,V=new Et;let z=null;const G=new pe(0);let Z=0,H=t.width,ne=t.height,N=1,re=null,fe=null;const he=new Et(0,0,H,ne),Ue=new Et(0,0,H,ne);let De=!1;const ye=new aa;let k=!1,K=!1;const Y=new ln,oe=new Oe,Q=new Et,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Fe(){return U===null?N:1}let P=i;function Be(g,D){return t.getContext(g,D)}try{const g={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:_,preserveDrawingBuffer:h,powerPreference:v,failIfMajorPerformanceCaveat:E};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ga}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",J,!1),P===null){const D="webgl2";if(P=Be(D,g),P===null)throw Be(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let Ee,Ve,xe,Ze,ge,Ge,dt,rt,A,d,O,X,$,W,Re,ie,Me,Te,ee,ue,Pe,Ae,le,Ne;function y(){Ee=new Sf(P),Ee.init(),Ae=new tu(P,Ee),Ve=new uf(P,Ee,n,Ae),xe=new jd(P,Ee),Ve.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),Ze=new xf(P),ge=new Gd,Ge=new eu(P,Ee,xe,ge,Ve,Ae,Ze),dt=new hf(S),rt=new vf(S),A=new Cs(P),le=new ff(P,A),d=new Ef(P,A,Ze,le),O=new Af(P,d,A,Ze),ee=new Tf(P,Ve,Ge),ie=new pf(ge),X=new Hd(S,dt,rt,Ee,Ve,le,ie),$=new su(S,ge),W=new kd,Re=new Kd(Ee),Te=new lf(S,dt,rt,xe,O,u,_),Me=new Qd(S,O,Ve),Ne=new cu(P,Ze,Ve,xe),ue=new df(P,Ee,Ze),Pe=new Mf(P,Ee,Ze),Ze.programs=X.programs,S.capabilities=Ve,S.extensions=Ee,S.properties=ge,S.renderLists=W,S.shadowMap=Me,S.state=xe,S.info=Ze}y();const te=new au(S,P);this.xr=te,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const g=Ee.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){const g=Ee.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(g){g!==void 0&&(N=g,this.setSize(H,ne,!1))},this.getSize=function(g){return g.set(H,ne)},this.setSize=function(g,D,F=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=g,ne=D,t.width=Math.floor(g*N),t.height=Math.floor(D*N),F===!0&&(t.style.width=g+"px",t.style.height=D+"px"),this.setViewport(0,0,g,D)},this.getDrawingBufferSize=function(g){return g.set(H*N,ne*N).floor()},this.setDrawingBufferSize=function(g,D,F){H=g,ne=D,N=F,t.width=Math.floor(g*F),t.height=Math.floor(D*F),this.setViewport(0,0,g,D)},this.getCurrentViewport=function(g){return g.copy(C)},this.getViewport=function(g){return g.copy(he)},this.setViewport=function(g,D,F,B){g.isVector4?he.set(g.x,g.y,g.z,g.w):he.set(g,D,F,B),xe.viewport(C.copy(he).multiplyScalar(N).round())},this.getScissor=function(g){return g.copy(Ue)},this.setScissor=function(g,D,F,B){g.isVector4?Ue.set(g.x,g.y,g.z,g.w):Ue.set(g,D,F,B),xe.scissor(V.copy(Ue).multiplyScalar(N).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(g){xe.setScissorTest(De=g)},this.setOpaqueSort=function(g){re=g},this.setTransparentSort=function(g){fe=g},this.getClearColor=function(g){return g.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(g=!0,D=!0,F=!0){let B=0;if(g){let I=!1;if(U!==null){const j=U.texture.format;I=j===ha||j===pa||j===ua}if(I){const j=U.texture.type,de=j===jt||j===Tn||j===Wn||j===xn||j===la||j===fa,ve=Te.getClearColor(),me=Te.getClearAlpha(),we=ve.r,Le=ve.g,be=ve.b;de?(x[0]=we,x[1]=Le,x[2]=be,x[3]=me,P.clearBufferuiv(P.COLOR,0,x)):(p[0]=we,p[1]=Le,p[2]=be,p[3]=me,P.clearBufferiv(P.COLOR,0,p))}else B|=P.COLOR_BUFFER_BIT}D&&(B|=P.DEPTH_BUFFER_BIT),F&&(B|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",J,!1),Te.dispose(),W.dispose(),Re.dispose(),ge.dispose(),dt.dispose(),rt.dispose(),O.dispose(),le.dispose(),Ne.dispose(),X.dispose(),te.dispose(),te.removeEventListener("sessionstart",Lt),te.removeEventListener("sessionend",Bi),Ht.stop()};function ae(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const g=Ze.autoReset,D=Me.enabled,F=Me.autoUpdate,B=Me.needsUpdate,I=Me.type;y(),Ze.autoReset=g,Me.enabled=D,Me.autoUpdate=F,Me.needsUpdate=B,Me.type=I}function J(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function q(g){const D=g.target;D.removeEventListener("dispose",q),Se(D)}function Se(g){Ie(g),ge.remove(g)}function Ie(g){const D=ge.get(g).programs;D!==void 0&&(D.forEach(function(F){X.releaseProgram(F)}),g.isShaderMaterial&&X.releaseShaderCache(g))}this.renderBufferDirect=function(g,D,F,B,I,j){D===null&&(D=se);const de=I.isMesh&&I.matrixWorld.determinant()<0,ve=Da(g,D,F,B,I);xe.setMaterial(B,de);let me=F.index,we=1;if(B.wireframe===!0){if(me=d.getWireframeAttribute(F),me===void 0)return;we=2}const Le=F.drawRange,be=F.attributes.position;let ke=Le.start*we,Ke=(Le.start+Le.count)*we;j!==null&&(ke=Math.max(ke,j.start*we),Ke=Math.min(Ke,(j.start+j.count)*we)),me!==null?(ke=Math.max(ke,0),Ke=Math.min(Ke,me.count)):be!=null&&(ke=Math.max(ke,0),Ke=Math.min(Ke,be.count));const it=Ke-ke;if(it<0||it===1/0)return;le.setup(I,B,ve,F,me);let Je,$e=ue;if(me!==null&&(Je=A.get(me),$e=Pe,$e.setIndex(Je)),I.isMesh)B.wireframe===!0?(xe.setLineWidth(B.wireframeLinewidth*Fe()),$e.setMode(P.LINES)):$e.setMode(P.TRIANGLES);else if(I.isLine){let Ce=B.linewidth;Ce===void 0&&(Ce=1),xe.setLineWidth(Ce*Fe()),I.isLineSegments?$e.setMode(P.LINES):I.isLineLoop?$e.setMode(P.LINE_LOOP):$e.setMode(P.LINE_STRIP)}else I.isPoints?$e.setMode(P.POINTS):I.isSprite&&$e.setMode(P.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Fn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$e.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))$e.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Ce=I._multiDrawStarts,tt=I._multiDrawCounts,ze=I._multiDrawCount,Mt=me?A.get(me).bytesPerElement:1,en=ge.get(B).currentProgram.getUniforms();for(let xt=0;xt<ze;xt++)en.setValue(P,"_gl_DrawID",xt),$e.render(Ce[xt]/Mt,tt[xt])}else if(I.isInstancedMesh)$e.renderInstances(ke,it,I.count);else if(F.isInstancedBufferGeometry){const Ce=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,tt=Math.min(F.instanceCount,Ce);$e.renderInstances(ke,it,tt)}else $e.render(ke,it)};function Qe(g,D,F){g.transparent===!0&&g.side===_t&&g.forceSinglePass===!1?(g.side=At,g.needsUpdate=!0,wn(g,D,F),g.side=Mn,g.needsUpdate=!0,wn(g,D,F),g.side=_t):wn(g,D,F)}this.compile=function(g,D,F=null){F===null&&(F=g),o=Re.get(F),o.init(D),T.push(o),F.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(o.pushLight(I),I.castShadow&&o.pushShadow(I))}),g!==F&&g.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(o.pushLight(I),I.castShadow&&o.pushShadow(I))}),o.setupLights();const B=new Set;return g.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const j=I.material;if(j)if(Array.isArray(j))for(let de=0;de<j.length;de++){const ve=j[de];Qe(ve,F,I),B.add(ve)}else Qe(j,F,I),B.add(j)}),o=T.pop(),B},this.compileAsync=function(g,D,F=null){const B=this.compile(g,D,F);return new Promise(I=>{function j(){if(B.forEach(function(de){ge.get(de).currentProgram.isReady()&&B.delete(de)}),B.size===0){I(g);return}setTimeout(j,10)}Ee.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let qe=null;function It(g){qe&&qe(g)}function Lt(){Ht.stop()}function Bi(){Ht.start()}const Ht=new Aa;Ht.setAnimationLoop(It),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(g){qe=g,te.setAnimationLoop(g),g===null?Ht.stop():Ht.start()},te.addEventListener("sessionstart",Lt),te.addEventListener("sessionend",Bi),this.render=function(g,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(D),D=te.getCamera()),g.isScene===!0&&g.onBeforeRender(S,g,D,U),o=Re.get(g,T.length),o.init(D),T.push(o),Y.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),ye.setFromProjectionMatrix(Y,Wi,D.reversedDepth),K=this.localClippingEnabled,k=ie.init(this.clippingPlanes,K),l=W.get(g,b.length),l.init(),b.push(l),te.enabled===!0&&te.isPresenting===!0){const j=S.xr.getDepthSensingMesh();j!==null&&Jn(j,D,-1/0,S.sortObjects)}Jn(g,D,0,S.sortObjects),l.finish(),S.sortObjects===!0&&l.sort(re,fe),Xe=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Xe&&Te.addToRenderList(l,g),this.info.render.frame++,k===!0&&ie.beginShadows();const F=o.state.shadowsArray;Me.render(F,g,D),k===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=l.opaque,I=l.transmissive;if(o.setupLights(),D.isArrayCamera){const j=D.cameras;if(I.length>0)for(let de=0,ve=j.length;de<ve;de++){const me=j[de];Gi(B,I,g,me)}Xe&&Te.render(g);for(let de=0,ve=j.length;de<ve;de++){const me=j[de];Hi(l,g,me,me.viewport)}}else I.length>0&&Gi(B,I,g,D),Xe&&Te.render(g),Hi(l,g,D);U!==null&&L===0&&(Ge.updateMultisampleRenderTarget(U),Ge.updateRenderTargetMipmap(U)),g.isScene===!0&&g.onAfterRender(S,g,D),le.resetDefaultState(),M=-1,m=null,T.pop(),T.length>0?(o=T[T.length-1],k===!0&&ie.setGlobalState(S.clippingPlanes,o.state.camera)):o=null,b.pop(),b.length>0?l=b[b.length-1]:l=null};function Jn(g,D,F,B){if(g.visible===!1)return;if(g.layers.test(D.layers)){if(g.isGroup)F=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(D);else if(g.isLight)o.pushLight(g),g.castShadow&&o.pushShadow(g);else if(g.isSprite){if(!g.frustumCulled||ye.intersectsSprite(g)){B&&Q.setFromMatrixPosition(g.matrixWorld).applyMatrix4(Y);const de=O.update(g),ve=g.material;ve.visible&&l.push(g,de,ve,F,Q.z,null)}}else if((g.isMesh||g.isLine||g.isPoints)&&(!g.frustumCulled||ye.intersectsObject(g))){const de=O.update(g),ve=g.material;if(B&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),Q.copy(g.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Q.copy(de.boundingSphere.center)),Q.applyMatrix4(g.matrixWorld).applyMatrix4(Y)),Array.isArray(ve)){const me=de.groups;for(let we=0,Le=me.length;we<Le;we++){const be=me[we],ke=ve[be.materialIndex];ke&&ke.visible&&l.push(g,de,ke,F,Q.z,be)}}else ve.visible&&l.push(g,de,ve,F,Q.z,null)}}const j=g.children;for(let de=0,ve=j.length;de<ve;de++)Jn(j[de],D,F,B)}function Hi(g,D,F,B){const I=g.opaque,j=g.transmissive,de=g.transparent;o.setupLightsView(F),k===!0&&ie.setGlobalState(S.clippingPlanes,F),B&&xe.viewport(C.copy(B)),I.length>0&&Cn(I,D,F),j.length>0&&Cn(j,D,F),de.length>0&&Cn(de,D,F),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Gi(g,D,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;o.state.transmissionRenderTarget[B.id]===void 0&&(o.state.transmissionRenderTarget[B.id]=new fn(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?Yn:jt,minFilter:_n,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const j=o.state.transmissionRenderTarget[B.id],de=B.viewport||C;j.setSize(de.z*S.transmissionResolutionScale,de.w*S.transmissionResolutionScale);const ve=S.getRenderTarget(),me=S.getActiveCubeFace(),we=S.getActiveMipmapLevel();S.setRenderTarget(j),S.getClearColor(G),Z=S.getClearAlpha(),Z<1&&S.setClearColor(16777215,.5),S.clear(),Xe&&Te.render(F);const Le=S.toneMapping;S.toneMapping=Bt;const be=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),o.setupLightsView(B),k===!0&&ie.setGlobalState(S.clippingPlanes,B),Cn(g,F,B),Ge.updateMultisampleRenderTarget(j),Ge.updateRenderTargetMipmap(j),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ke=0,it=D.length;Ke<it;Ke++){const Je=D[Ke],$e=Je.object,Ce=Je.geometry,tt=Je.material,ze=Je.group;if(tt.side===_t&&$e.layers.test(B.layers)){const Mt=tt.side;tt.side=At,tt.needsUpdate=!0,Vi($e,F,B,Ce,tt,ze),tt.side=Mt,tt.needsUpdate=!0,ke=!0}}ke===!0&&(Ge.updateMultisampleRenderTarget(j),Ge.updateRenderTargetMipmap(j))}S.setRenderTarget(ve,me,we),S.setClearColor(G,Z),be!==void 0&&(B.viewport=be),S.toneMapping=Le}function Cn(g,D,F){const B=D.isScene===!0?D.overrideMaterial:null;for(let I=0,j=g.length;I<j;I++){const de=g[I],ve=de.object,me=de.geometry,we=de.group;let Le=de.material;Le.allowOverride===!0&&B!==null&&(Le=B),ve.layers.test(F.layers)&&Vi(ve,D,F,me,Le,we)}}function Vi(g,D,F,B,I,j){g.onBeforeRender(S,D,F,B,I,j),g.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),I.onBeforeRender(S,D,F,B,g,j),I.transparent===!0&&I.side===_t&&I.forceSinglePass===!1?(I.side=At,I.needsUpdate=!0,S.renderBufferDirect(F,D,B,I,g,j),I.side=Mn,I.needsUpdate=!0,S.renderBufferDirect(F,D,B,I,g,j),I.side=_t):S.renderBufferDirect(F,D,B,I,g,j),g.onAfterRender(S,D,F,B,I,j)}function wn(g,D,F){D.isScene!==!0&&(D=se);const B=ge.get(g),I=o.state.lights,j=o.state.shadowsArray,de=I.state.version,ve=X.getParameters(g,I.state,j,D,F),me=X.getProgramCacheKey(ve);let we=B.programs;B.environment=g.isMeshStandardMaterial?D.environment:null,B.fog=D.fog,B.envMap=(g.isMeshStandardMaterial?rt:dt).get(g.envMap||B.environment),B.envMapRotation=B.environment!==null&&g.envMap===null?D.environmentRotation:g.envMapRotation,we===void 0&&(g.addEventListener("dispose",q),we=new Map,B.programs=we);let Le=we.get(me);if(Le!==void 0){if(B.currentProgram===Le&&B.lightsStateVersion===de)return zi(g,ve),Le}else ve.uniforms=X.getUniforms(g),g.onBeforeCompile(ve,S),Le=X.acquireProgram(ve,me),we.set(me,Le),B.uniforms=ve.uniforms;const be=B.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(be.clippingPlanes=ie.uniform),zi(g,ve),B.needsLights=Na(g),B.lightsStateVersion=de,B.needsLights&&(be.ambientLightColor.value=I.state.ambient,be.lightProbe.value=I.state.probe,be.directionalLights.value=I.state.directional,be.directionalLightShadows.value=I.state.directionalShadow,be.spotLights.value=I.state.spot,be.spotLightShadows.value=I.state.spotShadow,be.rectAreaLights.value=I.state.rectArea,be.ltc_1.value=I.state.rectAreaLTC1,be.ltc_2.value=I.state.rectAreaLTC2,be.pointLights.value=I.state.point,be.pointLightShadows.value=I.state.pointShadow,be.hemisphereLights.value=I.state.hemi,be.directionalShadowMap.value=I.state.directionalShadowMap,be.directionalShadowMatrix.value=I.state.directionalShadowMatrix,be.spotShadowMap.value=I.state.spotShadowMap,be.spotLightMatrix.value=I.state.spotLightMatrix,be.spotLightMap.value=I.state.spotLightMap,be.pointShadowMap.value=I.state.pointShadowMap,be.pointShadowMatrix.value=I.state.pointShadowMatrix),B.currentProgram=Le,B.uniformsList=null,Le}function ki(g){if(g.uniformsList===null){const D=g.currentProgram.getUniforms();g.uniformsList=Hn.seqWithValue(D.seq,g.uniforms)}return g.uniformsList}function zi(g,D){const F=ge.get(g);F.outputColorSpace=D.outputColorSpace,F.batching=D.batching,F.batchingColor=D.batchingColor,F.instancing=D.instancing,F.instancingColor=D.instancingColor,F.instancingMorph=D.instancingMorph,F.skinning=D.skinning,F.morphTargets=D.morphTargets,F.morphNormals=D.morphNormals,F.morphColors=D.morphColors,F.morphTargetsCount=D.morphTargetsCount,F.numClippingPlanes=D.numClippingPlanes,F.numIntersection=D.numClipIntersection,F.vertexAlphas=D.vertexAlphas,F.vertexTangents=D.vertexTangents,F.toneMapping=D.toneMapping}function Da(g,D,F,B,I){D.isScene!==!0&&(D=se),Ge.resetTextureUnits();const j=D.fog,de=B.isMeshStandardMaterial?D.environment:null,ve=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Kn,me=(B.isMeshStandardMaterial?rt:dt).get(B.envMap||de),we=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Le=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),be=!!F.morphAttributes.position,ke=!!F.morphAttributes.normal,Ke=!!F.morphAttributes.color;let it=Bt;B.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(it=S.toneMapping);const Je=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$e=Je!==void 0?Je.length:0,Ce=ge.get(B),tt=o.state.lights;if(k===!0&&(K===!0||g!==m)){const ht=g===m&&B.id===M;ie.setState(B,g,ht)}let ze=!1;B.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==tt.state.version||Ce.outputColorSpace!==ve||I.isBatchedMesh&&Ce.batching===!1||!I.isBatchedMesh&&Ce.batching===!0||I.isBatchedMesh&&Ce.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Ce.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Ce.instancing===!1||!I.isInstancedMesh&&Ce.instancing===!0||I.isSkinnedMesh&&Ce.skinning===!1||!I.isSkinnedMesh&&Ce.skinning===!0||I.isInstancedMesh&&Ce.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Ce.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Ce.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Ce.instancingMorph===!1&&I.morphTexture!==null||Ce.envMap!==me||B.fog===!0&&Ce.fog!==j||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ie.numPlanes||Ce.numIntersection!==ie.numIntersection)||Ce.vertexAlphas!==we||Ce.vertexTangents!==Le||Ce.morphTargets!==be||Ce.morphNormals!==ke||Ce.morphColors!==Ke||Ce.toneMapping!==it||Ce.morphTargetsCount!==$e)&&(ze=!0):(ze=!0,Ce.__version=B.version);let Mt=Ce.currentProgram;ze===!0&&(Mt=wn(B,D,I));let en=!1,xt=!1,pn=!1;const nt=Mt.getUniforms(),Rt=Ce.uniforms;if(xe.useProgram(Mt.program)&&(en=!0,xt=!0,pn=!0),B.id!==M&&(M=B.id,xt=!0),en||m!==g){xe.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),nt.setValue(P,"projectionMatrix",g.projectionMatrix),nt.setValue(P,"viewMatrix",g.matrixWorldInverse);const vt=nt.map.cameraPosition;vt!==void 0&&vt.setValue(P,oe.setFromMatrixPosition(g.matrixWorld)),Ve.logarithmicDepthBuffer&&nt.setValue(P,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&nt.setValue(P,"isOrthographic",g.isOrthographicCamera===!0),m!==g&&(m=g,xt=!0,pn=!0)}if(I.isSkinnedMesh){nt.setOptional(P,I,"bindMatrix"),nt.setOptional(P,I,"bindMatrixInverse");const ht=I.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),nt.setValue(P,"boneTexture",ht.boneTexture,Ge))}I.isBatchedMesh&&(nt.setOptional(P,I,"batchingTexture"),nt.setValue(P,"batchingTexture",I._matricesTexture,Ge),nt.setOptional(P,I,"batchingIdTexture"),nt.setValue(P,"batchingIdTexture",I._indirectTexture,Ge),nt.setOptional(P,I,"batchingColorTexture"),I._colorsTexture!==null&&nt.setValue(P,"batchingColorTexture",I._colorsTexture,Ge));const bt=F.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&ee.update(I,F,Mt),(xt||Ce.receiveShadow!==I.receiveShadow)&&(Ce.receiveShadow=I.receiveShadow,nt.setValue(P,"receiveShadow",I.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Rt.envMap.value=me,Rt.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&D.environment!==null&&(Rt.envMapIntensity.value=D.environmentIntensity),xt&&(nt.setValue(P,"toneMappingExposure",S.toneMappingExposure),Ce.needsLights&&Ia(Rt,pn),j&&B.fog===!0&&$.refreshFogUniforms(Rt,j),$.refreshMaterialUniforms(Rt,B,N,ne,o.state.transmissionRenderTarget[g.id]),Hn.upload(P,ki(Ce),Rt,Ge)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Hn.upload(P,ki(Ce),Rt,Ge),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&nt.setValue(P,"center",I.center),nt.setValue(P,"modelViewMatrix",I.modelViewMatrix),nt.setValue(P,"normalMatrix",I.normalMatrix),nt.setValue(P,"modelMatrix",I.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const ht=B.uniformsGroups;for(let vt=0,jn=ht.length;vt<jn;vt++){const Gt=ht[vt];Ne.update(Gt,Mt),Ne.bind(Gt,Mt)}}return Mt}function Ia(g,D){g.ambientLightColor.needsUpdate=D,g.lightProbe.needsUpdate=D,g.directionalLights.needsUpdate=D,g.directionalLightShadows.needsUpdate=D,g.pointLights.needsUpdate=D,g.pointLightShadows.needsUpdate=D,g.spotLights.needsUpdate=D,g.spotLightShadows.needsUpdate=D,g.rectAreaLights.needsUpdate=D,g.hemisphereLights.needsUpdate=D}function Na(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(g,D,F){const B=ge.get(g);B.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ge.get(g.texture).__webglTexture=D,ge.get(g.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:F,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,D){const F=ge.get(g);F.__webglFramebuffer=D,F.__useDefaultFramebuffer=D===void 0};const Oa=P.createFramebuffer();this.setRenderTarget=function(g,D=0,F=0){U=g,R=D,L=F;let B=!0,I=null,j=!1,de=!1;if(g){const me=ge.get(g);if(me.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(P.FRAMEBUFFER,null),B=!1;else if(me.__webglFramebuffer===void 0)Ge.setupRenderTarget(g);else if(me.__hasExternalTextures)Ge.rebindTextures(g,ge.get(g.texture).__webglTexture,ge.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){const be=g.depthTexture;if(me.__boundDepthTexture!==be){if(be!==null&&ge.has(be)&&(g.width!==be.image.width||g.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(g)}}const we=g.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(de=!0);const Le=ge.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Le[D])?I=Le[D][F]:I=Le[D],j=!0):g.samples>0&&Ge.useMultisampledRTT(g)===!1?I=ge.get(g).__webglMultisampledFramebuffer:Array.isArray(Le)?I=Le[F]:I=Le,C.copy(g.viewport),V.copy(g.scissor),z=g.scissorTest}else C.copy(he).multiplyScalar(N).floor(),V.copy(Ue).multiplyScalar(N).floor(),z=De;if(F!==0&&(I=Oa),xe.bindFramebuffer(P.FRAMEBUFFER,I)&&B&&xe.drawBuffers(g,I),xe.viewport(C),xe.scissor(V),xe.setScissorTest(z),j){const me=ge.get(g.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,me.__webglTexture,F)}else if(de){const me=D;for(let we=0;we<g.textures.length;we++){const Le=ge.get(g.textures[we]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+we,Le.__webglTexture,F,me)}}else if(g!==null&&F!==0){const me=ge.get(g.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,me.__webglTexture,F)}M=-1},this.readRenderTargetPixels=function(g,D,F,B,I,j,de,ve=0){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=ge.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me){xe.bindFramebuffer(P.FRAMEBUFFER,me);try{const we=g.textures[ve],Le=we.format,be=we.type;if(!Ve.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=g.width-B&&F>=0&&F<=g.height-I&&(g.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ve),P.readPixels(D,F,B,I,Ae.convert(Le),Ae.convert(be),j))}finally{const we=U!==null?ge.get(U).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(g,D,F,B,I,j,de,ve=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=ge.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me)if(D>=0&&D<=g.width-B&&F>=0&&F<=g.height-I){xe.bindFramebuffer(P.FRAMEBUFFER,me);const we=g.textures[ve],Le=we.format,be=we.type;if(!Ve.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ke),P.bufferData(P.PIXEL_PACK_BUFFER,j.byteLength,P.STREAM_READ),g.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ve),P.readPixels(D,F,B,I,Ae.convert(Le),Ae.convert(be),0);const Ke=U!==null?ge.get(U).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,Ke);const it=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Va(P,it,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,j),P.deleteBuffer(ke),P.deleteSync(it),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,D=null,F=0){const B=Math.pow(2,-F),I=Math.floor(g.image.width*B),j=Math.floor(g.image.height*B),de=D!==null?D.x:0,ve=D!==null?D.y:0;Ge.setTexture2D(g,0),P.copyTexSubImage2D(P.TEXTURE_2D,F,0,0,de,ve,I,j),xe.unbindTexture()};const Fa=P.createFramebuffer(),Ba=P.createFramebuffer();this.copyTextureToTexture=function(g,D,F=null,B=null,I=0,j=null){j===null&&(I!==0?(Fn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=I,I=0):j=0);let de,ve,me,we,Le,be,ke,Ke,it;const Je=g.isCompressedTexture?g.mipmaps[j]:g.image;if(F!==null)de=F.max.x-F.min.x,ve=F.max.y-F.min.y,me=F.isBox3?F.max.z-F.min.z:1,we=F.min.x,Le=F.min.y,be=F.isBox3?F.min.z:0;else{const bt=Math.pow(2,-I);de=Math.floor(Je.width*bt),ve=Math.floor(Je.height*bt),g.isDataArrayTexture?me=Je.depth:g.isData3DTexture?me=Math.floor(Je.depth*bt):me=1,we=0,Le=0,be=0}B!==null?(ke=B.x,Ke=B.y,it=B.z):(ke=0,Ke=0,it=0);const $e=Ae.convert(D.format),Ce=Ae.convert(D.type);let tt;D.isData3DTexture?(Ge.setTexture3D(D,0),tt=P.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ge.setTexture2DArray(D,0),tt=P.TEXTURE_2D_ARRAY):(Ge.setTexture2D(D,0),tt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);const ze=P.getParameter(P.UNPACK_ROW_LENGTH),Mt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),en=P.getParameter(P.UNPACK_SKIP_PIXELS),xt=P.getParameter(P.UNPACK_SKIP_ROWS),pn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Je.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Je.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,we),P.pixelStorei(P.UNPACK_SKIP_ROWS,Le),P.pixelStorei(P.UNPACK_SKIP_IMAGES,be);const nt=g.isDataArrayTexture||g.isData3DTexture,Rt=D.isDataArrayTexture||D.isData3DTexture;if(g.isDepthTexture){const bt=ge.get(g),ht=ge.get(D),vt=ge.get(bt.__renderTarget),jn=ge.get(ht.__renderTarget);xe.bindFramebuffer(P.READ_FRAMEBUFFER,vt.__webglFramebuffer),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Gt=0;Gt<me;Gt++)nt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.get(g).__webglTexture,I,be+Gt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.get(D).__webglTexture,j,it+Gt)),P.blitFramebuffer(we,Le,de,ve,ke,Ke,de,ve,P.DEPTH_BUFFER_BIT,P.NEAREST);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(I!==0||g.isRenderTargetTexture||ge.has(g)){const bt=ge.get(g),ht=ge.get(D);xe.bindFramebuffer(P.READ_FRAMEBUFFER,Fa),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ba);for(let vt=0;vt<me;vt++)nt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.__webglTexture,I,be+vt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,bt.__webglTexture,I),Rt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ht.__webglTexture,j,it+vt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ht.__webglTexture,j),I!==0?P.blitFramebuffer(we,Le,de,ve,ke,Ke,de,ve,P.COLOR_BUFFER_BIT,P.NEAREST):Rt?P.copyTexSubImage3D(tt,j,ke,Ke,it+vt,we,Le,de,ve):P.copyTexSubImage2D(tt,j,ke,Ke,we,Le,de,ve);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Rt?g.isDataTexture||g.isData3DTexture?P.texSubImage3D(tt,j,ke,Ke,it,de,ve,me,$e,Ce,Je.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(tt,j,ke,Ke,it,de,ve,me,$e,Je.data):P.texSubImage3D(tt,j,ke,Ke,it,de,ve,me,$e,Ce,Je):g.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,j,ke,Ke,de,ve,$e,Ce,Je.data):g.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,j,ke,Ke,Je.width,Je.height,$e,Je.data):P.texSubImage2D(P.TEXTURE_2D,j,ke,Ke,de,ve,$e,Ce,Je);P.pixelStorei(P.UNPACK_ROW_LENGTH,ze),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,en),P.pixelStorei(P.UNPACK_SKIP_ROWS,xt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,pn),j===0&&D.generateMipmaps&&P.generateMipmap(tt),xe.unbindTexture()},this.copyTextureToTexture3D=function(g,D,F=null,B=null,I=0){return Fn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(g,D,F,B,I)},this.initRenderTarget=function(g){ge.get(g).__webglFramebuffer===void 0&&Ge.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?Ge.setTextureCube(g,0):g.isData3DTexture?Ge.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?Ge.setTexture2DArray(g,0):Ge.setTexture2D(g,0),xe.unbindTexture()},this.resetState=function(){R=0,L=0,U=null,xe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(n),t.unpackColorSpace=ot._getUnpackColorSpace()}}const hi=["leftSeat","aisleSeat","rightSeat"],fu=new pe("#10182f"),du=new pe("#478bb8"),uu=new pe("#536273"),pu=new pe("#c5d8cc"),hu=new pe("#1b2841"),mu=new pe("#e9a474"),_u=new pe("#8f9fa9"),gu=new pe("#cad7d6"),vu=new pe("#ffc583"),Su=new pe("#fff0ce");function Eu(){const e=new Dt({depthWrite:!1,side:At,toneMapped:!1,uniforms:{horizon:{value:new pe},zenith:{value:new pe},sunVector:{value:new Oe},day:{value:1},clouds:{value:0},clock:{value:0},fogAmount:{value:0}},vertexShader:`
      varying vec3 direction;
      void main() {
        direction = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec3 direction;
      uniform vec3 horizon, zenith, sunVector;
      uniform float day, clouds, clock, fogAmount;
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
        gl_FragColor = vec4(color, 1.);
        #include <colorspace_fragment>
      }`}),n=new et(new fs(1380,36,22),e);return n.renderOrder=-1,n}function Mu(){const n=new Float32Array(5440);let t=9763;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let s=0;s<680;s++){const _=i(),h=i(),v=i();n.set([_,h,v,0,_,h,v,1],s*8)}const r=new Pt;r.setAttribute("position",new cn(new Float32Array(680*6),3)),r.setAttribute("drop",new cn(n,4));const a=new Dt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{clock:{value:0},rain:{value:0},day:{value:1},speed:{value:0}},vertexShader:`
      attribute vec4 drop;
      uniform float clock, rain, speed;
      varying float alpha;
      void main() {
        vec3 p;
        p.x = (fract(drop.x + clock*.027)-.5)*17.;
        p.y = (fract(drop.y - clock*(.77 + drop.x*.48))-.5)*13.;
        p.z = -fract(drop.z - clock*(.07 + speed*.012))*28. - 2.34;
        float tail = drop.w * (.16 + .19*drop.y);
        p += vec3(-tail*.3, tail, -tail*min(speed*.055, 1.8));
        alpha = rain * step(drop.x, rain*.8+.16) * (1.-smoothstep(14.,30.,-p.z)) * (.26 + drop.y*.43);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
      }`,fragmentShader:`
      varying float alpha;
      uniform float day;
      void main() { gl_FragColor = vec4(vec3(.53,.65,.78)*(.52+.48*day), alpha); }
    `}),c=new Di(r,a);return c.frustumCulled=!1,c}function xu(){const e=new Dt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{clock:{value:0},rain:{value:0},blade:{value:0},wiping:{value:0},day:{value:1}},vertexShader:`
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
      }`}),n=new et(new Zn(3.29,1.27),e);return n.position.set(0,.18,-1.967),n.renderOrder=5,n}const Gn=-1.35;class Tu{sky=Eu();fog=new as("#adbfbd",.00105);fill=new os("#bed7f6","#586047",1.9);sun=new ss("#fff0ce",2.1);rain=Mu();glass=xu();cabLight=new cs("#98c1c7",0,3.3,1.8);headlight=new ls("#fff4d7",0,110,.37,.64,1.6);scratchColor=new pe;fogScale=1;constructor(n,t,i){n.fog=this.fog,n.add(this.sky,this.fill,this.sun,this.headlight,this.headlight.target),t.add(this.rain),this.cabLight.position.set(.22,.24,-.86),i.add(this.glass,this.cabLight)}setRenderRange(n,t){this.sky.scale.setScalar(Math.min(1,(n-60)/1380)),this.fogScale=Math.max(1,1550/n);const i=this.rain.geometry.getAttribute("position").count/2;this.rain.geometry.setDrawRange(0,Math.round(i*t)*2)}update(n,t,i,r){const{daylight:a,twilight:c,clouds:s,rain:_,fog:h,seconds:v,wipers:E}=n,f=this.sun.position.set(n.sunX,n.sunY,n.sunZ);this.sky.material.uniforms.sunVector.value.copy(f),f.multiplyScalar(110);const u=this.sky.material.uniforms;u.zenith.value.copy(fu).lerp(du,a).lerp(uu,a*s*.73),u.horizon.value.copy(hu).lerp(pu,a).lerp(mu,c*(1-s*.68)).lerp(_u,a*s*.65).lerp(gu,h*(.26+.48*a)),u.clouds.value=s,u.day.value=a,u.clock.value=v,u.fogAmount.value=h,this.fog.color.copy(u.horizon.value),this.fog.density=i?.0017:.00118*this.fogScale+h*.0062,this.fill.intensity=i?.4+a*.15:.16+a*(1.78-s*.53),this.sun.intensity=i?.04:a*Math.max(0,n.sunY)*(2.48-s*2.25),this.sun.color.copy(this.scratchColor.copy(Su).lerp(vu,c)),this.headlight.intensity=i?365:100+390*(1-a)+170*h,this.cabLight.intensity=r?.45+(i?1.1:(1-a)*1.2):0;const x=i?0:_,p=this.rain.material.uniforms;this.rain.visible=x>.025,p.clock.value=v,p.rain.value=x,p.day.value=a,p.speed.value=t;const l=r&&(E==="on"||E==="auto"&&x>.12),o=l?Gn+(1.08-Gn)*(.5-.5*Math.cos(v*4.1)):Gn;this.glass.visible=r&&x>.025;const b=this.glass.material.uniforms;return b.clock.value=v,b.rain.value=x,b.blade.value=o,b.wiping.value=Number(l),b.day.value=a,o}}function vn(e,n,t){return e.userData.wetSurface={minimumRoughness:n,dryRoughness:e.roughness,color:e.color.clone(),darkening:t},e}function Zr(e,n){const t=e.userData.wetSurface;t&&(e.roughness=wt.lerp(t.dryRoughness,t.minimumRoughness,n),e.color.copy(t.color).multiplyScalar(1-t.darkening*n))}function Au(e,n,t,i){const r=n[0]-e[0],a=n[2]-e[2];for(let c=0;c<t.length;c+=2){const s=(c+2)%t.length,_=t[s]-t[c],h=t[s+1]-t[c+1],v=r*h-a*_;if(Math.abs(v)<1e-7)continue;const E=t[c]-e[0],f=t[c+1]-e[2],u=(E*h-f*_)/v,x=(E*a-f*r)/v;u>0&&u<1&&x>=0&&x<=1&&i.push(u)}}function Ru(e,n,t,i,r=0){const a=[0,1],c=n[0]-e[0],s=n[2]-e[2],_=Math.hypot(c,s)||1,h=-s/_*r,v=c/_*r,E=r?[-1,0,1]:[0],f=(p,l,o,b)=>E.some(T=>{const S=p+T*h,w=l+T*v;return Xn(S,w,o)&&!b.some(R=>Xn(S,w,R))}),u=[];for(const p of t){const{2:l,8:o,9:b}=p;if(l==="platform"||l==="roof")continue;const[T,S]=i(p),w=S+(r?.85:0);if(w<Math.min(e[1],n[1])||T>Math.max(e[1],n[1])+2.85)continue;const R=[];for(const U of E){const M=[e[0]+U*h,e[1],e[2]+U*v],m=[n[0]+U*h,n[1],n[2]+U*v];for(const C of[o,...b])Au(M,m,C,R)}if(!R.length&&!f(e[0],e[2],o,b))continue;const L=n[1]-e[1];if(Math.abs(L)>1e-6)for(const U of[w,T-2.85]){const M=(U-e[1])/L;M>0&&M<1&&R.push(M)}a.push(...R),u.push({outer:o,holes:b,bottom:T,top:w})}if(!u.length)return[[0,1]];a.sort((p,l)=>p-l);const x=[];for(let p=1;p<a.length;p++){const l=a[p-1],o=a[p];if(o-l<1e-6)continue;const b=(l+o)/2,T=e[0]+(n[0]-e[0])*b,S=e[1]+(n[1]-e[1])*b,w=e[2]+(n[2]-e[2])*b;u.some(({outer:R,holes:L,bottom:U,top:M})=>S<=M&&S+2.85>=U&&f(T,w,R,L))||x.push([l,o])}return x}class mi{points=[];colors=[];clip;triangle(n,t,i,r){if(!this.clip){this.write(n,t,i,r);return}for(const[a,...c]of this.clip([n,t,i]))for(let s=0;s+1<c.length;s++)this.write(a,c[s],c[s+1],r)}write(n,t,i,r){this.points.push(...n,...t,...i);for(let a=0;a<3;a++)this.colors.push(r.r,r.g,r.b)}quad(n,t,i,r,a){this.triangle(n,t,i,a),this.triangle(n,i,r,a)}plane(n,t,i,r){const a=h=>{const v=[];for(let E=0;E<h.length;E+=2)v.push(new gt(h[E],h[E+1]));return v},c=a(n),s=t.map(a),_=[...c,...s.flat()].map(({x:h,y:v})=>[h,i(h,v),v]);for(const[h,v,E]of ds.triangulateShape(c,s))this.triangle(_[h],_[E],_[v],r)}add(n,t=.88){if(!this.points.length)return;const i=new Pt;i.setAttribute("position",new Ct(this.points,3)),i.setAttribute("color",new Ct(this.colors,3)),i.computeVertexNormals();const r=new Ft({vertexColors:!0,roughness:t,side:_t});return n.add(new et(i,r)),r}}const bu={sentral:"#b1ab9c",mall:"#7b8d93",tbs:"#c8c1ae",station:"#9b9f91",metro:"#a2aeb1",bus:"#b8b6a8",parking:"#9d9686",depot:"#a0aaa2",t1:"#bac2bc",tower:"#b6b5ac",towerGlass:"#34605b",pier:"#b1bcb7",hotel:"#c7b89d",platform:"#8f9b98",gateway:"#b5beb9",t2:"#b4c0c3",roof:"#a7aeac",housing:"#a49279",urban:"#8d999e"},$r={sentral:"#a35f48",tbs:"#2d807b",station:"#28756d",metro:"#497d95",bus:"#2a7773",depot:"#527064",t1:"#63848a",gateway:"#476d7e",t2:"#3e778a",pier:"#547986",hotel:"#836f59",platform:"#2c716e"},Fi=new pe("#484b50"),Cu=new pe("#575753"),Xt=new pe("#91938c"),wu=new pe("#d8d4ba"),La=new pe("#396c68"),Qt=["#3d5865","#476470","#546d74","#334e5c"].map(e=>new pe(e)),Pu=new pe("#c8c4b2"),Lu=new pe("#d5ad47"),yu=new pe("#a2a49b"),Uu=new pe("#5b594e"),Du=new pe("#536466"),_i=new pe("#889398"),Iu=new Set(["platform","roof"]);function Jt(e,n,t,i,r,a,c){const s=t[0]-n[0],_=t[2]-n[2],h=Math.hypot(s,_);if(h<.005)return;const v=-_/h,E=s/h;ya(e,n,t,[v,E],[v,E],i,r,a,c)}function ya(e,n,t,i,r,a,c,s,_){const h=s-a/2,v=s+a/2,E=Ln(n,i,h),f=Ln(n,i,v),u=Ln(t,r,h),x=Ln(t,r,v);e.quad(E,u,x,f,_),!(c<=0)&&(e.quad(E,Zt(E,-c),Zt(u,-c),u,_),e.quad(f,x,Zt(x,-c),Zt(f,-c),_))}function Zt(e,n){return[e[0],e[1]+n,e[2]]}function gi(e,n,t){return[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t,e[2]+(n[2]-e[2])*t]}function In(e,n,t,i,r,a,c=!1){const s=[];for(let S=0;S<n.length;S+=2){const w=(S+2)%n.length,R=n[w]-n[S],L=n[w+1]-n[S+1];s.push({dx:R,dz:L,span:Math.hypot(R,L)})}const _=s.reduce((S,w)=>S.span>=w.span?S:w),h=_.dx/_.span,v=_.dz/_.span,E=-v,f=h,u=(S,w)=>[S*h+w*v,S*E+w*f],x=[];for(let S=0;S<n.length;S+=2)x.push(u(n[S],n[S+1]));const p=Math.min(...x.map(S=>S[0])),l=Math.max(...x.map(S=>S[0])),o=Math.min(...x.map(S=>S[1])),b=Math.max(...x.map(S=>S[1])),T=(S,w)=>[S*h+w*E,S*v+w*f];for(let S=p+.35;S+i<l;S+=i)for(let w=o+.35;w+i<b;w+=i){const R=i*.49,L=S+R,U=w+R;if(![[-R,-R],[-R,R],[R,-R],[R,R],[0,0]].every(([m,C])=>{const[V,z]=T(L+m,U+C);return Xn(V,z,n)}))continue;const M=(m,C)=>{const[V,z]=T(L+m*R*.98,U+C*R*.98),G=c?r*(.24+.76*(1-m*m)):r*(.12+.8*m*m*C*C+.18*(1-Math.abs(m*C)));return[V,t+G,z]};for(let m=-1;m<1;m+=.5)for(let C=-1;C<1;C+=.5)e.quad(M(m,C),M(m+.5,C),M(m+.5,C+.5),M(m,C+.5),m===-.5&&C===0?Qt[2]:a)}}function Ua(e,n){const[t,,,,i,r,a,c]=e,s=n(t,a,c),_=(r?Math.max(s.ground+r,s.covered?s.rail+8:-1/0):s.ground)-.28;return[_,Math.max(_+.45,s.ground+i)]}function Nu(e,n,t,i,r){const[a,c,s,_,,h,v,E,f,u]=n,[x,p]=Ua(n,t),l=new pe(bu[s]).multiplyScalar(.85+c%21/100),o=l.clone().lerp(new pe("#728083"),.36),b=$r[s]?new pe($r[s]):null,T=r(a),S=!["roof","platform","depot","parking","tower","towerGlass"].includes(s),w=(L,U)=>h?x:Math.min(x,t(a,L,U).ground-.35);let R;for(const L of[f,...u])for(let U=0;U<L.length;U+=2){const M=(U+2)%L.length,m=L[U],C=L[U+1],V=L[M],z=L[M+1],G=V-m,Z=z-C,H=Math.hypot(G,Z);if(H<.3)continue;const ne=(m+V)/2,N=(C+z)/2,re=l.clone().multiplyScalar(.9+(U+c)%9/48),fe=Iu.has(s),he=p-.38;if(e.quad([m,fe?he:w(m,C),C],[V,fe?he:w(V,z),z],[V,p,z],[m,p,C],re),s==="platform"&&L===f&&H>5)for(let K=2.5;K<H-1.3;K+=8.4){const Y=K/H,oe=(m+G*Y)*.97+v*.03,Q=(C+Z*Y)*.97+E*.03,se=t(a,oe,Q);se.gap<8||se.ground>he||(Jt(e,[oe-.13,p,Q],[oe+.13,p,Q],.26,p-se.ground,0,_i),Jt(e,[oe,p,Q-.13],[oe,p,Q+.13],.26,p-se.ground,0,_i))}if(s==="roof"||s==="tower"||s==="towerGlass"||H<2.65)continue;const Ue=["t1","t2","gateway","tbs","sentral"].includes(s)?4.6:3.5,De=Math.min(b?36:16,Math.max(1,Math.floor(H/(b?4:5.8)))),ye=Math.min(13,Math.max(0,Math.floor((p-x-.7)/Ue))),k=(K,Y,oe,Q,se)=>{const Xe=-Z/H*.026,Fe=G/H*.026,P=(Be,Ee,Ve)=>[m+G*Be+Xe*Ve,Ee,C+Z*Be+Fe*Ve];for(const Be of[-1,1])e.quad(P(K,oe,Be),P(Y,oe,Be),P(Y,oe+Q,Be),P(K,oe+Q,Be),se)};if(S||s==="parking")for(let K=0;K<ye;K++){const Y=x+1.03+K*Ue;for(let oe=0;oe<De;oe++){const Q=s==="parking"?.07:b?.1:.18;k((oe+Q)/De,(oe+1-Q)/De,Y,b?2.35:s==="parking"?1.35:1.45,Qt[(c+K+oe)%Qt.length])}}if(s==="depot"&&H>12&&H<75){const K=Math.max(1,Math.floor(H/8.2));for(let Y=0;Y<K;Y++){const oe=(Y+.12)/K,Q=(Y+.88)/K;k(oe,Q,x+.32,Math.min(4.8,p-x-1),Du);for(let se=1;se<=4;se++)k(oe+.012,Q-.012,x+.32+se*.91,.045,_i)}}if(s==="bus"||s==="tbs"||s==="pier")for(let K=0;K<De;K++)k((K+.36)/De,(K+.64)/De,x+.24,Math.min(2.7,p-x-.7),Qt[0]);if(b&&k(.025,.975,p-(fe?.34:1.05),fe?.32:.52,b),_&&L===f&&H>8){const Y=Math.hypot(ne-T.x,N-T.z)-Math.min(48,H)*.85;if(!R||Y<R.score){const oe=(T.x-ne)*-Z+(T.z-N)*G<0?-1:1,Q=-Z/H*oe,se=G/H*oe;R={x:ne+Q*.1,z:N+se*.1,face:Math.atan2(Q,se),width:Math.min(H*.9,Math.max(10,_.length*(b?.58:.42))),score:Y}}}}if(e.plane(f,u,()=>p,o),s==="t1"&&In(e,f,p,38.4,5.2,new pe("#c4c9bf")),s==="sentral"&&In(e,f,p,31,2.8,new pe("#9b9690"),!0),s==="tbs"&&In(e,f,p,34,3.5,new pe("#d1d5cc"),!0),(s==="t2"||s==="metro")&&In(e,f,p,s==="t2"?39:13,s==="t2"?2.7:1.25,new pe("#b7c2c2"),!0),R){const L=s==="platform"?Math.min(11,R.width):R.width,U=s==="platform"?p-.2:Math.max(x+1.7,p-(b?3.3:2));i(_,R.x,U,R.z,R.face,L)}}function Ou(e,n,t,i){const[r,a,c,s,_]=t;if(a==="field"||a==="forest")return;const h=i(r,c,s),v=a==="lake"?La:a==="apron"?Xt:Fi;(a==="lake"?n:e).plane(_,[],(f,u)=>{const x=i(r,f,u);return a==="lake"?h.ground+.12:x.ground+.075},v)}function Qr(e,n,t){const i=t.get(e);if(i!==void 0)return i;const r=e[5];let a=-1/0;for(let c=0;c+5<r.length;c+=3){const s=Math.max(1,Math.ceil(Math.hypot(r[c+3]-r[c],r[c+4]-r[c+1])/6));for(let _=0;_<=s;_++){const h=_/s,v=n(r[c+2]*(1-h)+r[c+5]*h,r[c]*(1-h)+r[c+3]*h,r[c+1]*(1-h)+r[c+4]*h);v.gap<8+e[3]/2&&(a=Math.max(a,v.rail+7.9))}}return t.set(e,a),a}function Fu(e,n,t,i,r,a,c){const[,s,_,h,v,E]=t,f=s==="road"||s==="street",u=f?qn(E,!1):"",x=f?qn(E,!0):"",p=r.roadBridges.get(u),l=r.roadBridges.get(x),o=p||l?10:21,b=E.slice(0,3);for(let N=3;N<E.length;N+=3){const re=E[N]-E[N-3],fe=E[N+1]-E[N-2],he=E[N+2]-E[N-1],Ue=Math.ceil(Math.hypot(re,fe)/o);for(let De=1;De<=Ue;De++){const ye=De/Ue;b.push(E[N-3]+re*ye,E[N-2]+fe*ye,E[N-1]+he*ye)}}const T=s==="rail"||s==="metro",S=s==="walk",w=s==="runway"||s==="taxi";let R=0,L=-38;const U=Math.max(_,S?1:0),M=U>0?Qr(t,i,a):-1/0,m=[],C=[],V=[0],z=[];for(let N=0;N<b.length;N+=3){const re=b[N],fe=b[N+1],he=i(b[N+2],re,fe);z.push(T&&he.gap<7&&(_===0||_<0&&he.covered));const Ue=U>0?Math.max(he.ground+4.6*U+.24,M):he.ground+(s==="river"?.11:.24)+Math.min(_,0)*2.6;m.push([re,Ue,fe]),C.push(he.ground),N&&V.push(V.at(-1)+Math.hypot(re-b[N-3],fe-b[N-2]))}const G=V.at(-1),Z=r.roadJunctions.has(u)?Math.min(h*.7,9):0,H=G-(r.roadJunctions.has(x)?Math.min(h*.7,9):0);if((p||l)&&_>=0){const N=(he,Ue)=>{const De=m[he][1];return(Ue??[]).reduce((ye,k)=>Math.max(ye,C[he]+4.6*k[2]+.24,Qr(k,i,a)),De)-De},re=N(0,p),fe=N(m.length-1,l);for(let he=0;he<m.length;he++)m[he]=Zt(m[he],bs(V[he],G,re,fe))}const ne=Rs(m,h/2);for(let N=1;N<m.length;N++){if(z[N-1]||z[N])continue;const re=m[N-1],fe=m[N],he=ne[N-1],Ue=ne[N],De=Math.hypot(fe[0]-re[0],fe[2]-re[2]);if(De<.07)continue;const ye=(Q,se,Xe,Fe,P,Be=0,Ee=0,Ve=1)=>{const xe=Ze=>[he[0]+(Ue[0]-he[0])*Ze,he[1]+(Ue[1]-he[1])*Ze];ya(Q,Zt(gi(re,fe,Ee),Be),Zt(gi(re,fe,Ve),Be),xe(Ee),xe(Ve),se,Xe,Fe,P)};if(s==="river"){ye(n,h,0,0,La);continue}if(S){for(const[Q,se]of Ru(re,fe,r.nearbyBuildings,c,h/2+.35))if(!((Q>0||se<1)&&(se-Q)*De<.8)){ye(e,h,.115,0,Xt,0,Q,se),ye(e,h+.33,.23,0,Xt,2.85,Q,se);for(const Xe of[-1,1])ye(e,.075,1.95,Xe*(h/2-.04),Qt[2],2.48,Q,se),ye(e,.18,.7,Xe*(h/2-.04),Xt,.68,Q,se)}continue}const k=T?Uu:s==="street"?Cu:Fi,K=U>0||f&&Math.max(re[1]-C[N-1],fe[1]-C[N])>1.15;K&&ye(e,h,.61,0,Xt,-.005),ye(e,K?h-.1:h,0,0,k);const Y=Math.max(0,Z-V[N-1]),oe=Math.min(De,H-V[N-1]);if(K&&oe>Y)for(const Q of[-1,1])ye(e,.28,.63,Q*(h/2-.14),Xt,.63,Y/De,oe/De);if(K&&R-L>=39){const Q=gi(re,fe,.5),se=i((b[N*3-1]+b[N*3+2])/2,Q[0],Q[2]);se.gap>9&&Q[1]-se.ground>2.4&&(Jt(e,[Q[0]-.9,Q[1]-.4,Q[2]],[Q[0]+.9,Q[1]-.4,Q[2]],1.55,Q[1]-se.ground,0,Xt),L=R)}if(T)for(const Q of[-1,1])ye(e,.07,.12,Q*.76,yu,.18);if((f||w)&&oe>Y){if(s!=="taxi"&&s!=="street")for(const se of[-1,1])ye(e,w?.43:.14,0,se*(h/2-.38),wu,.022,Y/De,oe/De);s==="taxi"&&ye(e,.28,0,0,Lu,.022);for(let se=1;se<Math.max(w?2:1,v);se++){const Xe=w?0:(se/v-.5)*h,Fe=w?50:12;for(let P=-R%Fe;P<De;P+=Fe){const Be=Math.max(Y,P),Ee=Math.min(oe,P+(w?22:4.5));Be<Ee&&ye(e,w?.56:.12,0,Xe,Pu,.022,Be/De,Ee/De)}}}R+=De}}function Bu(e,n,t){const i=[8912,31648,58767],r=new Map,a=["#d9e1db","#469183","#a65d4e","#406689"].map(c=>new pe(c));for(const[c,s,_,h,,v]of n.paths){if(s!=="street"||_!==0||h<3.7||n.roadBridges.has(qn(v,!1))||n.roadBridges.has(qn(v,!0)))continue;const E=i.find(u=>Math.abs(c-u)<115);if(!E)continue;const f=r.get(E)??[];if(r.set(E,f),!(f.length>=5))for(let u=3;u<v.length;u+=3){const x=v[u]-v[u-3],p=v[u+1]-v[u-2],l=Math.hypot(x,p);if(l<17||l>120)continue;const o=(v[u]+v[u-3])/2,b=(v[u+1]+v[u-2])/2,T=t(c,o,b);if(T.gap<16||f.some(L=>Math.hypot(L[0]-o,L[2]-b)<19))continue;const S=[o,T.ground+.26,b];f.push(S);const w=(L,U)=>[o+x*L/l,S[1]+U,b+p*L/l],R=a[f.length%a.length];Jt(e,w(-5.25,3.27),w(5.25,3.27),2.56,2.85,0,R);for(const L of[-1,1]){Jt(e,w(-4.9,2.95),w(4.9,2.95),.065,1.08,L*1.3,Qt[0]);for(const U of[-3.36,3.31])Jt(e,w(U-.57,.85),w(U+.57,.85),.36,.84,L*1.1,Fi)}break}}}function Hu(e,n,t){const i=new pe("#d9dfdf"),r=new pe("#b8c7ca"),a=new pe("#28878a"),c=[];for(const[s,_,h,v,E]of n.areas){if(_!=="apron"||s<54800||c.length>=4||c.some(([T,S])=>Math.hypot(T-h,S-v)<46))continue;const f=t(s,h,v).ground+.37;let u=0,x=0;for(let T=0;T<E.length;T+=2){const S=(T+2)%E.length,w=E[S]-E[T],R=E[S+1]-E[T+1];Math.hypot(w,R)>x&&(x=Math.hypot(w,R),u=Math.atan2(w,R))}const p=Math.sin(u),l=Math.cos(u),o=(T,S,w)=>[h+l*T+p*S,f+w,v-p*T+l*S];if(![o(13.6,2,0),o(-13.6,2,0),o(0,14.2,0),o(0,-14.2,0),o(0,0,0)].every(T=>Xn(T[0],T[2],E)))continue;c.push([h,v]);const b=[[-14.2,.28],[-11.9,1.33],[-8.5,1.55],[10.2,1.55],[13,1.12],[14.7,.22]];for(let T=1;T<b.length;T++){const[S,w]=b[T-1],[R,L]=b[T];for(let U=0;U<8;U++){const M=U*Math.PI/4,m=(U+1)*Math.PI/4,C=(V,z,G)=>o(Math.cos(G)*z,V,3.32+Math.sin(G)*z);e.quad(C(S,w,M),C(S,w,m),C(R,L,m),C(R,L,M),T===5&&U<=2?Qt[0]:i)}}for(const T of[-1,1])e.quad(o(T,-3.5,3.5),o(T*13.5,1,3.95),o(T*13.6,3.6,3.85),o(T,6.8,3.4),r),e.triangle(o(T,8.8,4.1),o(T*5.2,13,4.3),o(T,13.5,4.05),r),Jt(e,o(T*4.7,-2.3,3.6),o(T*4.7,2.1,3.6),1.75,1.6,0,i);e.quad(o(0,8.3,4.5),o(0,12,9),o(0,13.9,9.05),o(0,14,4.1),a)}}function Gu(e,n,t,i,r,a){const c=new mi,s=new mi,_=new mi,h=(x,p,l,o,b,T)=>{if(a){const S=Math.max(1,Math.ceil(T/4));for(let w=0;w<=S;w++){const R=T*(w/S-.5);if(a.contains([p+Math.cos(b)*R,l,o-Math.sin(b)*R],.8))return}}i(x,p,l,o,b,T)};for(const x of n.buildings)c.clip=a?.forFootprint(x[8]),Nu(c,x,t,h,r);for(const x of n.areas)s.clip=_.clip=a?.forMappedSurface(x[4]),Ou(s,_,x,t);const v=new Map,E=new Map,f=x=>{let p=E.get(x);return p||(p=Ua(x,t),E.set(x,p)),p};for(const x of n.paths)s.clip=_.clip=a?.forMappedSurface(x[5],x[3],3),Fu(s,_,x,t,n,v,f);s.clip=void 0,Bu(s,n,t),Hu(s,n,t),c.add(e)&&(e.children.at(-1).name="Mapped buildings");const u=s.add(e);u&&vn(u,.38,.29),_.add(e,.26)}const Vu={left:-8.65,right:10.75},Nn={left:-2.6,right:6.6},ku=8.55,On=1,Jr=10,zu=1e-4;function vi(e){return{minX:Math.min(...e.map(n=>n[0])),maxX:Math.max(...e.map(n=>n[0])),minZ:Math.min(...e.map(n=>n[2])),maxZ:Math.max(...e.map(n=>n[2]))}}function jr(e,n){return e.minX<=n.maxX&&e.maxX>=n.minX&&e.minZ<=n.maxZ&&e.maxZ>=n.minZ}function Wu(e,n){return Math.abs(e.position-n)-e.platformLength/2}function Yt(e,n){let t=20;for(const i of e.stations){const r=Wu(i,n);if(r<=4)return 1;t=Math.min(t,r)}return(20-t)/16}function Xu(e,n){const t=[],i=[];let r=e.at(-1),a=n(r);for(const c of e){const s=n(c);if(a>=0!=s>=0){const _=a/(a-s),h=[r[0]+(c[0]-r[0])*_,r[1]+(c[1]-r[1])*_,r[2]+(c[2]-r[2])*_];t.push(h),i.push(h)}s>=0?t.push(c):i.push(c),r=c,a=s}return{inside:t,outside:i}}function qu(e,n){if(n.some(r=>e.every(a=>r(a)<0)))return[e];const t=[];let i=e;for(const r of n){const{inside:a,outside:c}=Xu(i,r);if(c.length>=3&&t.push(c),a.length<3)break;i=a}return t}class Yu{sections=[];surfaceSections=[];constructor(n,t,i=n.structures){const r=[],a=n.stations.find(_=>_.id==="sentral"),c=n.stations.find(_=>_.id==="bandar");a&&c&&r.push([Math.min(a.position,c.position)-40,Math.max(a.position,c.position)+40]);for(const _ of n.stations){const h=_.position-_.platformLength/2-3,v=_.position+_.platformLength/2+3;this.addSections(t,h-160,h,Nn),this.addSections(t,h,v,Vu),this.addSections(t,v,v+160,Nn),_.id==="putrajaya"&&r.push([h-650,v+650])}for(const[_,h,v]of i)v==="tunnel"&&(this.addSections(t,_-30,h+30,Nn),r.push([_-30,h+30]));const s=[];for(const[_,h]of r.sort((v,E)=>v[0]-E[0])){const v=s.at(-1);v&&_<=v[1]?v[1]=Math.max(v[1],h):s.push([_,h])}for(const[_,h]of s)this.addSections(t,_,h,Nn,this.surfaceSections,-.18,7.09)}addSections(n,t,i,{left:r,right:a},c=this.sections,s=-.75,_=ku){for(let h=t;h<i;h+=Jr){const v=n(h),E=n(Math.min(h+Jr,i)),f=E.x-v.x,u=E.z-v.z,x=Math.hypot(f,u);if(x<zu)continue;const p=f/x,l=u/x,o=Math.min(v.y,E.y)+s,b=Math.max(v.y,E.y)+_,T=L=>(L[0]-v.x)*p+(L[2]-v.z)*l,S=L=>(L[2]-v.z)*p-(L[0]-v.x)*l,w=[L=>T(L)+On,L=>x+On-T(L),L=>S(L)-r,L=>a-S(L),L=>L[1]-o,L=>b-L[1]],R=[];for(const L of[r,a])for(const U of[-On,x+On])R.push([v.x+U*p-L*l,0,v.z+U*l+L*p]);c.push({...vi(R),bottom:o,top:b,planes:w})}}contains(n,t=0){const[i,r,a]=n;return this.sections.some(c=>i>=c.minX-t&&i<=c.maxX+t&&r>=c.bottom-t&&r<=c.top+t&&a>=c.minZ-t&&a<=c.maxZ+t&&c.planes.every(s=>s(n)>=-t))}forFootprint(n){return this.forGeometry(n,this.sections)}forMappedSurface(n,t=0,i=2){return this.forGeometry(n,this.surfaceSections,t/2+1,i)}forGeometry(n,t,i=0,r=2){const a=[];for(let _=0;_<n.length;_+=r)a.push([n[_],0,n[_+1]]);const c=vi(a);c.minX-=i,c.maxX+=i,c.minZ-=i,c.maxZ+=i;const s=t.filter(_=>jr(c,_));if(s.length)return _=>{const h=vi(_),v=Math.min(..._.map(u=>u[1])),E=Math.max(..._.map(u=>u[1]));let f=[_];for(const u of s){if(!f.length)break;u.top<v||u.bottom>E||!jr(h,u)||(f=f.flatMap(x=>qu(x,u.planes)))}return f}}}class Ku{front=new Oe;rear=new Oe;up=new Oe(0,1,0);basis=new ln;place(n,t,i,r){const{carLength:a,carPitch:c,bogieSpacing:s=a*.7}=n.layout,_=s/2;for(const[h,v]of n.cars.entries()){const E=t-i*(a/2+h*c),f=r(E+i*_),u=r(E-i*_);v.position.copy(f).add(u).multiplyScalar(.5),v.quaternion.setFromRotationMatrix(this.basis.lookAt(u,f,this.up)),v.updateMatrix()}for(const[h,v]of(n.connections??[]).entries())this.front.set(0,1.49,a/2).applyMatrix4(n.cars[h].matrix),this.rear.set(0,1.49,-a/2).applyMatrix4(n.cars[h+1].matrix),v.position.copy(this.front).lerp(this.rear,.5),v.quaternion.setFromRotationMatrix(this.basis.lookAt(this.rear,this.front,this.up)),v.scale.z=this.front.distanceTo(this.rear)+.09}}function zt(e,n=.74,t=.05){return new Ft({color:e,roughness:n,metalness:t})}function ea(e,n,t){const i=document.createElement("canvas");i.width=i.height=512;const r=i.getContext("2d");r.fillStyle="#152124",r.fillRect(0,0,512,512),r.textAlign="center",r.textBaseline="middle";for(let c=0;c<=t;c+=10){const s=(c/t*260+140)*Math.PI/180,_=Math.cos(s),h=Math.sin(s),v=c%20===0;r.beginPath(),r.moveTo(256+_*(v?181:195),256+h*(v?181:195)),r.lineTo(256+_*216,256+h*216),r.strokeStyle=c>n?"#e8a273":"#d8dfcf",r.lineWidth=v?7:3,r.stroke(),v&&(r.font="600 32px sans-serif",r.fillStyle="#e5eddf",r.fillText(String(c),256+_*151,256+h*151))}r.font="600 28px sans-serif",r.fillStyle="#bacdca",r.fillText(e,256,366);const a=new xa(i);return a.colorSpace=yi,new mt({map:a,toneMapped:!1})}class Zu{constructor(n,t="km/h"){this.limit=n,this.unit=t,this.dialMaximum=Math.ceil((n+10)/20)*20,this.dial=ea(t,n,this.dialMaximum),this.root.position.set(0,-.62,-1.49),this.root.rotation.x=.16;const i=new us;i.moveTo(-1.31,-.45),i.lineTo(1.31,-.45),i.quadraticCurveTo(1.46,-.45,1.46,-.29),i.lineTo(1.46,.42),i.quadraticCurveTo(1.46,.57,1.28,.59),i.lineTo(-1.28,.59),i.quadraticCurveTo(-1.46,.57,-1.46,.42),i.lineTo(-1.46,-.29),i.quadraticCurveTo(-1.46,-.45,-1.31,-.45);const r=new ps(i,{depth:.095,bevelEnabled:!0,bevelThickness:.018,bevelSize:.017,bevelSegments:2});r.rotateX(Math.PI/2),this.root.add(new et(r,this.shell)),this.block(this.root,this.inset,0,.035,-.36,2.52,.08,.11),this.makeGauge(),this.power=this.makeLever(-.38,.02,"#303942"),this.brake=this.makeLever(.38,.02,"#6b5142"),this.makeSwitches()}limit;unit;root=new pt;box=new bn;round=new Ii(1,1,1,24);shell=zt("#46535a");inset=zt("#232e34");grip=zt("#20262a");steel=zt("#a3acab",.44,.28);power;brake;needle=new pt;dial;dialMaximum;doorLamp=new mt({color:"#40514d"});brakeLamp=new mt({color:"#593f35"});block(n,t,i,r,a,c,s,_){const h=new et(this.box,t);return h.position.set(i,r,a),h.scale.set(c,s,_),n.add(h),h}cylinder(n,t,i,r,a,c,s){const _=new et(this.round,t);return _.position.set(i,r,a),_.scale.set(c,s,c),n.add(_),_}makeLever(n,t,i){const r=new pt;r.position.set(n,0,t),this.root.add(r),this.block(r,this.inset,0,.018,0,.23,.037,.28),this.block(r,this.steel,0,.039,0,.145,.009,.193),this.block(r,this.grip,0,.045,0,.048,.017,.176);for(const c of[-1,1])for(const s of[-1,1])this.cylinder(r,this.steel,c*.093,.04,s*.111,.011,.007);const a=new pt;a.position.y=.044,r.add(a),this.cylinder(a,this.steel,0,.073,0,.019,.146),this.cylinder(a,zt(i,.58),0,.151,0,.031,.131).rotation.z=Math.PI/2;for(const c of[-.038,0,.038])this.cylinder(a,this.grip,c,.151,0,.032,.005).rotation.z=Math.PI/2;return a}makeGauge(){const n=new pt;n.position.set(0,.09,-.215),n.rotation.x=-.54,this.root.add(n),this.block(n,this.inset,0,.024,-.009,.314,.272,.093),this.cylinder(n,this.steel,0,.025,.044,.126,.022).rotation.x=Math.PI/2,this.cylinder(n,this.grip,0,.025,.057,.118,.016).rotation.x=Math.PI/2;const t=new et(new Ma(.109,40),this.dial);t.position.set(0,.025,.066),n.add(t),this.needle.position.copy(t.position),n.add(this.needle);const i=new mt({color:"#efb475"});this.block(this.needle,i,.037,0,.003,.104,.006,.004),this.cylinder(n,this.steel,0,.025,.073,.012,.012).rotation.x=Math.PI/2}makeSwitches(){this.block(this.root,this.inset,0,.024,.084,.31,.053,.177);for(const[n,t,i]of[[-.099,"#bbc8bd",this.doorLamp],[0,"#a38042",this.brakeLamp],[.099,"#4d7874",void 0]])this.cylinder(this.root,this.steel,n,.058,.09,.033,.018),this.cylinder(this.root,zt(t,.54),n,.074,.09,.023,.021),i&&this.cylinder(this.root,i,n,.056,.032,.013,.01);for(const n of[-.67,.67])this.block(this.root,this.inset,n,.022,-.087,.22,.048,.269);for(let n=-3;n<=3;n++)this.block(this.root,this.grip,-.67+n*.024,.051,-.087,.01,.012,.21),this.block(this.root,this.grip,.67+n*.024,.051,-.087,.01,.012,.21);this.cylinder(this.root,this.inset,.64,.018,.164,.053,.033),this.cylinder(this.root,zt("#a54f47",.58),.64,.056,.164,.045,.05)}setUnit(n){if(n===this.unit)return;const t=ea(n,this.limit,this.dialMaximum);this.dial.map?.dispose(),this.dial.map=t.map,t.dispose(),this.unit=n}update(n){const t=n.emergency||n.protection==="intervening";this.power.rotation.x=-.54*n.throttle/vs,this.brake.rotation.x=.54*(t?1:n.brake/Ss),this.needle.rotation.z=wt.degToRad(-140-wt.clamp(n.speed*3.6/this.dialMaximum,0,1)*260),this.doorLamp.color.set(n.doors?"#83dccd":"#40514d"),this.brakeLamp.color.set(t?"#ff9380":"#593f35")}}function $u(e,n){switch(n.phase){case"ready":return{status:"destination",station:e.stations[e.calls.at(-1)].name};case"overrun":return{status:"interrupted",station:""};case"berth":case"dwelling":return{status:"arrived",station:e.stations[n.stationIndex].name};case"complete":return{status:"terminus",station:e.stations[n.stationIndex].name};default:return{status:"next",station:e.stations[n.stationIndex].name}}}const Vn=126,ta=2.45,Qu=6.34,mn=72,yt=16;function an(e,n){const t=Math.abs(e)/(Vn/2),i=5.25*Math.exp(-((t/.29)**2)),r=2.76*t**5,a=Math.sin(Math.PI*n)**.8*(1.22+.5*(1-t));return 3.68+i+r+a+.22*n}function Ju(e,n,t,i,r){const a=[],c=[],s=[],_=[],h=[],v=[],E=new pe("#c4c3bd"),f=new pe("#565e64"),u=(S,w,R=0)=>{const L=.25*(Math.abs(S)/(Vn/2))**7;return n(t+S,i+r*w*(Qu+L),an(S,w)+R)},x=[[-Vn/2,-ta],[ta,Vn/2]],p=(S,...w)=>{for(const R of w)S.push(R.x,R.y,R.z)},l=(S,w)=>{const R=S.clone(),L=w.clone();R.y-=.16,L.y-=.16,p(v,S,w,R,w,L,R),p(h,S,w)};for(const[S,w]of x){const R=a.length/3;for(let L=0;L<=mn;L++){const U=wt.lerp(S,w,L/mn);for(let m=0;m<=yt;m++){const C=m/yt,V=u(U,C);a.push(V.x,V.y,V.z);const z=Math.abs(U)>27&&Math.abs(U)<48&&C>.27&&C<.67,G=.94+.065*(L%3)/2,Z=z?f:E;if(s.push(Z.r*G,Z.g*G,Z.b*G),L>0&&m>0){const H=R+L*(yt+1)+m,ne=H-yt-2,N=ne+1,re=H-1;r>0?c.push(ne,N,re,N,H,re):c.push(ne,re,N,N,re,H)}}if(L%2===0)for(let m=0;m<yt;m++)p(_,u(U,m/yt,.025),u(U,(m+1)/yt,.025));const M=wt.lerp(S,w,(L+1)/mn);if(L<mn)for(const m of[0,1])l(u(U,m),u(M,m));if(L===0||L===mn)for(let m=0;m<yt;m++)l(u(U,m/yt),u(U,(m+1)/yt))}}const o=new Pt;o.setIndex(c),o.setAttribute("position",new Ct(a,3)),o.setAttribute("color",new Ct(s,3)),o.computeVertexNormals();const b=new et(o,new Ft({vertexColors:!0,side:_t,metalness:.23,roughness:.55}));b.name="Salak Tinggi wave canopy",e.add(b);const T=new Pt;T.setAttribute("position",new Ct(v,3)),T.computeVertexNormals(),e.add(new et(T,new Ft({color:"#adb0ab",side:_t,roughness:.75})));for(const[S,w]of[[_,"#808683"],[h,"#596160"]]){const R=new Pt;R.setAttribute("position",new Ct(S,3)),e.add(new Di(R,new hs({color:w})))}}function ju(e,n,t,i,r,a){const c=new Map,s=new bn,_=new Ii(.5,.5,1,12).rotateX(Math.PI/2),h=new Oe(0,0,1),v=new Ta,E=(f,u,x,p,l)=>{const o=new Oe().subVectors(x,u);v.position.copy(u).lerp(x,.5),v.scale.set(p,l,o.length()+.005),v.quaternion.setFromUnitVectors(h,o.normalize()),v.updateMatrix();const b=c.get(f)??[];b.push(v.matrix.clone()),c.set(f,b)};for(const[f,u]of[[-1.98,-1],[5.88,1]]){Ju(e,n,i,f+u*.06,u);const x=p=>f+u*p;for(let p=t-r/2;p<t+r/2;p+=4){const l=Math.min(p+4,t+r/2);E("#a5a49b",n(p,x(3.05),.15),n(l,x(3.05),.15),6.1,1),E("#ddd1ba",n(p,x(.15),.654),n(l,x(.15),.654),.3,.038),E("#dfac42",n(p,x(.56),.675),n(l,x(.56),.675),.27,.037),E("#7f8179",n(p,x(.72),.66),n(p,x(5.96),.66),.034,.018)}for(const p of[-55,-43,-31,-19,-7,7,19,31,43,55]){const l=i+p;for(const[o,b]of[[1,.15],[5.5,.86]]){const T=an(p,b)-.19;E("#abb4b2",n(l,x(o),.64),n(l,x(o),T),.28,.29),E("#6b7572",n(l-.28,x(o),.8),n(l+.28,x(o),.8),.52,.3)}if(E("#899391",n(l,x(.94),an(p,.14)-.2),n(l,x(5.55),an(p,.87)-.2),.24,.26),E("#f4dfb5",n(l-1.22,x(1.4),an(p,.2)-.3),n(l+1.22,x(1.4),an(p,.2)-.3),.18,.1),Math.abs(p)===31||Math.abs(p)===43){const o=x(4.8);E("#787d77",n(l-1.1,o,1.13),n(l+1.1,o,1.13),.48,.12);for(const b of[l-.82,l+.82])E("#53605d",n(b,o,.66),n(b,o,1.11),.14,.15)}}for(const p of[-43,32])a(i+p,x(1),2.69,u)}for(const[f,u]of c){const x=f==="#f4dfb5"?new mt({color:f}):new Ft({color:f,roughness:.81}),p=new Ni(f==="#abb4b2"?_:s,x,u.length);u.forEach((l,o)=>p.setMatrixAt(o,l)),p.computeBoundingSphere(),e.add(p)}}function ep(e){const n=[];for(const[i,r,a]of e.structures){if(a!=="tunnel")continue;const c=n.at(-1);c&&i-c[1]<=24?n[n.length-1]=[c[0],Math.max(c[1],r),a]:n.push([i,r,a])}const t=e.structures.filter(([i,r,a])=>a==="bridge"&&!n.some(([c,s])=>c<=i&&r<=s));return[...n,...t].sort((i,r)=>i[0]-r[0])}function tp(e,n,t,i,r,a,c){const s=[],_=[],h=[],v=new pe("#384149"),E=new pe("#424c53"),f=Math.max(1,Math.ceil((r-i)/4)),u=3,x=f+1;for(let T=0;T<x;T++){const S=wt.lerp(i,r,T/f),w=-7.19-1.7*Yt(n,S),R=10.185,L=[[w,-.78],[w,7.12],[w,7.12],[R,7.12],[R,7.12],[R,-.78]];for(const[U,[M,m]]of L.entries()){const C=t(S,M,m);s.push(C.x,C.y,C.z);const V=U===2||U===3?v:E;h.push(V.r,V.g,V.b)}if(T>0)for(let U=0;U<u;U++){const M=2*(T*u+U),m=M-u*2;_.push(m,m+1,M,m+1,M+1,M)}}const p=new Pt;p.setIndex(_),p.setAttribute("position",new Ct(s,3)),p.setAttribute("color",new Ct(h,3));const l=new et(p,new mt({vertexColors:!0,side:_t}));l.name="tunnel lining",e.add(l);const o=[],b=T=>{const S=-7.19-1.7*Yt(n,T),w=10.185,R=[[[S-.48,-.78],[S,-.78],[S,7.12],[S-.48,7.12]],[[S-.48,7.12],[w+.48,7.12],[w+.48,7.55],[S-.48,7.55]],[[w,-.78],[w+.48,-.78],[w+.48,7.12],[w,7.12]]];for(const[L,U,M,m]of R)for(const[C,V]of[L,U,M,L,M,m]){const z=t(T,C,V);o.push(z.x,z.y,z.z)}};if(a&&b(i),c&&b(r),o.length){const T=new Pt;T.setAttribute("position",new Ct(o,3)),T.computeVertexNormals(),e.add(new et(T,new Ft({color:"#858883",side:_t,roughness:.8})))}}function np(e,n){return e.find(t=>Math.abs(t.position-n)<=t.platformLength/2)}function ip(e,n){const t=wt.radToDeg(2*Math.atan2(8,e));return Math.min(n,Math.max(4,t))}const na=["cab","window","overview","chase","passenger"],nn=new Ta,rp=new Oe(0,1,0),ap=new Oe(0,0,1),Si=546,ut=new bn(1,1,1),ia=new Ii(.24,.43,1,7),Ei=new gs(1,1),Rn=new Pt;Rn.setAttribute("position",new Ct([0,0,0,.69,.4,-.23,1.48,.48,0,.69,.4,.23,2.23,.21,0,2.9,-.42,0],3));Rn.setIndex([0,1,2,0,2,3,1,4,2,2,4,3,2,4,5]);Rn.computeVertexNormals();function Ye(e,n=.86){return new Ft({color:e,roughness:n})}function st(e,n,t,i,r,a,c,s){const _=new et(ut,n);return _.position.set(t,i,r),_.scale.set(a,c,s),e.add(_),_}function Tt(e,n,t,i,r,a,c=0){return{p:new Oe(e,n,t),s:new Oe(i,r,a),yaw:c}}function at(e,n,t,i){const r=new Oe().subVectors(n,e),a=r.length();return r.z<0&&r.negate(),{p:e.clone().lerp(n,.5),s:new Oe(t,i,a+.015),q:new _s().setFromUnitVectors(ap,r.normalize())}}function ct(e,n,t,i){const r=new Ni(n,t,i.length);for(const[a,c]of i.entries())nn.position.copy(c.p),nn.scale.copy(c.s),c.q?nn.quaternion.copy(c.q):nn.quaternion.setFromAxisAngle(rp,c.yaw??0),nn.updateMatrix(),r.setMatrixAt(a,nn.matrix),c.color&&r.setColorAt(a,c.color);r.computeBoundingSphere(),e.add(r)}function ra(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}class lp{constructor(n,t,i,r,a=Es,c="km/h"){this.host=n,this.route=t,this.corridor=i,this.models=r,this.quality=a,this.desk=new Zu(t.designSpeed,c),this.renderer=new lu({antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Ea,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.setAttribute("aria-hidden","true"),n.append(this.renderer.domElement),this.atmosphere=new Tu(this.scene,this.rig,this.cab),this.applyQuality(),this.structures=ep(t),this.stationClearance=new Yu(t,_=>this.track(_),this.structures),this.trafficModels.set("preceding",[r.preceding]),this.trafficModels.set("opposing",[r.opposing]),this.playerTrain=r.player;const s=this.playerTrain.observation;this.coach=s?.car??null,this.passengerCoaches=s?.coaches??(s?[s.car]:[]),this.scene.add(this.rig,r.preceding.root,r.opposing.root,this.playerTrain.root),this.rig.add(this.camera,this.cab),this.camera.rotation.x=-.027,this.makeCab(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(n),this.resize()}host;route;corridor;models;scene=new ms;camera=new Sn(56,1,.14,1550);overviewWideFov=56;rig=new pt;cab=new pt;desk;renderer;observer;atmosphere;stationClearance;structures;wiper=new pt;wetness=0;chunkSurfaces=new WeakMap;chunks=new Map;signalHeads=new Map;lastChunk=Number.NaN;quality;sampleCache;mode="cab";photo=null;seat="leftSeat";coach;passengerCoaches;aim=new Oe;lastInspection=null;siding=null;switchBlades=null;trafficModels=new Map;playerTrain;doorAmount=0;lastDraw=0;trainPlacement=new Ku;frame(n){const t=this.sampleCache?.get(n);if(t)return t;const{x:i,z:r}=this.route.point(n),a=this.route.point(n-4),c=this.route.point(n+4),s=c.x-a.x,_=c.z-a.z,h=Math.hypot(s,_)||1,v={x:i,y:this.route.elevation(n)+this.corridor.railDatum(this.route,n),z:r,nx:-_/h,nz:s/h};return this.sampleCache?.set(n,v),v}track(n,t=0,i=0){const r=this.frame(n);return new Oe(r.x+t*r.nx,r.y+i,r.z+t*r.nz)}groundOffset(n,t,i,r){const a=this.frame(n),c=Math.min(1,Math.max(0,(Math.abs(t)-7)/48)),s=this.corridor.groundElevation(i??a.x+a.nx*t,r??a.z+a.nz*t),_=Math.max(-38,Math.min(60,s-a.y)),h=.36*Math.sin(n*.038+t*.041)+.21*Math.cos(t*.093-n*.028),v=this.structures.find(([x,p,l])=>l==="bridge"&&n>=x&&n<=p),E=v?Math.min(6.5,Math.min(n-v[0],v[1]-n)*.25):0,f=-.6+c*(_+h)-E*(1-c),u=Math.max(0,Math.min(1,(14-Math.abs(t))/4.5));return f>-.55&&u?wt.lerp(f,-.55,u*Yt(this.route,n)):f}terrainAt(n,t,i){const r=this.corridor.position(this.route,n),a=this.frame(r),c=(t-a.x)*a.nz-(i-a.z)*a.nx,s=r+wt.clamp(c,-95,95),_=this.frame(s),h=(t-_.x)*_.nx+(i-_.z)*_.nz,v=Math.hypot(t-_.x,i-_.z),E=this.inTunnel(s);return{ground:_.y+this.groundOffset(s,h,t,i),rail:_.y,gap:v,covered:E}}updateChunks(n){const t=Math.floor(n/Si);if(t===this.lastChunk)return;this.lastChunk=t;const i=Ar[this.quality].ahead;for(const[r,a]of this.chunks)if(!(r>=t-1&&r<=t+i)){this.switchBlades?.parent===a&&(this.switchBlades=null),this.scene.remove(a),this.disposeMeshes(a),this.chunks.delete(r);for(const[c,s]of this.signalHeads)s.chunk===r&&this.signalHeads.delete(c)}for(let r=t-1;r<=t+i;r++){if(this.chunks.has(r))continue;const a=r*Si,c=a+Si,s=new pt;this.sampleCache=new Map;const _=this.corridor.region(this.route,a,c);this.makeTerrain(s,a,c,_),this.makeRailway(s,a,c),this.makeScenery(s,a,c,_),Gu(s,_,(v,E,f)=>this.terrainAt(v,E,f),(v,E,f,u,x,p)=>{const l=new pt;l.position.set(E,f,u),l.rotation.y=x,this.sign(l,v,0,0,0,p,Math.max(1.45,p*.11),"#1f5061","#fff4d3"),s.add(l)},v=>this.route.point(this.corridor.position(this.route,v)),this.stationClearance),this.makeStructures(s,a,c),this.makeSignals(s,r,a,c),this.makeSiding(s,a,c),this.sampleCache=void 0;const h=[];s.traverse(v=>{!(v instanceof et)||!(v.material instanceof Ft)||!v.material.userData.wetSurface||(h.push(v.material),Zr(v.material,this.wetness))}),this.chunkSurfaces.set(s,h),this.chunks.set(r,s),this.scene.add(s)}}makeSiding(n,t,i){const r=this.siding;if(!r||r.end<t||r.from>=i)return;const a=[],c=[],s=[],_=[],h=f=>si(r,f),v=Math.max(0,Math.ceil((t-r.from)/2.7));for(let f=r.from+v*2.7;f<Math.min(i,r.end);f+=2.7){const u=Math.min(f+2.7,r.end);h(f)<-2.6&&_.push(at(this.track(f,h(f),-.3),this.track(u,h(u),-.3),2.47,.37));for(const x of[-.75,.75])a.push(at(this.track(f,h(f)+x,.055),this.track(u,h(u)+x,.055),.069,.13));f>=r.from+74&&s.push(at(this.track(f,h(f),5.73),this.track(u,h(u),5.73),.021,.021))}const E=Math.max(0,Math.ceil((t-r.from)/.76));for(let f=r.from+E*.76;f<Math.min(i,r.end);f+=.76){const u=this.track(f,h(f),-.066);c.push(Tt(u.x,u.y,u.z,2.15,.15,.25,this.signHeading(f)))}if(ct(n,ut,vn(Ye("#8e9996",.38),.16,.14),a),_.length&&ct(n,ut,Ye("#5c564a"),_),ct(n,ut,Ye("#777367"),c),ct(n,ut,Ye("#404b41"),s),r.from>=t&&r.from<i){const f=new pt,u=r.from+2.8;f.position.copy(this.track(u,-.04,.125)),f.rotation.y=this.signHeading(u);const x=Ye("#bac6bf",.39);for(const l of[-.61,.61])st(f,x,l,0,-1.95,.067,.072,5.8);const p=this.track(u,-1.65,.18);st(n,Ye("#716d4f"),p.x,p.y,p.z,.68,.43,.66),n.add(f),this.switchBlades=f}if(r.end>=t&&r.end<i){const f=this.track(r.end,h(r.end),.57);st(n,Ye("#7e4840"),f.x,f.y,f.z,2.43,1.03,.48).rotation.y=this.signHeading(r.end);const u=new pt;u.position.copy(this.track(r.end,h(r.end)-1.54)),u.rotation.y=this.signHeading(r.end),st(u,Ye("#6e7167"),0,.73,0,.08,1.47,.09),this.sign(u,"SIDING",0,1.51,0,1.12,.33,"#465255","#fff2d2"),n.add(u)}}makeSignals(n,t,i,r){const a=this.route.signals.filter(_=>_.position>=i&&_.position<r);if(!a.length)return;const c=Ye("#777d77"),s=Ye("#252c2e");for(const _ of a){const h=_.position,v=new pt;v.position.copy(this.track(h,-2.9)),v.rotation.y=this.signHeading(h),n.add(v),st(v,c,0,1.55,0,.18,3.1,.2),st(v,s,0,3.31,.08,.49,1.44,.24),st(v,s,0,4.08,.19,.57,.14,.4),this.sign(v,"S"+(_.id+1),0,2.23,.17,.44,.225,"#223435","#fff1cb");const E=new Ma(.145,18),f=u=>{const x=new mt({color:"#232729"}),p=new et(E,x);return p.position.set(0,u,.209),v.add(p),x};this.signalHeads.set(_.id,{chunk:t,lenses:{danger:f(3.72),caution:f(3.31),clear:f(2.9)}})}}makeTerrain(n,t,i,r){const a=[],c=[],s=[],_=[-850,-620,-450,-360,-250,-180,-128,-96,-72,-54,-40,-30,-24,-18,-13,-9,-7,-5,0,5,7,9,13,18,24,30,40,54,72,96,128,180,250,360,450,620,850];for(let v=t,E=0;v<=i;v+=7,E++)for(const[f,u]of _.entries()){const x=this.track(v,u,this.groundOffset(v,u));a.push(x.x,x.y,x.z);const p=.5+.5*Math.sin(v*1.89+u*2.48+Math.sin(v*.63+u)),l=this.corridor.cover(r,x.x,x.z);l==="lake"&&Math.abs(u)>11&&(a[a.length-2]-=.95);const o=new pe().setHSL(.225+p*.066,.42+p*.2,.16+p*.105);if((l==="solid"||l==="lot"||l==="apron")&&o.setHSL(.12,.08,.22+p*.07),l==="lake"&&o.setHSL(.45,.22,.21+p*.05),l==="forest"&&o.multiplyScalar(.8),l==="field"&&o.setHSL(.205+p*.04,.39,.19+p*.075),Math.abs(u)<7&&o.setHSL(.135,.19,.17+p*.07),this.inTunnel(v)&&o.setHSL(.11,.11,.13+p*.03),c.push(o.r,o.g,o.b),f>0&&E>0){const b=E*_.length+f;s.push(b-_.length-1,b-_.length,b-1,b-_.length,b,b-1)}}const h=new Pt;h.setAttribute("position",new Ct(a,3)),h.setAttribute("color",new Ct(c,3)),h.setIndex(s),h.computeVertexNormals(),n.add(new et(h,new Ft({vertexColors:!0,roughness:1})))}makeRailway(n,t,i){const r=[],a=[],c=[],s=[],_=[],h=[],v=[],E=[],f=[],u=ra(213+t);for(let p=t;p<i;p+=3)for(const l of[0,3.9]){c.push(at(this.track(p,l,-.29),this.track(p+3,l,-.29),2.65,.35));for(const o of[-.755,.755])r.push(at(this.track(p,l+o,.055),this.track(p+3,l+o,.055),.069,.13))}for(let p=Math.ceil(t/.76);p*.76<i;p++){const l=p*.76,o=this.frame(l),b=Math.atan2(-o.nz,o.nx);for(const T of[0,3.9]){const S=this.track(l,T,-.066);a.push(Tt(S.x,S.y,S.z,2.16,.15,.25,b));const w=this.track(l+u()*.5,T+(u()-.5)*2.55,-.11);E.push({...Tt(w.x,w.y,w.z,.09+u()*.14,.06,.09+u()*.15,u()*6),color:new pe().setHSL(.08,.15,.23+u()*.24)})}}const x=this.route.stations.find(p=>p.id==="salak");for(let p=t;p<i;p+=39){const l=x&&Math.abs(p-x.position)<x.platformLength/2?5.66:6.6,o=this.track(p,l);_.push(Tt(o.x,o.y+3.35,o.z,.22,7.45,.24)),v.push(Tt(o.x,o.y-.1,o.z,.68,.63,.62)),_.push(at(this.track(p,-1.22,6.58),this.track(p,l,6.58),.145,.16)),_.push(at(this.track(p,l,6.06),this.track(p,l-1.85,6.58),.08,.08));for(const b of[0,3.9])for(let T=0;T<39;T+=6.5){const S=Math.sin(T/39*Math.PI)*.48,w=Math.sin((T+6.5)/39*Math.PI)*.48;s.push(at(this.track(p+T,b,5.73),this.track(p+T+6.5,b,5.73),.022,.022)),s.push(at(this.track(p+T,b,6.51-S),this.track(p+T+6.5,b,6.51-w),.018,.018)),h.push(at(this.track(p+T,b,5.73),this.track(p+T,b,6.51-S),.018,.018))}}for(let p=Math.ceil(t/64)*64;p<i;p+=64){const l=this.track(p,2.03);f.push(Tt(l.x,l.y-.08,l.z,.2,.64,.19))}ct(n,ut,vn(Ye("#8e9996",.38),.16,.14),r),ct(n,ut,vn(Ye("#6f6b5f"),.46,.3),a),ct(n,ut,vn(Ye("#57554c"),.63,.32),c),ct(n,Ei,Ye("#ffffff"),E),ct(n,ut,Ye("#565e58"),_),ct(n,ut,Ye("#878376"),v),ct(n,ut,Ye("#343f37"),s.concat(h)),ct(n,ut,Ye("#bcb7a2"),f)}besideSiding(n,t){const i=this.siding;return i&&n>=i.from&&n<=i.end&&Math.abs(t-si(i,n))<4}makeScenery(n,t,i,r){const a=ra(52+t),c=[],s=[],_=[],h=[],v=["#38572b","#4c6830","#657a34","#788a3b","#496e46","#274f36"].map(f=>new pe(f));for(let f=t;f<i;f+=4.1){const u=this.route.landscape(f);if(!this.inTunnel(f,5)&&!(u==="city"&&a()<.66||u==="airport"&&a()<.54))for(const x of[-1,1]){const p=9+a()*62,l=f+a()*4;if(this.route.stations.some(U=>Math.abs(l-U.position)<U.platformLength*.62&&p<19)||this.besideSiding(l,x*p))continue;const{x:o,y:b,z:T}=this.track(l,x*p,this.groundOffset(l,x*p));if(this.corridor.occupied(r,o,T))continue;const S=3.6+a()*9.7;c.push(Tt(o,b+S*.47,T,.77+S*.049,S,.77+S*.049));const w=v[Math.floor(a()*v.length)];if(a()<.56){const U=a()*6.28;for(let M=0;M<9;M++){const m=.7+a()*.81;_.push({...Tt(o,b+S*.97,T,m,m,m,U+M*.698),color:w})}}else for(let U=0;U<4;U++){const M=1.25+S*.19+a();s.push({...Tt(o+(a()-.5)*M*1.8,b+S+(a()-.5)*M,T+(a()-.5)*M*1.8,M,M*.68,M,a()*6),color:w})}const R=x*(8+a()*12);if(this.besideSiding(l,R)||Math.abs(R)<11&&Yt(this.route,l))continue;const L=this.track(l,R,this.groundOffset(l,R)+.31);this.corridor.occupied(r,L.x,L.z)||h.push({...Tt(L.x,L.y,L.z,1.1+a()*1.25,.48+a()*.77,1.2,a()*6),color:w})}}ct(n,ia,Ye("#7f7254"),c),ct(n,Ei,Ye("#ffffff"),s.concat(h));const E=Ye("#ffffff");E.side=_t,ct(n,Rn,E,_);for(const f of this.route.stations)f.position>=t&&f.position<i&&this.makeStation(n,f);for(const{from:f,limit:u}of this.route.speedZones.slice(1)){if(f<t||f>=i)continue;const x=new pt;x.position.copy(this.track(f,2.5)),x.rotation.y=this.signHeading(f),st(x,Ye("#7d8377"),0,.98,0,.08,2,.08),this.sign(x,String(u),0,2.1,0,.8,.6,"#e9d399","#1a2226"),n.add(x)}}makeStructures(n,t,i){const r=[],a=[],c=[],s=[],_=[];for(const[h,v,E]of this.structures)if(!(v<=t||h>=i)){E==="tunnel"&&tp(n,this.route,(f,u,x)=>this.track(f,u,x),Math.max(t,h),Math.min(i,v),h>=t,v<=i);for(let f=Math.max(t,h);f<Math.min(i,v);f+=5){const u=Math.min(f+5,i,v),x=Yt(this.route,f),p=Yt(this.route,u),l=(x+p)/2;if(E==="tunnel")l||s.push(at(this.track(f,-6.78,-.02),this.track(u,-6.78,-.02),.99,.29)),s.push(at(this.track(f,9.51,-.02),this.track(u,9.51,-.02),.99,.29));else{const o=-2.9-5.85*x,b=-2.9-5.85*p;r.push(at(this.track(f,1.95-2.925*x,-.79),this.track(u,1.95-2.925*p,-.79),10.5+5.85*l,.88)),r.push(at(this.track(f,o,.18),this.track(u,b,.18),.26,.64)),r.push(at(this.track(f,6.8,.18),this.track(u,6.8,.18),.26,.64))}}for(let f=Math.ceil(Math.max(t,h)/26)*26;f<Math.min(i,v);f+=26){const u=this.track(f,E==="tunnel"?-5.8:1.95,E==="tunnel"?6.88:-3.45),x=this.signHeading(f);if(E==="tunnel"){for(const p of[-5.8,8.3]){const l=this.track(f,p,6.88);c.push(Tt(l.x,l.y,l.z,.24,.13,3.4,x))}for(const p of[-7.12-1.7*Yt(this.route,f),10.12]){const l=this.track(f,p,3.35);_.push(Tt(l.x,l.y,l.z,.14,6.8,.22,x))}}else f>=h+5&&f<=v-5&&a.push(Tt(u.x,u.y,u.z,2.46,5.5,2,x))}}s.length&&(ct(n,ut,new mt({color:"#524e49"}),s),ct(n,ut,new mt({color:"#252e35"}),_),ct(n,ut,new mt({color:"#f1d3a8"}),c)),r.length&&ct(n,ut,Ye("#7e827e"),r.concat(a))}sign(n,t,i,r,a,c,s,_,h){const v=document.createElement("canvas");v.width=512,v.height=128;const E=v.getContext("2d");E.fillStyle=_,E.fillRect(0,0,512,128),E.fillStyle=h,E.font="bold 76px Arial",E.textAlign="center",E.textBaseline="middle",E.fillText(t,256,69,465);const f=new xa(v);f.colorSpace=yi;const u=new et(new Zn(c,s),new mt({map:f}));u.position.set(i,r,a),n.add(u)}signHeading(n){const{nx:t,nz:i}=this.frame(n);return Math.atan2(-i,t)}makeStation(n,t){const{position:i,name:r,platformLength:a,id:c}=t;if(c==="salak"){const p=this.corridor.position(this.route,46787.1);ju(n,(l,o,b)=>this.track(l,o,b),i,p,a,(l,o,b,T)=>{const S=new pt;S.position.copy(this.track(l,o,b)),S.rotation.y=this.signHeading(l)+(T>0?Math.PI:0),this.sign(S,r,0,0,0,3.25,.76,"#92355c","#fffaf4"),n.add(S)}),this.makeStopSign(n,i);return}const s=c==="sentral"||c==="terminal1"||c==="terminal2",_=Ye(s?"#a6a398":"#8c9185"),h=new mt({color:"#f2d9a2"}),v=Ye("#e4af46"),E=Ye(s?"#354955":c==="bandar"?"#5a7884":c==="putrajaya"?"#808f8d":"#567069"),u=c==="terminal1"||c==="terminal2"?Ye("#9fa6a6"):null,x=Ye("#c0c0a8");for(let p=-a/2;p<a/2;p+=5){const l=i+p,o=Math.min(i+a/2,l+5),b=[{geometry:at(this.track(l,-5.05,.04),this.track(o,-5.05,.04),6.15,.48),mat:_},{geometry:at(this.track(l,-2.09,.294),this.track(o,-2.09,.294),.18,.026),mat:v},{geometry:at(this.track(l,-5.2,4.4),this.track(o,-5.2,4.4),6.6,.29),mat:E}],T=this.inTunnel(l);u&&!T&&Math.abs(p)<a*.41&&(b.push({geometry:at(this.track(l,1.1,8.04),this.track(o,1.1,8.04),18.9,.75),mat:u}),b.push({geometry:at(this.track(l,8.1,3.22),this.track(o,8.1,3.22),.31,7.48),mat:u}),b.push({geometry:at(this.track(l,2.8,7.57),this.track(o,2.8,7.57),.28,.095),mat:h}));for(const{geometry:S,mat:w}of b)st(n,w,S.p.x,S.p.y,S.p.z,S.s.x,S.s.y,S.s.z).quaternion.copy(S.q);if(Math.round((p+a/2)/5)%3===0){const S=this.track(l,-5.27,2.29);st(n,x,S.x,S.y,S.z,.34,4.15,.37);const w=this.track(l,-3.45,4.19);if(st(n,h,w.x,w.y,w.z,.14,.1,2.8).rotation.y=this.signHeading(l),u&&!T&&Math.abs(p)<a*.41){const R=this.track(l,-7.45,3.96);st(n,x,R.x,R.y,R.z,.53,7.35,.55)}}}for(const p of[-a*.35,21]){const l=new pt;l.position.copy(this.track(i+p,-3.35,3.12)),this.sign(l,r,0,0,0,3,.9,"#155851","#fff4ce");for(const o of[-1.12,1.12])st(l,x,o,.8,-.024,.055,.72,.065);l.rotation.y=this.signHeading(i+p),n.add(l)}this.makeStopSign(n,i)}makeStopSign(n,t){if(t<=0)return;const i=new pt;i.position.copy(this.track(t,-1.62)),i.rotation.y=this.signHeading(t),st(i,Ye("#c0c0a8"),0,.9,0,.09,1.8,.09),this.sign(i,"STOP",0,1.8,0,1.04,.5,"#8a3e2d","#fff4da"),n.add(i)}makeCab(){const n=Ye("#172329");st(this.cab,n,0,-1.13,-2.04,4.6,1.36,.14),st(this.cab,n,0,1.05,-2.05,5,.37,.26);for(const i of[-1,1]){const r=st(this.cab,n,i*1.74,.19,-1.98,.18,1.7,.27);r.rotation.z=i*.085}const t=new mt({color:"#1c2729"});this.wiper.position.set(.31,-.52,-1.945),this.wiper.rotation.z=Gn,st(this.wiper,t,0,.31,0,.024,.65,.027),st(this.wiper,t,0,.7,-.013,.038,.58,.023),this.cab.add(this.desk.root,this.wiper)}setSpeedUnit(n){this.desk.setUnit(n)}get benchmarkConfiguration(){const n=this.renderer.domElement;return{quality:this.quality,camera:this.mode,...this.mode==="passenger"&&this.coach!==null?{coach:this.coach+1,seat:this.seat}:{},viewport:[this.host.clientWidth,this.host.clientHeight],buffer:[n.width,n.height]}}get benchmarkRenderer(){const n=this.renderer.getContext(),t=n.getExtension("WEBGL_debug_renderer_info");return String(n.getParameter(t?.UNMASKED_RENDERER_WEBGL??n.RENDERER))}setQuality(n){n!==this.quality&&(this.quality=n,this.lastChunk=Number.NaN,this.applyQuality(),this.resize())}applyQuality(){const{range:n,rainDensity:t}=Ar[this.quality];this.camera.far=n,this.atmosphere.setRenderRange(n,t)}resize(){const{clientWidth:n,clientHeight:t}=this.host;if(!n||!t)return;const i=Math.min(Ms(this.quality,devicePixelRatio),this.renderer.capabilities.maxTextureSize/Math.max(n,t));this.renderer.getPixelRatio()!==i&&this.renderer.setPixelRatio(i),this.camera.aspect=n/t;const r=2*Math.atan((this.mode==="overview"?1.43:this.mode==="passenger"?1.91:1.8)/2.02),a=wt.radToDeg(2*Math.atan(Math.tan(r/2)/this.camera.aspect));this.camera.fov=this.photo?.fov??Math.min(a,this.inCab?62:90),this.mode==="overview"&&!this.photo&&(this.overviewWideFov=this.camera.fov),this.camera.updateProjectionMatrix(),this.renderer.setSize(n,t,!1)}enterPhoto(n){const t=this.inTunnel(n.position),i=this.track(n.position+(t?-26:10),t?2.8:14,t?4.65:7.9);this.photo=new xs(i,this.track(n.position-19,0,1.85)),this.playerTrain.root.visible||(this.doorAmount=n.doors?1:0),this.cab.visible=!1,this.resize()}exitPhoto(){this.photo=null,this.setView(this.mode)}movePhoto(n,t){return this.photo?.move(n,t)??!1}rotatePhoto(n,t){this.photo?.rotate(n,t)}zoomPhoto(n){this.photo&&(this.photo.zoom(n),this.camera.fov=this.photo.fov,this.camera.updateProjectionMatrix())}capturePhoto(n,t){return this.photo?(this.resize(),this.draw(n,t),new Promise((i,r)=>this.renderer.domElement.toBlob(a=>{a?i(a):r(new Error("Could not capture the railway scene"))},"image/png"))):Promise.reject(new Error("Photo mode is inactive"))}toggleView(){const n=this.playerTrain.observation?na:na.slice(0,-1);return this.setView(n[(n.indexOf(this.mode)+1)%n.length])}setView(n){return this.mode=n==="passenger"&&!this.playerTrain.observation?"cab":n,this.cab.visible=this.mode==="cab",this.resize(),this.mode}nextSeat(){return this.seat=hi[(hi.indexOf(this.seat)+1)%hi.length],this.seat}get currentSeat(){return this.seat}get currentCoach(){return this.coach}setPassengerCoach(n){return this.passengerCoaches.includes(n)&&(this.coach=n),this.coach}get inspectionName(){return this.lastInspection}get inCab(){return this.mode==="cab"}get insideTrain(){return this.inCab||this.mode==="passenger"}get listeningPosition(){return this.inCab?"cab":this.insideTrain?"passenger":"outside"}inTunnel(n,t=0){return this.structures.some(([i,r,a])=>a==="tunnel"&&n>=i-t&&n<r+t)}weatherExposed(n){if(this.photo&&this.photo.position.y>this.frame(n).y+9)return!0;const{carLength:t,carPitch:i}=this.playerTrain.layout,r=this.mode==="chase"?26:this.mode==="passenger"&&this.coach!==null?t/2+this.coach*i:0,a=n-r;return this.mode==="overview"||!this.inTunnel(a)}drawOverview(n){const t=np(this.route.stations,n);if(this.lastInspection=t?.name??null,t){const a=t.position+t.platformLength/2;this.rig.position.copy(this.track(a+16,2,5.1))}else{const a=this.inTunnel(n)||this.inTunnel(n+23);this.rig.position.copy(this.track(n+(a?16:23),a?3:7.1,a?4.6:8.8))}const{carLength:i}=this.playerTrain.layout;this.playerTrain.cars[0].localToWorld(this.aim.set(0,1.8,-i/2));const r=t?ip(this.rig.position.distanceTo(this.aim),this.overviewWideFov):this.overviewWideFov;Math.abs(this.camera.fov-r)>.08&&(this.camera.fov=r,this.camera.updateProjectionMatrix()),this.camera.rotation.set(0,0,0),this.rig.lookAt(this.aim.multiplyScalar(-1).addScaledVector(this.rig.position,2))}placeTrain(n,t,i){const r=a=>t.direction===-1?As:i?si(i,a):0;this.trainPlacement.place(n,t.front,t.direction,a=>this.track(a,r(a),.13))}draw(n,t){const{position:i,speed:r}=n,a=n.traffic?.siding??null;this.siding!==a&&(this.siding=a,this.lastChunk=Number.NaN,this.clearChunks());const c=Math.round(t.wet*32)/32;if(c!==this.wetness){this.wetness=c;for(const f of this.chunks.values())for(const u of this.chunkSurfaces.get(f)??[])Zr(u,c)}this.updateChunks(i),this.switchBlades&&a&&this.switchBlades.position.copy(this.track(a.from+2.8,n.traffic?.turnout==="diverging"?-.19:-.04,.125));for(const f of this.trafficModels.values())for(const u of f)u.root.visible=!1;for(const f of n.traffic?.trains??[]){if(Math.abs(f.front-i)>1450)continue;const u=f.service??f.id,x=this.trafficModels.get(u)??[];let p=x.find(l=>!l.root.visible);!p&&f.service&&(p=this.models.createServiceTrain?.(f.service),p&&(x.push(p),this.trafficModels.set(u,x),this.scene.add(p.root))),p&&(p.root.visible=!0,this.placeTrain(p,f,f.id==="preceding"?this.siding:null))}if(this.playerTrain.root.visible=!!this.photo||this.mode==="chase"||this.mode==="overview"||this.mode==="passenger",this.playerTrain.root.visible){this.playerTrain.updatePassengerDisplay&&this.playerTrain.updatePassengerDisplay($u(this.route,n)),this.placeTrain(this.playerTrain,{front:i,direction:1},null);const f=performance.now(),u=this.photo?0:Math.min(.12,(f-(this.lastDraw||f))/850);this.doorAmount=wt.clamp(this.doorAmount+(n.doors?u:-u),0,1),this.playerTrain.animateDoors(this.doorAmount),this.lastDraw=f}const s={danger:"#ff313a",caution:"#ffcd50",clear:"#64ff9b"};for(const[f,u]of this.signalHeads){const x=Ts(this.route.signals,f,n.signals.restrictive);if(u.aspect!==x){for(const p of["danger","caution","clear"])u.lenses[p].color.set(p===x?s[p]:"#252a29");u.aspect=x}}if(this.photo){const{position:f,pitch:u,yaw:x}=this.photo;this.rig.position.set(f.x,f.y,f.z),this.rig.rotation.set(u,x,0,"YXZ"),this.camera.rotation.set(0,0,0)}else if(this.mode==="overview")this.drawOverview(i);else if(this.mode==="passenger"&&this.playerTrain.observation&&this.coach!==null){this.lastInspection=null;const f=this.playerTrain.observation,u=this.playerTrain.cars[this.coach],{eye:x,target:p}=f.seats[this.seat];this.rig.position.copy(u.localToWorld(this.rig.position.set(...x))),u.localToWorld(this.aim.set(...p)),this.camera.rotation.set(0,0,0),this.rig.lookAt(this.aim.multiplyScalar(-1).addScaledVector(this.rig.position,2))}else if(this.mode==="chase"){this.lastInspection=null;const f=this.inTunnel(i,26),u=this.route.stations.some(x=>Math.abs(x.position-i)<170);this.rig.position.copy(this.track(i-26,3.3,f||u?4.9:7.5)),this.aim.copy(this.track(i+5,0,2.45)),this.camera.rotation.x=0,this.rig.lookAt(this.aim.multiplyScalar(-1).addScaledVector(this.rig.position,2))}else{this.lastInspection=null;const f=Math.sin(i*.67)*Math.min(r/27,1)*.014;this.rig.position.copy(this.track(i,.09,(this.mode==="cab"?3.18:2.78)+f)),this.camera.rotation.x=-.027,this.rig.rotation.set(0,this.signHeading(i),Math.sin(i*.054)*Math.min(r/30,1)*.003)}const _=!this.weatherExposed(i);this.atmosphere.sky.position.copy(this.rig.position),this.wiper.rotation.z=this.atmosphere.update(t,r,_,!this.photo&&this.mode==="cab"),this.cab.visible&&this.desk.update(n);const v=this.atmosphere.headlight;v.position.copy(this.track(i+.68,0,1.17));const E=this.frame(i);v.target.position.set(v.position.x+E.nz*55,v.position.y-.8,v.position.z-E.nx*55),this.renderer.render(this.scene,this.camera)}clearChunks(){for(const n of this.chunks.values())this.scene.remove(n),this.disposeMeshes(n);this.chunks.clear(),this.signalHeads.clear(),this.switchBlades=null}dispose(){this.observer.disconnect(),this.disposeMeshes(this.scene),this.signalHeads.clear(),this.renderer.dispose(),this.renderer.domElement.remove()}disposeMeshes(n){const t=new Set,i=new Set;n.traverse(r=>{if(!(!(r instanceof et)&&!(r instanceof Di))){t.add(r.geometry);for(const a of Array.isArray(r.material)?r.material:[r.material])i.add(a);r instanceof Ni&&r.dispose()}});for(const r of t)r!==ut&&r!==ia&&r!==Ei&&r!==Rn&&r.dispose();for(const r of i)r instanceof mt&&r.map?.dispose(),r.dispose()}}export{lp as RailwayView};
