import{c as Ta,N as zt,S as si,C as pe,F as Or,V as Ie,R as Aa,a as Tt,w as Jn,M as Sn,W as mo,b as En,d as ct,L as bn,H as ci,U as ln,D as vt,B as Ct,e as Ln,f as li,p as Ra,E as ba,g as pt,P as yn,A as wa,h as mi,i as Gt,j as ni,k as eo,l as Dn,m as Un,n as Fr,o as Ca,q as pn,r as ii,s as ya,t as Pa,u as An,O as La,v as Da,x as Ua,y as Ia,z as Na,G as Oa,I as Fa,J as Ba,K as Ha,Q as Ga,T as ka,X as Va,Y as za,Z as Wa,_ as Xa,$ as qa,a0 as Ya,a1 as Ka,a2 as _i,a3 as mn,a4 as Hn,a5 as Za,a6 as Pn,a7 as $a,a8 as Qa,a9 as Ja,aa as ja,ab as Br,ac as es,ad as ts,ae as ns,af as is,ag as Xe,ah as os,ai as rs,aj as as,ak as Ft,al as Ut,am as vn,an as Ke,ao as Hr,ap as an,aq as Ht,ar as oi,as as Gr,at as kr,au as On,av as ss,aw as cs,ax as ls,ay as Vr,az as nn,aA as fs,aB as ds,aC as us,aD as zr,aE as ps,aF as Wr,aG as Xr,aH as gi,aI as vi,aJ as Si,aK as Ei,aL as tt,aM as _o,aN as go,aO as vo,aP as So,aQ as Eo,aR as Mo,aS as xo,aT as To,aU as Ao,aV as Ro,aW as bo,aX as wo,aY as Co,aZ as yo,a_ as Po,a$ as Lo,b0 as Do,b1 as Uo,b2 as Io,b3 as No,b4 as Oo,b5 as Mi,b6 as Fo,b7 as Bo,b8 as hs,b9 as Ho,ba as Go,bb as ko,bc as Fi,bd as Bi,be as Hi,bf as Gi,bg as ki,bh as Vi,bi as zi,bj as ms,bk as Vo,bl as _s,bm as jn,bn as gs,bo as zo,bp as Wo,bq as Xo,br as Wi,bs as Xi,bt as vs,bu as qr,bv as Ss,bw as fi,bx as Es,by as Ms,bz as Yr,bA as Xt,bB as qo,bC as Kr,bD as Zr,bE as Yo,bF as $r,bG as In,bH as Mn,bI as xs,bJ as mt,bK as Ts,bL as As,bM as Rs,bN as Ko,bO as xt,bP as bs,bQ as ws,bR as Cs,bS as ys,bT as Ps,bU as Qr,bV as Ls,bW as Ds,bX as Us,bY as Is,bZ as Ns,b_ as Os,b$ as Fs,c0 as Bs,c1 as Hs,c2 as Gs,c3 as ks,c4 as Vs,c5 as zs,c6 as Ws,c7 as Xs,c8 as qs,c9 as Jr,ca as _t,cb as Ys,cc as to,cd as Ks,ce as wt,cf as yt,cg as no,ch as jr,ci as lt,cj as Zs,ck as $s,cl as io,cm as ea,cn as oo,co as Qs,cp as Js,cq as js,cr as ec}from"./three.core-DiTVfkDq.js";import{o as gt,s as tc,a as st,p as on,l as di,b as nc,c as ic,d as _n,e as qi,f as oc,g as rc,h as ac,i as Gn,t as sc,j as cc,k as lc,m as fc,q as Zo,n as xi,r as $o,u as dc,P as Qo,v as uc}from"./index-Dw26ggkU.js";import{i as ri,r as ai,a as pc,o as kn,b as hc}from"./corridor-DiwgfviE.js";function ta(){let e=null,n=!1,t=null,i=null;function o(r,a){t(r,a),i=e.requestAnimationFrame(o)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(o),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function mc(e){const n=new WeakMap;function t(s,u){const d=s.array,_=s.usage,g=d.byteLength,f=e.createBuffer();e.bindBuffer(u,f),e.bufferData(u,d,_),s.onUploadCallback();let m;if(d instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=e.HALF_FLOAT;else if(d instanceof Uint16Array)s.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=e.SHORT;else if(d instanceof Uint32Array)m=e.UNSIGNED_INT;else if(d instanceof Int32Array)m=e.INT;else if(d instanceof Int8Array)m=e.BYTE;else if(d instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:s.version,size:g}}function i(s,u,d){const _=u.array,g=u.updateRanges;if(e.bindBuffer(d,s),g.length===0)e.bufferSubData(d,0,_);else{g.sort((m,x)=>m.start-x.start);let f=0;for(let m=1;m<g.length;m++){const x=g[f],p=g[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,g[f]=p)}g.length=f+1;for(let m=0,x=g.length;m<x;m++){const p=g[m];e.bufferSubData(d,p.start*_.BYTES_PER_ELEMENT,_,p.start,p.count)}u.clearUpdateRanges()}u.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const u=n.get(s);u&&(e.deleteBuffer(u.buffer),n.delete(s))}function a(s,u){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const _=n.get(s);(!_||_.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const d=n.get(s);if(d===void 0)n.set(s,t(s,u));else if(d.version<s.version){if(d.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,s,u),d.version=s.version}}return{get:o,remove:r,update:a}}var _c=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gc=`#ifdef USE_ALPHAHASH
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
#endif`,vc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ec=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xc=`#ifdef USE_AOMAP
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
#endif`,Tc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ac=`#ifdef USE_BATCHING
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
#endif`,Rc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yc=`#ifdef USE_IRIDESCENCE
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
#endif`,Pc=`#ifdef USE_BUMPMAP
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
#endif`,Lc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ic=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Oc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hc=`#define PI 3.141592653589793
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
} // validated`,Gc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kc=`vec3 transformedNormal = objectNormal;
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
#endif`,Vc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kc=`#ifdef USE_ENVMAP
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
#endif`,Zc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$c=`#ifdef USE_ENVMAP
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
#endif`,Qc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jc=`#ifdef USE_ENVMAP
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
#endif`,jc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,el=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,il=`#ifdef USE_GRADIENTMAP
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
}`,ol=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,al=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sl=`uniform bool receiveShadow;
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
#endif`,cl=`#ifdef USE_ENVMAP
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
#endif`,ll=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ul=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pl=`PhysicalMaterial material;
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
#endif`,hl=`struct PhysicalMaterial {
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
}`,ml=`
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
#endif`,_l=`#if defined( RE_IndirectDiffuse )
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
#endif`,gl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,El=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ml=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Al=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rl=`#if defined( USE_POINTS_UV )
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
#endif`,bl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ll=`#ifdef USE_MORPHTARGETS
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
#endif`,Dl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ul=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Il=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ol=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bl=`#ifdef USE_NORMALMAP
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
#endif`,Hl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ql=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$l=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ql=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ef=`float getShadowMask() {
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
}`,tf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ff=`#ifdef USE_TRANSMISSION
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
#endif`,df=`#ifdef USE_TRANSMISSION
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _f=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gf=`uniform sampler2D t2D;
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xf=`#include <common>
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
}`,Tf=`#if DEPTH_PACKING == 3200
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
}`,Af=`#define DISTANCE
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
}`,Rf=`#define DISTANCE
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`uniform float scale;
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
}`,yf=`uniform vec3 diffuse;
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
}`,Pf=`#include <common>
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
}`,Lf=`uniform vec3 diffuse;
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
}`,Df=`#define LAMBERT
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
}`,Uf=`#define LAMBERT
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
}`,If=`#define MATCAP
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
}`,Nf=`#define MATCAP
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
}`,Of=`#define NORMAL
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
}`,Ff=`#define NORMAL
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
}`,Bf=`#define PHONG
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
}`,Hf=`#define PHONG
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
}`,Gf=`#define STANDARD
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
}`,kf=`#define STANDARD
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
}`,Vf=`#define TOON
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
}`,zf=`#define TOON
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
}`,Wf=`uniform float size;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,Yf=`uniform vec3 color;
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
}`,Kf=`uniform float rotation;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:_c,alphahash_pars_fragment:gc,alphamap_fragment:vc,alphamap_pars_fragment:Sc,alphatest_fragment:Ec,alphatest_pars_fragment:Mc,aomap_fragment:xc,aomap_pars_fragment:Tc,batching_pars_vertex:Ac,batching_vertex:Rc,begin_vertex:bc,beginnormal_vertex:wc,bsdfs:Cc,iridescence_fragment:yc,bumpmap_pars_fragment:Pc,clipping_planes_fragment:Lc,clipping_planes_pars_fragment:Dc,clipping_planes_pars_vertex:Uc,clipping_planes_vertex:Ic,color_fragment:Nc,color_pars_fragment:Oc,color_pars_vertex:Fc,color_vertex:Bc,common:Hc,cube_uv_reflection_fragment:Gc,defaultnormal_vertex:kc,displacementmap_pars_vertex:Vc,displacementmap_vertex:zc,emissivemap_fragment:Wc,emissivemap_pars_fragment:Xc,colorspace_fragment:qc,colorspace_pars_fragment:Yc,envmap_fragment:Kc,envmap_common_pars_fragment:Zc,envmap_pars_fragment:$c,envmap_pars_vertex:Qc,envmap_physical_pars_fragment:cl,envmap_vertex:Jc,fog_vertex:jc,fog_pars_vertex:el,fog_fragment:tl,fog_pars_fragment:nl,gradientmap_pars_fragment:il,lightmap_pars_fragment:ol,lights_lambert_fragment:rl,lights_lambert_pars_fragment:al,lights_pars_begin:sl,lights_toon_fragment:ll,lights_toon_pars_fragment:fl,lights_phong_fragment:dl,lights_phong_pars_fragment:ul,lights_physical_fragment:pl,lights_physical_pars_fragment:hl,lights_fragment_begin:ml,lights_fragment_maps:_l,lights_fragment_end:gl,logdepthbuf_fragment:vl,logdepthbuf_pars_fragment:Sl,logdepthbuf_pars_vertex:El,logdepthbuf_vertex:Ml,map_fragment:xl,map_pars_fragment:Tl,map_particle_fragment:Al,map_particle_pars_fragment:Rl,metalnessmap_fragment:bl,metalnessmap_pars_fragment:wl,morphinstance_vertex:Cl,morphcolor_vertex:yl,morphnormal_vertex:Pl,morphtarget_pars_vertex:Ll,morphtarget_vertex:Dl,normal_fragment_begin:Ul,normal_fragment_maps:Il,normal_pars_fragment:Nl,normal_pars_vertex:Ol,normal_vertex:Fl,normalmap_pars_fragment:Bl,clearcoat_normal_fragment_begin:Hl,clearcoat_normal_fragment_maps:Gl,clearcoat_pars_fragment:kl,iridescence_pars_fragment:Vl,opaque_fragment:zl,packing:Wl,premultiplied_alpha_fragment:Xl,project_vertex:ql,dithering_fragment:Yl,dithering_pars_fragment:Kl,roughnessmap_fragment:Zl,roughnessmap_pars_fragment:$l,shadowmap_pars_fragment:Ql,shadowmap_pars_vertex:Jl,shadowmap_vertex:jl,shadowmask_pars_fragment:ef,skinbase_vertex:tf,skinning_pars_vertex:nf,skinning_vertex:of,skinnormal_vertex:rf,specularmap_fragment:af,specularmap_pars_fragment:sf,tonemapping_fragment:cf,tonemapping_pars_fragment:lf,transmission_fragment:ff,transmission_pars_fragment:df,uv_pars_fragment:uf,uv_pars_vertex:pf,uv_vertex:hf,worldpos_vertex:mf,background_vert:_f,background_frag:gf,backgroundCube_vert:vf,backgroundCube_frag:Sf,cube_vert:Ef,cube_frag:Mf,depth_vert:xf,depth_frag:Tf,distanceRGBA_vert:Af,distanceRGBA_frag:Rf,equirect_vert:bf,equirect_frag:wf,linedashed_vert:Cf,linedashed_frag:yf,meshbasic_vert:Pf,meshbasic_frag:Lf,meshlambert_vert:Df,meshlambert_frag:Uf,meshmatcap_vert:If,meshmatcap_frag:Nf,meshnormal_vert:Of,meshnormal_frag:Ff,meshphong_vert:Bf,meshphong_frag:Hf,meshphysical_vert:Gf,meshphysical_frag:kf,meshtoon_vert:Vf,meshtoon_frag:zf,points_vert:Wf,points_frag:Xf,shadow_vert:qf,shadow_frag:Yf,sprite_vert:Kf,sprite_frag:Zf},de={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Ot={basic:{uniforms:xt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:xt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new pe(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:xt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:xt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:xt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new pe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:xt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:xt([de.points,de.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:xt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:xt([de.common,de.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:xt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:xt([de.sprite,de.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:xt([de.common,de.displacementmap,{referencePosition:{value:new Ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:xt([de.lights,de.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Ot.physical={uniforms:xt([Ot.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Vn={r:0,b:0,g:0},Kt=new Kr,$f=new Sn;function Qf(e,n,t,i,o,r,a){const s=new pe(0);let u=r===!0?0:1,d,_,g=null,f=0,m=null;function x(E){let h=E.isScene===!0?E.background:null;return h&&h.isTexture&&(h=(E.backgroundBlurriness>0?t:n).get(h)),h}function p(E){let h=!1;const R=x(E);R===null?c(s,u):R&&R.isColor&&(c(R,1),h=!0);const T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||h)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function l(E,h){const R=x(h);R&&(R.isCubeTexture||R.mapping===fi)?(_===void 0&&(_=new Ke(new Xt(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:qo(Ot.backgroundCube.uniforms),vertexShader:Ot.backgroundCube.vertexShader,fragmentShader:Ot.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(T,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(_)),Kt.copy(h.backgroundRotation),Kt.x*=-1,Kt.y*=-1,Kt.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Kt.y*=-1,Kt.z*=-1),_.material.uniforms.envMap.value=R,_.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4($f.makeRotationFromEuler(Kt)),_.material.toneMapped=ct.getTransfer(R.colorSpace)!==tt,(g!==R||f!==R.version||m!==e.toneMapping)&&(_.material.needsUpdate=!0,g=R,f=R.version,m=e.toneMapping),_.layers.enableAll(),E.unshift(_,_.geometry,_.material,0,0,null)):R&&R.isTexture&&(d===void 0&&(d=new Ke(new On(2,2),new Ft({name:"BackgroundMaterial",uniforms:qo(Ot.background.uniforms),vertexShader:Ot.background.vertexShader,fragmentShader:Ot.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=R,d.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,d.material.toneMapped=ct.getTransfer(R.colorSpace)!==tt,R.matrixAutoUpdate===!0&&R.updateMatrix(),d.material.uniforms.uvTransform.value.copy(R.matrix),(g!==R||f!==R.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,g=R,f=R.version,m=e.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null))}function c(E,h){E.getRGB(Vn,Yr(e)),i.buffers.color.setClear(Vn.r,Vn.g,Vn.b,h,a)}function b(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return s},setClearColor:function(E,h=1){s.set(E),u=h,c(s,u)},getClearAlpha:function(){return u},setClearAlpha:function(E){u=E,c(s,u)},render:p,addToRenderList:l,dispose:b}}function Jf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=f(null);let r=o,a=!1;function s(S,y,I,z,B){let W=!1;const F=g(z,I,y);r!==F&&(r=F,d(r.object)),W=m(S,z,I,B),W&&x(S,z,I,B),B!==null&&n.update(B,e.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,h(S,y,I,z),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(B).buffer))}function u(){return e.createVertexArray()}function d(S){return e.bindVertexArray(S)}function _(S){return e.deleteVertexArray(S)}function g(S,y,I){const z=I.wireframe===!0;let B=i[S.id];B===void 0&&(B={},i[S.id]=B);let W=B[y.id];W===void 0&&(W={},B[y.id]=W);let F=W[z];return F===void 0&&(F=f(u()),W[z]=F),F}function f(S){const y=[],I=[],z=[];for(let B=0;B<t;B++)y[B]=0,I[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:I,attributeDivisors:z,object:S,attributes:{},index:null}}function m(S,y,I,z){const B=r.attributes,W=y.attributes;let F=0;const Z=I.getAttributes();for(const U in Z)if(Z[U].location>=0){const $=B[U];let ee=W[U];if(ee===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor)),$===void 0||$.attribute!==ee||ee&&$.data!==ee.data)return!0;F++}return r.attributesNum!==F||r.index!==z}function x(S,y,I,z){const B={},W=y.attributes;let F=0;const Z=I.getAttributes();for(const U in Z)if(Z[U].location>=0){let $=W[U];$===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&($=S.instanceColor));const ee={};ee.attribute=$,$&&$.data&&(ee.data=$.data),B[U]=ee,F++}r.attributes=B,r.attributesNum=F,r.index=z}function p(){const S=r.newAttributes;for(let y=0,I=S.length;y<I;y++)S[y]=0}function l(S){c(S,0)}function c(S,y){const I=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;I[S]=1,z[S]===0&&(e.enableVertexAttribArray(S),z[S]=1),B[S]!==y&&(e.vertexAttribDivisor(S,y),B[S]=y)}function b(){const S=r.newAttributes,y=r.enabledAttributes;for(let I=0,z=y.length;I<z;I++)y[I]!==S[I]&&(e.disableVertexAttribArray(I),y[I]=0)}function E(S,y,I,z,B,W,F){F===!0?e.vertexAttribIPointer(S,y,I,B,W):e.vertexAttribPointer(S,y,I,z,B,W)}function h(S,y,I,z){p();const B=z.attributes,W=I.getAttributes(),F=y.defaultAttributeValues;for(const Z in W){const U=W[Z];if(U.location>=0){let J=B[Z];if(J===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),J!==void 0){const $=J.normalized,ee=J.itemSize,ge=n.get(J);if(ge===void 0)continue;const ve=ge.buffer,ne=ge.type,G=ge.bytesPerElement,Y=ne===e.INT||ne===e.UNSIGNED_INT||J.gpuType===Vr;if(J.isInterleavedBufferAttribute){const Q=J.data,le=Q.stride,te=J.offset;if(Q.isInstancedInterleavedBuffer){for(let fe=0;fe<U.locationSize;fe++)c(U.location+fe,Q.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<U.locationSize;fe++)l(U.location+fe);e.bindBuffer(e.ARRAY_BUFFER,ve);for(let fe=0;fe<U.locationSize;fe++)E(U.location+fe,ee/U.locationSize,ne,$,le*G,(te+ee/U.locationSize*fe)*G,Y)}else{if(J.isInstancedBufferAttribute){for(let Q=0;Q<U.locationSize;Q++)c(U.location+Q,J.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Q=0;Q<U.locationSize;Q++)l(U.location+Q);e.bindBuffer(e.ARRAY_BUFFER,ve);for(let Q=0;Q<U.locationSize;Q++)E(U.location+Q,ee/U.locationSize,ne,$,ee*G,ee/U.locationSize*Q*G,Y)}}else if(F!==void 0){const $=F[Z];if($!==void 0)switch($.length){case 2:e.vertexAttrib2fv(U.location,$);break;case 3:e.vertexAttrib3fv(U.location,$);break;case 4:e.vertexAttrib4fv(U.location,$);break;default:e.vertexAttrib1fv(U.location,$)}}}}b()}function R(){L();for(const S in i){const y=i[S];for(const I in y){const z=y[I];for(const B in z)_(z[B].object),delete z[B];delete y[I]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const y=i[S.id];for(const I in y){const z=y[I];for(const B in z)_(z[B].object),delete z[B];delete y[I]}delete i[S.id]}function w(S){for(const y in i){const I=i[y];if(I[S.id]===void 0)continue;const z=I[S.id];for(const B in z)_(z[B].object),delete z[B];delete I[S.id]}}function L(){A(),a=!0,r!==o&&(r=o,d(r.object))}function A(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:L,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:p,enableAttribute:l,disableUnusedAttributes:b}}function jf(e,n,t){let i;function o(d){i=d}function r(d,_){e.drawArrays(i,d,_),t.update(_,i,1)}function a(d,_,g){g!==0&&(e.drawArraysInstanced(i,d,_,g),t.update(_,i,g))}function s(d,_,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,_,0,g);let m=0;for(let x=0;x<g;x++)m+=_[x];t.update(m,i,1)}function u(d,_,g,f){if(g===0)return;const m=n.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<d.length;x++)a(d[x],_[x],f[x]);else{m.multiDrawArraysInstancedWEBGL(i,d,0,_,0,f,0,g);let x=0;for(let p=0;p<g;p++)x+=_[p]*f[p];t.update(x,i,1)}}this.setMode=o,this.render=r,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=u}function ed(e,n,t,i){let o;function r(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){const w=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(w){return!(w!==Gt&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(w){const L=w===ci&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(w!==ln&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==nn&&!L)}function u(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const _=u(d);_!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",_,"instead."),d=_);const g=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),h=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,T=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:s,precision:d,logarithmicDepthBuffer:g,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:p,maxCubemapSize:l,maxAttributes:c,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:h,vertexTextures:R,maxSamples:T}}function td(e){const n=this;let t=null,i=0,o=!1,r=!1;const a=new is,s=new Xe,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){const m=g.length!==0||f||i!==0||o;return o=f,i=g.length,m},this.beginShadows=function(){r=!0,_(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,f){t=_(g,f,0)},this.setState=function(g,f,m){const x=g.clippingPlanes,p=g.clipIntersection,l=g.clipShadows,c=e.get(g);if(!o||x===null||x.length===0||r&&!l)r?_(null):d();else{const b=r?0:i,E=b*4;let h=c.clippingState||null;u.value=h,h=_(x,f,E,m);for(let R=0;R!==E;++R)h[R]=t[R];c.clippingState=h,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=b}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function _(g,f,m,x){const p=g!==null?g.length:0;let l=null;if(p!==0){if(l=u.value,x!==!0||l===null){const c=m+p*4,b=f.matrixWorldInverse;s.getNormalMatrix(b),(l===null||l.length<c)&&(l=new Float32Array(c));for(let E=0,h=m;E!==p;++E,h+=4)a.copy(g[E]).applyMatrix4(b,s),a.normal.toArray(l,h),l[h+3]=a.constant}u.value=l,u.needsUpdate=!0}return n.numPlanes=p,n.numIntersection=0,l}}function nd(e){let n=new WeakMap;function t(a,s){return s===Wi?a.mapping=In:s===Xi&&(a.mapping=Mn),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===Wi||s===Xi)if(n.has(a)){const u=n.get(a).texture;return t(u,a.mapping)}else{const u=a.image;if(u&&u.height>0){const d=new vs(u.height);return d.fromEquirectangularTexture(e,a),n.set(a,d),a.addEventListener("dispose",o),t(d.texture,a.mapping)}else return null}}return a}function o(a){const s=a.target;s.removeEventListener("dispose",o);const u=n.get(s);u!==void 0&&(n.delete(s),u.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const gn=4,Jo=[.125,.215,.35,.446,.526,.582],tn=20,Ti=new xs,jo=new pe;let Ai=null,Ri=0,bi=0,wi=!1;const en=(1+Math.sqrt(5))/2,dn=1/en,er=[new Ie(-en,dn,0),new Ie(en,dn,0),new Ie(-dn,0,en),new Ie(dn,0,en),new Ie(0,en,-dn),new Ie(0,en,dn),new Ie(-1,1,-1),new Ie(1,1,-1),new Ie(-1,1,1),new Ie(1,1,1)],id=new Ie;class tr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,o=100,r={}){const{size:a=256,position:s=id}=r;Ai=this._renderer.getRenderTarget(),Ri=this._renderer.getActiveCubeFace(),bi=this._renderer.getActiveMipmapLevel(),wi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(n,i,o,u,s),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=or(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ir(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Ai,Ri,bi),this._renderer.xr.enabled=wi,n.scissorTest=!1,zn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===In||n.mapping===Mn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Ai=this._renderer.getRenderTarget(),Ri=this._renderer.getActiveCubeFace(),bi=this._renderer.getActiveMipmapLevel(),wi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:ci,format:Gt,colorSpace:li,depthBuffer:!1},o=nr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nr(n,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=od(r)),this._blurMaterial=rd(r,n,t)}return o}_compileMaterial(n){const t=new Ke(this._lodPlanes[0],n);this._renderer.compile(t,Ti)}_sceneToCubeUV(n,t,i,o,r){const u=new yn(90,1,t,i),d=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,f=g.autoClear,m=g.toneMapping;g.getClearColor(jo),g.toneMapping=zt,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(o),g.clearDepth(),g.setRenderTarget(null));const p=new mt({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),l=new Ke(new Xt,p);let c=!1;const b=n.background;b?b.isColor&&(p.color.copy(b),n.background=null,c=!0):(p.color.copy(jo),c=!0);for(let E=0;E<6;E++){const h=E%3;h===0?(u.up.set(0,d[E],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x+_[E],r.y,r.z)):h===1?(u.up.set(0,0,d[E]),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y+_[E],r.z)):(u.up.set(0,d[E],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y,r.z+_[E]));const R=this._cubeSize;zn(o,h*R,E>2?R:0,R,R),g.setRenderTarget(o),c&&g.render(l,u),g.render(n,u)}l.geometry.dispose(),l.material.dispose(),g.toneMapping=m,g.autoClear=f,n.background=b}_textureToCubeUV(n,t){const i=this._renderer,o=n.mapping===In||n.mapping===Mn;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=or()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ir());const r=o?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=n;const u=this._cubeSize;zn(t,0,0,3*u,2*u),i.setRenderTarget(t),i.render(a,Ti)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=er[(o-r-1)%er.length];this._blur(n,r-1,r,a,s)}t.autoClear=i}_blur(n,t,i,o,r){const a=this._pingPongRenderTarget;this._halfBlur(n,a,t,i,o,"latitudinal",r),this._halfBlur(a,n,i,i,o,"longitudinal",r)}_halfBlur(n,t,i,o,r,a,s){const u=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new Ke(this._lodPlanes[o],d),f=d.uniforms,m=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*tn-1),p=r/x,l=isFinite(r)?1+Math.floor(_*p):tn;l>tn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${l} samples when the maximum is set to ${tn}`);const c=[];let b=0;for(let w=0;w<tn;++w){const L=w/p,A=Math.exp(-L*L/2);c.push(A),w===0?b+=A:w<l&&(b+=2*A)}for(let w=0;w<c.length;w++)c[w]=c[w]/b;f.envMap.value=n.texture,f.samples.value=l,f.weights.value=c,f.latitudinal.value=a==="latitudinal",s&&(f.poleAxis.value=s);const{_lodMax:E}=this;f.dTheta.value=x,f.mipInt.value=E-i;const h=this._sizeLods[o],R=3*h*(o>E-gn?o-E+gn:0),T=4*(this._cubeSize-h);zn(t,R,T,3*h,2*h),u.setRenderTarget(t),u.render(g,Ti)}}function od(e){const n=[],t=[],i=[];let o=e;const r=e-gn+1+Jo.length;for(let a=0;a<r;a++){const s=Math.pow(2,o);t.push(s);let u=1/s;a>e-gn?u=Jo[a-e+gn-1]:a===0&&(u=0),i.push(u);const d=1/(s-2),_=-d,g=1+d,f=[_,_,g,_,g,g,_,_,g,g,_,g],m=6,x=6,p=3,l=2,c=1,b=new Float32Array(p*x*m),E=new Float32Array(l*x*m),h=new Float32Array(c*x*m);for(let T=0;T<m;T++){const w=T%3*2/3-1,L=T>2?0:-1,A=[w,L,0,w+2/3,L,0,w+2/3,L+1,0,w,L,0,w+2/3,L+1,0,w,L+1,0];b.set(A,p*x*T),E.set(f,l*x*T);const S=[T,T,T,T,T,T];h.set(S,c*x*T)}const R=new Ut;R.setAttribute("position",new vn(b,p)),R.setAttribute("uv",new vn(E,l)),R.setAttribute("faceIndex",new vn(h,c)),n.push(R),o>gn&&o--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function nr(e,n,t){const i=new En(e,n,t);return i.texture.mapping=fi,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zn(e,n,t,i,o){e.viewport.set(n,t,i,o),e.scissor.set(n,t,i,o)}function rd(e,n,t){const i=new Float32Array(tn),o=new Ie(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:tn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:ro(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function ir(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ro(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function or(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:an,depthTest:!1,depthWrite:!1})}function ro(){return`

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
	`}function ad(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const u=s.mapping,d=u===Wi||u===Xi,_=u===In||u===Mn;if(d||_){let g=n.get(s);const f=g!==void 0?g.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==f)return t===null&&(t=new tr(e)),g=d?t.fromEquirectangular(s,g):t.fromCubemap(s,g),g.texture.pmremVersion=s.pmremVersion,n.set(s,g),g.texture;if(g!==void 0)return g.texture;{const m=s.image;return d&&m&&m.height>0||_&&m&&o(m)?(t===null&&(t=new tr(e)),g=d?t.fromEquirectangular(s):t.fromCubemap(s),g.texture.pmremVersion=s.pmremVersion,n.set(s,g),s.addEventListener("dispose",r),g.texture):null}}}return s}function o(s){let u=0;const d=6;for(let _=0;_<d;_++)s[_]!==void 0&&u++;return u===d}function r(s){const u=s.target;u.removeEventListener("dispose",r);const d=n.get(u);d!==void 0&&(n.delete(u),d.dispose())}function a(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function sd(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return n[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Jn("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function cd(e,n,t,i){const o={},r=new WeakMap;function a(g){const f=g.target;f.index!==null&&n.remove(f.index);for(const x in f.attributes)n.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete o[f.id];const m=r.get(f);m&&(n.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function s(g,f){return o[f.id]===!0||(f.addEventListener("dispose",a),o[f.id]=!0,t.memory.geometries++),f}function u(g){const f=g.attributes;for(const m in f)n.update(f[m],e.ARRAY_BUFFER)}function d(g){const f=[],m=g.index,x=g.attributes.position;let p=0;if(m!==null){const b=m.array;p=m.version;for(let E=0,h=b.length;E<h;E+=3){const R=b[E+0],T=b[E+1],w=b[E+2];f.push(R,T,T,w,w,R)}}else if(x!==void 0){const b=x.array;p=x.version;for(let E=0,h=b.length/3-1;E<h;E+=3){const R=E+0,T=E+1,w=E+2;f.push(R,T,T,w,w,R)}}else return;const l=new(Rs(f)?Ts:As)(f,1);l.version=p;const c=r.get(g);c&&n.remove(c),r.set(g,l)}function _(g){const f=r.get(g);if(f){const m=g.index;m!==null&&f.version<m.version&&d(g)}else d(g);return r.get(g)}return{get:s,update:u,getWireframeAttribute:_}}function ld(e,n,t){let i;function o(f){i=f}let r,a;function s(f){r=f.type,a=f.bytesPerElement}function u(f,m){e.drawElements(i,m,r,f*a),t.update(m,i,1)}function d(f,m,x){x!==0&&(e.drawElementsInstanced(i,m,r,f*a,x),t.update(m,i,x))}function _(f,m,x){if(x===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,x);let l=0;for(let c=0;c<x;c++)l+=m[c];t.update(l,i,1)}function g(f,m,x,p){if(x===0)return;const l=n.get("WEBGL_multi_draw");if(l===null)for(let c=0;c<f.length;c++)d(f[c]/a,m[c],p[c]);else{l.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,p,0,x);let c=0;for(let b=0;b<x;b++)c+=m[b]*p[b];t.update(c,i,1)}}this.setMode=o,this.setIndex=s,this.render=u,this.renderInstances=d,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function fd(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(r/3);break;case e.LINES:t.lines+=s*(r/2);break;case e.LINE_STRIP:t.lines+=s*(r-1);break;case e.LINE_LOOP:t.lines+=s*r;break;case e.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:i}}function dd(e,n,t){const i=new WeakMap,o=new Tt;function r(a,s,u){const d=a.morphTargetInfluences,_=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,g=_!==void 0?_.length:0;let f=i.get(s);if(f===void 0||f.count!==g){let A=function(){w.dispose(),i.delete(s),s.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();const m=s.morphAttributes.position!==void 0,x=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,l=s.morphAttributes.position||[],c=s.morphAttributes.normal||[],b=s.morphAttributes.color||[];let E=0;m===!0&&(E=1),x===!0&&(E=2),p===!0&&(E=3);let h=s.attributes.position.count*E,R=1;h>n.maxTextureSize&&(R=Math.ceil(h/n.maxTextureSize),h=n.maxTextureSize);const T=new Float32Array(h*R*4*g),w=new qr(T,h,R,g);w.type=nn,w.needsUpdate=!0;const L=E*4;for(let S=0;S<g;S++){const y=l[S],I=c[S],z=b[S],B=h*R*4*S;for(let W=0;W<y.count;W++){const F=W*L;m===!0&&(o.fromBufferAttribute(y,W),T[B+F+0]=o.x,T[B+F+1]=o.y,T[B+F+2]=o.z,T[B+F+3]=0),x===!0&&(o.fromBufferAttribute(I,W),T[B+F+4]=o.x,T[B+F+5]=o.y,T[B+F+6]=o.z,T[B+F+7]=0),p===!0&&(o.fromBufferAttribute(z,W),T[B+F+8]=o.x,T[B+F+9]=o.y,T[B+F+10]=o.z,T[B+F+11]=z.itemSize===4?o.w:1)}}f={count:g,texture:w,size:new pt(h,R)},i.set(s,f),s.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let m=0;for(let p=0;p<d.length;p++)m+=d[p];const x=s.morphTargetsRelative?1:1-m;u.getUniforms().setValue(e,"morphTargetBaseInfluence",x),u.getUniforms().setValue(e,"morphTargetInfluences",d)}u.getUniforms().setValue(e,"morphTargetsTexture",f.texture,t),u.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:r}}function ud(e,n,t,i){let o=new WeakMap;function r(u){const d=i.render.frame,_=u.geometry,g=n.get(u,_);if(o.get(g)!==d&&(n.update(g),o.set(g,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",s)===!1&&u.addEventListener("dispose",s),o.get(u)!==d&&(t.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,e.ARRAY_BUFFER),o.set(u,d))),u.isSkinnedMesh){const f=u.skeleton;o.get(f)!==d&&(f.update(),o.set(f,d))}return g}function a(){o=new WeakMap}function s(u){const d=u.target;d.removeEventListener("dispose",s),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:a}}const na=new Zr,rr=new Fr(1,1),ia=new qr,oa=new Ns,ra=new Is,ar=[],sr=[],cr=new Float32Array(16),lr=new Float32Array(9),fr=new Float32Array(4);function xn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const o=n*t;let r=ar[o];if(r===void 0&&(r=new Float32Array(o),ar[o]=r),n!==0){i.toArray(r,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(r,s)}return r}function ft(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function dt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function ui(e,n){let t=sr[n];t===void 0&&(t=new Int32Array(n),sr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function pd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function hd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ft(t,n))return;e.uniform2fv(this.addr,n),dt(t,n)}}function md(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ft(t,n))return;e.uniform3fv(this.addr,n),dt(t,n)}}function _d(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ft(t,n))return;e.uniform4fv(this.addr,n),dt(t,n)}}function gd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ft(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),dt(t,n)}else{if(ft(t,i))return;fr.set(i),e.uniformMatrix2fv(this.addr,!1,fr),dt(t,i)}}function vd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ft(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),dt(t,n)}else{if(ft(t,i))return;lr.set(i),e.uniformMatrix3fv(this.addr,!1,lr),dt(t,i)}}function Sd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ft(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),dt(t,n)}else{if(ft(t,i))return;cr.set(i),e.uniformMatrix4fv(this.addr,!1,cr),dt(t,i)}}function Ed(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Md(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ft(t,n))return;e.uniform2iv(this.addr,n),dt(t,n)}}function xd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ft(t,n))return;e.uniform3iv(this.addr,n),dt(t,n)}}function Td(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ft(t,n))return;e.uniform4iv(this.addr,n),dt(t,n)}}function Ad(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Rd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ft(t,n))return;e.uniform2uiv(this.addr,n),dt(t,n)}}function bd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ft(t,n))return;e.uniform3uiv(this.addr,n),dt(t,n)}}function wd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ft(t,n))return;e.uniform4uiv(this.addr,n),dt(t,n)}}function Cd(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let r;this.type===e.SAMPLER_2D_SHADOW?(rr.compareFunction=Br,r=rr):r=na,t.setTexture2D(n||r,o)}function yd(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(n||oa,o)}function Pd(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(n||ra,o)}function Ld(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(n||ia,o)}function Dd(e){switch(e){case 5126:return pd;case 35664:return hd;case 35665:return md;case 35666:return _d;case 35674:return gd;case 35675:return vd;case 35676:return Sd;case 5124:case 35670:return Ed;case 35667:case 35671:return Md;case 35668:case 35672:return xd;case 35669:case 35673:return Td;case 5125:return Ad;case 36294:return Rd;case 36295:return bd;case 36296:return wd;case 35678:case 36198:case 36298:case 36306:case 35682:return Cd;case 35679:case 36299:case 36307:return yd;case 35680:case 36300:case 36308:case 36293:return Pd;case 36289:case 36303:case 36311:case 36292:return Ld}}function Ud(e,n){e.uniform1fv(this.addr,n)}function Id(e,n){const t=xn(n,this.size,2);e.uniform2fv(this.addr,t)}function Nd(e,n){const t=xn(n,this.size,3);e.uniform3fv(this.addr,t)}function Od(e,n){const t=xn(n,this.size,4);e.uniform4fv(this.addr,t)}function Fd(e,n){const t=xn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Bd(e,n){const t=xn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Hd(e,n){const t=xn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Gd(e,n){e.uniform1iv(this.addr,n)}function kd(e,n){e.uniform2iv(this.addr,n)}function Vd(e,n){e.uniform3iv(this.addr,n)}function zd(e,n){e.uniform4iv(this.addr,n)}function Wd(e,n){e.uniform1uiv(this.addr,n)}function Xd(e,n){e.uniform2uiv(this.addr,n)}function qd(e,n){e.uniform3uiv(this.addr,n)}function Yd(e,n){e.uniform4uiv(this.addr,n)}function Kd(e,n,t){const i=this.cache,o=n.length,r=ui(t,o);ft(i,r)||(e.uniform1iv(this.addr,r),dt(i,r));for(let a=0;a!==o;++a)t.setTexture2D(n[a]||na,r[a])}function Zd(e,n,t){const i=this.cache,o=n.length,r=ui(t,o);ft(i,r)||(e.uniform1iv(this.addr,r),dt(i,r));for(let a=0;a!==o;++a)t.setTexture3D(n[a]||oa,r[a])}function $d(e,n,t){const i=this.cache,o=n.length,r=ui(t,o);ft(i,r)||(e.uniform1iv(this.addr,r),dt(i,r));for(let a=0;a!==o;++a)t.setTextureCube(n[a]||ra,r[a])}function Qd(e,n,t){const i=this.cache,o=n.length,r=ui(t,o);ft(i,r)||(e.uniform1iv(this.addr,r),dt(i,r));for(let a=0;a!==o;++a)t.setTexture2DArray(n[a]||ia,r[a])}function Jd(e){switch(e){case 5126:return Ud;case 35664:return Id;case 35665:return Nd;case 35666:return Od;case 35674:return Fd;case 35675:return Bd;case 35676:return Hd;case 5124:case 35670:return Gd;case 35667:case 35671:return kd;case 35668:case 35672:return Vd;case 35669:case 35673:return zd;case 5125:return Wd;case 36294:return Xd;case 36295:return qd;case 36296:return Yd;case 35678:case 36198:case 36298:case 36306:case 35682:return Kd;case 35679:case 36299:case 36307:return Zd;case 35680:case 36300:case 36308:case 36293:return $d;case 36289:case 36303:case 36311:case 36292:return Qd}}class jd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dd(t.type)}}class eu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jd(t.type)}}class tu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const o=this.seq;for(let r=0,a=o.length;r!==a;++r){const s=o[r];s.setValue(n,t[s.id],i)}}}const Ci=/(\w+)(\])?(\[|\.)?/g;function dr(e,n){e.seq.push(n),e.map[n.id]=n}function nu(e,n,t){const i=e.name,o=i.length;for(Ci.lastIndex=0;;){const r=Ci.exec(i),a=Ci.lastIndex;let s=r[1];const u=r[2]==="]",d=r[3];if(u&&(s=s|0),d===void 0||d==="["&&a+2===o){dr(t,d===void 0?new jd(s,e,n):new eu(s,e,n));break}else{let g=t.map[s];g===void 0&&(g=new tu(s),dr(t,g)),t=g}}}class ei{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=n.getActiveUniform(t,o),a=n.getUniformLocation(t,r.name);nu(r,a,this)}}setValue(n,t,i,o){const r=this.map[t];r!==void 0&&r.setValue(n,i,o)}setOptional(n,t,i){const o=t[i];o!==void 0&&this.setValue(n,i,o)}static upload(n,t,i,o){for(let r=0,a=t.length;r!==a;++r){const s=t[r],u=i[s.id];u.needsUpdate!==!1&&s.setValue(n,u.value,o)}}static seqWithValue(n,t){const i=[];for(let o=0,r=n.length;o!==r;++o){const a=n[o];a.id in t&&i.push(a)}return i}}function ur(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const iu=37297;let ou=0;function ru(e,n){const t=e.split(`
`),i=[],o=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let a=o;a<r;a++){const s=a+1;i.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return i.join(`
`)}const pr=new Xe;function au(e){ct._getMatrix(pr,ct.workingColorSpace,e);const n=`mat3( ${pr.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(e)){case $r:return[n,"LinearTransferOETF"];case tt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function hr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ru(e.getShaderSource(n),s)}else return r}function su(e,n){const t=au(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cu(e,n){let t;switch(n){case Us:t="Linear";break;case Ds:t="Reinhard";break;case Ls:t="Cineon";break;case Qr:t="ACESFilmic";break;case Ps:t="AgX";break;case ys:t="Neutral";break;case Cs:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wn=new Ie;function lu(){ct.getLuminanceCoefficients(Wn);const e=Wn.x.toFixed(4),n=Wn.y.toFixed(4),t=Wn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wn).join(`
`)}function du(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function uu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=e.getActiveAttrib(n,o),a=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),t[a]={type:r.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function wn(e){return e!==""}function mr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function _r(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const pu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yi(e){return e.replace(pu,mu)}const hu=new Map;function mu(e,n){let t=He[n];if(t===void 0){const i=hu.get(n);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Yi(t)}const _u=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gr(e){return e.replace(_u,gu)}function gu(e,n,t,i){let o="";for(let r=parseInt(n);r<parseInt(t);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function vr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}function vu(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Hr?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===ws?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ht&&(n="SHADOWMAP_TYPE_VSM"),n}function Su(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case In:case Mn:n="ENVMAP_TYPE_CUBE";break;case fi:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Eu(e){let n="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Mn&&(n="ENVMAP_MODE_REFRACTION"),n}function Mu(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Hs:n="ENVMAP_BLENDING_MULTIPLY";break;case Bs:n="ENVMAP_BLENDING_MIX";break;case Fs:n="ENVMAP_BLENDING_ADD";break}return n}function xu(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Tu(e,n,t,i){const o=e.getContext(),r=t.defines;let a=t.vertexShader,s=t.fragmentShader;const u=vu(t),d=Su(t),_=Eu(t),g=Mu(t),f=xu(t),m=fu(t),x=du(r),p=o.createProgram();let l,c,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(wn).join(`
`),l.length>0&&(l+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(wn).join(`
`),c.length>0&&(c+=`
`)):(l=[vr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wn).join(`
`),c=[vr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+_:"",t.envMap?"#define "+g:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zt?"#define TONE_MAPPING":"",t.toneMapping!==zt?He.tonemapping_pars_fragment:"",t.toneMapping!==zt?cu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,su("linearToOutputTexel",t.outputColorSpace),lu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wn).join(`
`)),a=Yi(a),a=mr(a,t),a=_r(a,t),s=Yi(s),s=mr(s,t),s=_r(s,t),a=gr(a),s=gr(s),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,l=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+l,c=["#define varying in",t.glslVersion===Ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const E=b+l+a,h=b+c+s,R=ur(o,o.VERTEX_SHADER,E),T=ur(o,o.FRAGMENT_SHADER,h);o.attachShader(p,R),o.attachShader(p,T),t.index0AttributeName!==void 0?o.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(p,0,"position"),o.linkProgram(p);function w(y){if(e.debug.checkShaderErrors){const I=o.getProgramInfoLog(p)||"",z=o.getShaderInfoLog(R)||"",B=o.getShaderInfoLog(T)||"",W=I.trim(),F=z.trim(),Z=B.trim();let U=!0,J=!0;if(o.getProgramParameter(p,o.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,p,R,T);else{const $=hr(o,R,"vertex"),ee=hr(o,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(p,o.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+W+`
`+$+`
`+ee)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(F===""||Z==="")&&(J=!1);J&&(y.diagnostics={runnable:U,programLog:W,vertexShader:{log:F,prefix:l},fragmentShader:{log:Z,prefix:c}})}o.deleteShader(R),o.deleteShader(T),L=new ei(o,p),A=uu(o,p)}let L;this.getUniforms=function(){return L===void 0&&w(this),L};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=o.getProgramParameter(p,iu)),S},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ou++,this.cacheKey=n,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=T,this}let Au=0;class Ru{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,o=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(n);return a.has(o)===!1&&(a.add(o),o.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new bu(n),t.set(n,i)),i}}class bu{constructor(n){this.id=Au++,this.code=n,this.usedTimes=0}}function wu(e,n,t,i,o,r,a){const s=new bs,u=new Ru,d=new Set,_=[],g=o.logarithmicDepthBuffer,f=o.vertexTextures;let m=o.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(A){return d.add(A),A===0?"uv":`uv${A}`}function l(A,S,y,I,z){const B=I.fog,W=z.geometry,F=A.isMeshStandardMaterial?I.environment:null,Z=(A.isMeshStandardMaterial?t:n).get(A.envMap||F),U=Z&&Z.mapping===fi?Z.image.height:null,J=x[A.type];A.precision!==null&&(m=o.getMaxPrecision(A.precision),m!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",m,"instead."));const $=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ee=$!==void 0?$.length:0;let ge=0;W.morphAttributes.position!==void 0&&(ge=1),W.morphAttributes.normal!==void 0&&(ge=2),W.morphAttributes.color!==void 0&&(ge=3);let ve,ne,G,Y;if(J){const Ye=Ot[J];ve=Ye.vertexShader,ne=Ye.fragmentShader}else ve=A.vertexShader,ne=A.fragmentShader,u.update(A),G=u.getVertexShaderID(A),Y=u.getFragmentShaderID(A);const Q=e.getRenderTarget(),le=e.state.buffers.depth.getReversed(),te=z.isInstancedMesh===!0,fe=z.isBatchedMesh===!0,qe=!!A.map,Fe=!!A.matcap,P=!!Z,Be=!!A.aoMap,Te=!!A.lightMap,ke=!!A.bumpMap,Re=!!A.normalMap,Qe=!!A.displacementMap,Ee=!!A.emissiveMap,Ge=!!A.metalnessMap,ut=!!A.roughnessMap,at=A.anisotropy>0,C=A.clearcoat>0,v=A.dispersion>0,H=A.iridescence>0,q=A.sheen>0,j=A.transmission>0,X=at&&!!A.anisotropyMap,Ce=C&&!!A.clearcoatMap,se=C&&!!A.clearcoatNormalMap,Ae=C&&!!A.clearcoatRoughnessMap,be=H&&!!A.iridescenceMap,re=H&&!!A.iridescenceThicknessMap,me=q&&!!A.sheenColorMap,De=q&&!!A.sheenRoughnessMap,we=!!A.specularMap,ue=!!A.specularColorMap,Oe=!!A.specularIntensityMap,D=j&&!!A.transmissionMap,ae=j&&!!A.thicknessMap,ce=!!A.gradientMap,Se=!!A.alphaMap,ie=A.alphaTest>0,K=!!A.alphaHash,xe=!!A.extensions;let Ne=zt;A.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ne=e.toneMapping);const je={shaderID:J,shaderType:A.type,shaderName:A.name,vertexShader:ve,fragmentShader:ne,defines:A.defines,customVertexShaderID:G,customFragmentShaderID:Y,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:m,batching:fe,batchingColor:fe&&z._colorsTexture!==null,instancing:te,instancingColor:te&&z.instanceColor!==null,instancingMorph:te&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?e.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:li,alphaToCoverage:!!A.alphaToCoverage,map:qe,matcap:Fe,envMap:P,envMapMode:P&&Z.mapping,envMapCubeUVHeight:U,aoMap:Be,lightMap:Te,bumpMap:ke,normalMap:Re,displacementMap:f&&Qe,emissiveMap:Ee,normalMapObjectSpace:Re&&A.normalMapType===Ms,normalMapTangentSpace:Re&&A.normalMapType===Es,metalnessMap:Ge,roughnessMap:ut,anisotropy:at,anisotropyMap:X,clearcoat:C,clearcoatMap:Ce,clearcoatNormalMap:se,clearcoatRoughnessMap:Ae,dispersion:v,iridescence:H,iridescenceMap:be,iridescenceThicknessMap:re,sheen:q,sheenColorMap:me,sheenRoughnessMap:De,specularMap:we,specularColorMap:ue,specularIntensityMap:Oe,transmission:j,transmissionMap:D,thicknessMap:ae,gradientMap:ce,opaque:A.transparent===!1&&A.blending===jn&&A.alphaToCoverage===!1,alphaMap:Se,alphaTest:ie,alphaHash:K,combine:A.combine,mapUv:qe&&p(A.map.channel),aoMapUv:Be&&p(A.aoMap.channel),lightMapUv:Te&&p(A.lightMap.channel),bumpMapUv:ke&&p(A.bumpMap.channel),normalMapUv:Re&&p(A.normalMap.channel),displacementMapUv:Qe&&p(A.displacementMap.channel),emissiveMapUv:Ee&&p(A.emissiveMap.channel),metalnessMapUv:Ge&&p(A.metalnessMap.channel),roughnessMapUv:ut&&p(A.roughnessMap.channel),anisotropyMapUv:X&&p(A.anisotropyMap.channel),clearcoatMapUv:Ce&&p(A.clearcoatMap.channel),clearcoatNormalMapUv:se&&p(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&p(A.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&p(A.iridescenceMap.channel),iridescenceThicknessMapUv:re&&p(A.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(A.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(A.sheenRoughnessMap.channel),specularMapUv:we&&p(A.specularMap.channel),specularColorMapUv:ue&&p(A.specularColorMap.channel),specularIntensityMapUv:Oe&&p(A.specularIntensityMap.channel),transmissionMapUv:D&&p(A.transmissionMap.channel),thicknessMapUv:ae&&p(A.thicknessMap.channel),alphaMapUv:Se&&p(A.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Re||at),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(qe||Se),fog:!!B,useFog:A.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:le,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ge,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:qe&&A.map.isVideoTexture===!0&&ct.getTransfer(A.map.colorSpace)===tt,decodeVideoTextureEmissive:Ee&&A.emissiveMap.isVideoTexture===!0&&ct.getTransfer(A.emissiveMap.colorSpace)===tt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===vt,flipSided:A.side===Ct,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:xe&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&A.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return je.vertexUv1s=d.has(1),je.vertexUv2s=d.has(2),je.vertexUv3s=d.has(3),d.clear(),je}function c(A){const S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(const y in A.defines)S.push(y),S.push(A.defines[y]);return A.isRawShaderMaterial===!1&&(b(S,A),E(S,A),S.push(e.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function b(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function E(A,S){s.disableAll(),S.supportsVertexTextures&&s.enable(0),S.instancing&&s.enable(1),S.instancingColor&&s.enable(2),S.instancingMorph&&s.enable(3),S.matcap&&s.enable(4),S.envMap&&s.enable(5),S.normalMapObjectSpace&&s.enable(6),S.normalMapTangentSpace&&s.enable(7),S.clearcoat&&s.enable(8),S.iridescence&&s.enable(9),S.alphaTest&&s.enable(10),S.vertexColors&&s.enable(11),S.vertexAlphas&&s.enable(12),S.vertexUv1s&&s.enable(13),S.vertexUv2s&&s.enable(14),S.vertexUv3s&&s.enable(15),S.vertexTangents&&s.enable(16),S.anisotropy&&s.enable(17),S.alphaHash&&s.enable(18),S.batching&&s.enable(19),S.dispersion&&s.enable(20),S.batchingColor&&s.enable(21),S.gradientMap&&s.enable(22),A.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),A.push(s.mask)}function h(A){const S=x[A.type];let y;if(S){const I=Ot[S];y=Ss.clone(I.uniforms)}else y=A.uniforms;return y}function R(A,S){let y;for(let I=0,z=_.length;I<z;I++){const B=_[I];if(B.cacheKey===S){y=B,++y.usedTimes;break}}return y===void 0&&(y=new Tu(e,S,A,r),_.push(y)),y}function T(A){if(--A.usedTimes===0){const S=_.indexOf(A);_[S]=_[_.length-1],_.pop(),A.destroy()}}function w(A){u.remove(A)}function L(){u.dispose()}return{getParameters:l,getProgramCacheKey:c,getUniforms:h,acquireProgram:R,releaseProgram:T,releaseShaderCache:w,programs:_,dispose:L}}function Cu(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function i(a){e.delete(a)}function o(a,s,u){e.get(a)[s]=u}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:o,dispose:r}}function yu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function Sr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Er(){const e=[];let n=0;const t=[],i=[],o=[];function r(){n=0,t.length=0,i.length=0,o.length=0}function a(g,f,m,x,p,l){let c=e[n];return c===void 0?(c={id:g.id,object:g,geometry:f,material:m,groupOrder:x,renderOrder:g.renderOrder,z:p,group:l},e[n]=c):(c.id=g.id,c.object=g,c.geometry=f,c.material=m,c.groupOrder=x,c.renderOrder=g.renderOrder,c.z=p,c.group=l),n++,c}function s(g,f,m,x,p,l){const c=a(g,f,m,x,p,l);m.transmission>0?i.push(c):m.transparent===!0?o.push(c):t.push(c)}function u(g,f,m,x,p,l){const c=a(g,f,m,x,p,l);m.transmission>0?i.unshift(c):m.transparent===!0?o.unshift(c):t.unshift(c)}function d(g,f){t.length>1&&t.sort(g||yu),i.length>1&&i.sort(f||Sr),o.length>1&&o.sort(f||Sr)}function _(){for(let g=n,f=e.length;g<f;g++){const m=e[g];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:o,init:r,push:s,unshift:u,finish:_,sort:d}}function Pu(){let e=new WeakMap;function n(i,o){const r=e.get(i);let a;return r===void 0?(a=new Er,e.set(i,[a])):o>=r.length?(a=new Er,r.push(a)):a=r[o],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function Lu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Ie,color:new pe};break;case"SpotLight":t={position:new Ie,direction:new Ie,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ie,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ie,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new Ie,halfWidth:new Ie,halfHeight:new Ie};break}return e[n.id]=t,t}}}function Du(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Uu=0;function Iu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Nu(e){const n=new Lu,t=Du(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new Ie);const o=new Ie,r=new Sn,a=new Sn;function s(d){let _=0,g=0,f=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let m=0,x=0,p=0,l=0,c=0,b=0,E=0,h=0,R=0,T=0,w=0;d.sort(Iu);for(let A=0,S=d.length;A<S;A++){const y=d[A],I=y.color,z=y.intensity,B=y.distance,W=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)_+=I.r*z,g+=I.g*z,f+=I.b*z;else if(y.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(y.sh.coefficients[F],z);w++}else if(y.isDirectionalLight){const F=n.get(y);if(F.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const Z=y.shadow,U=t.get(y);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,i.directionalShadow[m]=U,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=y.shadow.matrix,b++}i.directional[m]=F,m++}else if(y.isSpotLight){const F=n.get(y);F.position.setFromMatrixPosition(y.matrixWorld),F.color.copy(I).multiplyScalar(z),F.distance=B,F.coneCos=Math.cos(y.angle),F.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),F.decay=y.decay,i.spot[p]=F;const Z=y.shadow;if(y.map&&(i.spotLightMap[R]=y.map,R++,Z.updateMatrices(y),y.castShadow&&T++),i.spotLightMatrix[p]=Z.matrix,y.castShadow){const U=t.get(y);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,i.spotShadow[p]=U,i.spotShadowMap[p]=W,h++}p++}else if(y.isRectAreaLight){const F=n.get(y);F.color.copy(I).multiplyScalar(z),F.halfWidth.set(y.width*.5,0,0),F.halfHeight.set(0,y.height*.5,0),i.rectArea[l]=F,l++}else if(y.isPointLight){const F=n.get(y);if(F.color.copy(y.color).multiplyScalar(y.intensity),F.distance=y.distance,F.decay=y.decay,y.castShadow){const Z=y.shadow,U=t.get(y);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,U.shadowCameraNear=Z.camera.near,U.shadowCameraFar=Z.camera.far,i.pointShadow[x]=U,i.pointShadowMap[x]=W,i.pointShadowMatrix[x]=y.shadow.matrix,E++}i.point[x]=F,x++}else if(y.isHemisphereLight){const F=n.get(y);F.skyColor.copy(y.color).multiplyScalar(z),F.groundColor.copy(y.groundColor).multiplyScalar(z),i.hemi[c]=F,c++}}l>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=_,i.ambient[1]=g,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==m||L.pointLength!==x||L.spotLength!==p||L.rectAreaLength!==l||L.hemiLength!==c||L.numDirectionalShadows!==b||L.numPointShadows!==E||L.numSpotShadows!==h||L.numSpotMaps!==R||L.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=p,i.rectArea.length=l,i.point.length=x,i.hemi.length=c,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=h,i.spotShadowMap.length=h,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=h+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,L.directionalLength=m,L.pointLength=x,L.spotLength=p,L.rectAreaLength=l,L.hemiLength=c,L.numDirectionalShadows=b,L.numPointShadows=E,L.numSpotShadows=h,L.numSpotMaps=R,L.numLightProbes=w,i.version=Uu++)}function u(d,_){let g=0,f=0,m=0,x=0,p=0;const l=_.matrixWorldInverse;for(let c=0,b=d.length;c<b;c++){const E=d[c];if(E.isDirectionalLight){const h=i.directional[g];h.direction.setFromMatrixPosition(E.matrixWorld),o.setFromMatrixPosition(E.target.matrixWorld),h.direction.sub(o),h.direction.transformDirection(l),g++}else if(E.isSpotLight){const h=i.spot[m];h.position.setFromMatrixPosition(E.matrixWorld),h.position.applyMatrix4(l),h.direction.setFromMatrixPosition(E.matrixWorld),o.setFromMatrixPosition(E.target.matrixWorld),h.direction.sub(o),h.direction.transformDirection(l),m++}else if(E.isRectAreaLight){const h=i.rectArea[x];h.position.setFromMatrixPosition(E.matrixWorld),h.position.applyMatrix4(l),a.identity(),r.copy(E.matrixWorld),r.premultiply(l),a.extractRotation(r),h.halfWidth.set(E.width*.5,0,0),h.halfHeight.set(0,E.height*.5,0),h.halfWidth.applyMatrix4(a),h.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){const h=i.point[f];h.position.setFromMatrixPosition(E.matrixWorld),h.position.applyMatrix4(l),f++}else if(E.isHemisphereLight){const h=i.hemi[p];h.direction.setFromMatrixPosition(E.matrixWorld),h.direction.transformDirection(l),p++}}}return{setup:s,setupView:u,state:i}}function Mr(e){const n=new Nu(e),t=[],i=[];function o(_){d.camera=_,t.length=0,i.length=0}function r(_){t.push(_)}function a(_){i.push(_)}function s(){n.setup(t)}function u(_){n.setupView(t,_)}const d={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:s,setupLightsView:u,pushLight:r,pushShadow:a}}function Ou(e){let n=new WeakMap;function t(o,r=0){const a=n.get(o);let s;return a===void 0?(s=new Mr(e),n.set(o,[s])):r>=a.length?(s=new Mr(e),a.push(s)):s=a[r],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const Fu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bu=`uniform sampler2D shadow_pass;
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
}`;function Hu(e,n,t){let i=new Or;const o=new pt,r=new pt,a=new Tt,s=new os({depthPacking:rs}),u=new as,d={},_=t.maxTextureSize,g={[Ln]:Ct,[Ct]:Ln,[vt]:vt},f=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Fu,fragmentShader:Bu}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const x=new Ut;x.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Ke(x,f),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let c=this.type;this.render=function(T,w,L){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||T.length===0)return;const A=e.getRenderTarget(),S=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),I=e.state;I.setBlending(an),I.buffers.depth.getReversed()?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=c!==Ht&&this.type===Ht,B=c===Ht&&this.type!==Ht;for(let W=0,F=T.length;W<F;W++){const Z=T[W],U=Z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;o.copy(U.mapSize);const J=U.getFrameExtents();if(o.multiply(J),r.copy(U.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(r.x=Math.floor(_/J.x),o.x=r.x*J.x,U.mapSize.x=r.x),o.y>_&&(r.y=Math.floor(_/J.y),o.y=r.y*J.y,U.mapSize.y=r.y)),U.map===null||z===!0||B===!0){const ee=this.type!==Ht?{minFilter:Pn,magFilter:Pn}:{};U.map!==null&&U.map.dispose(),U.map=new En(o.x,o.y,ee),U.map.texture.name=Z.name+".shadowMap",U.camera.updateProjectionMatrix()}e.setRenderTarget(U.map),e.clear();const $=U.getViewportCount();for(let ee=0;ee<$;ee++){const ge=U.getViewport(ee);a.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),I.viewport(a),U.updateMatrices(Z,ee),i=U.getFrustum(),h(w,L,U.camera,Z,this.type)}U.isPointLightShadow!==!0&&this.type===Ht&&b(U,L),U.needsUpdate=!1}c=this.type,l.needsUpdate=!1,e.setRenderTarget(A,S,y)};function b(T,w){const L=n.update(p);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new En(o.x,o.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(w,null,L,f,p,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(w,null,L,m,p,null)}function E(T,w,L,A){let S=null;const y=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(y!==void 0)S=y;else if(S=L.isPointLight===!0?u:s,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const I=S.uuid,z=w.uuid;let B=d[I];B===void 0&&(B={},d[I]=B);let W=B[z];W===void 0&&(W=S.clone(),B[z]=W,w.addEventListener("dispose",R)),S=W}if(S.visible=w.visible,S.wireframe=w.wireframe,A===Ht?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:g[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=e.properties.get(S);I.light=L}return S}function h(T,w,L,A,S){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Ht)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const z=n.update(T),B=T.material;if(Array.isArray(B)){const W=z.groups;for(let F=0,Z=W.length;F<Z;F++){const U=W[F],J=B[U.materialIndex];if(J&&J.visible){const $=E(T,J,A,S);T.onBeforeShadow(e,T,w,L,z,$,U),e.renderBufferDirect(L,null,z,$,T,U),T.onAfterShadow(e,T,w,L,z,$,U)}}}else if(B.visible){const W=E(T,B,A,S);T.onBeforeShadow(e,T,w,L,z,W,null),e.renderBufferDirect(L,null,z,W,T,null),T.onAfterShadow(e,T,w,L,z,W,null)}}const I=T.children;for(let z=0,B=I.length;z<B;z++)h(I[z],w,L,A,S)}function R(T){T.target.removeEventListener("dispose",R);for(const L in d){const A=d[L],S=T.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}const Gu={[zi]:Vi,[ki]:Bi,[Gi]:Fi,[ii]:Hi,[Vi]:zi,[Bi]:ki,[Fi]:Gi,[Hi]:ii};function ku(e,n){function t(){let D=!1;const ae=new Tt;let ce=null;const Se=new Tt(0,0,0,0);return{setMask:function(ie){ce!==ie&&!D&&(e.colorMask(ie,ie,ie,ie),ce=ie)},setLocked:function(ie){D=ie},setClear:function(ie,K,xe,Ne,je){je===!0&&(ie*=Ne,K*=Ne,xe*=Ne),ae.set(ie,K,xe,Ne),Se.equals(ae)===!1&&(e.clearColor(ie,K,xe,Ne),Se.copy(ae))},reset:function(){D=!1,ce=null,Se.set(-1,0,0,0)}}}function i(){let D=!1,ae=!1,ce=null,Se=null,ie=null;return{setReversed:function(K){if(ae!==K){const xe=n.get("EXT_clip_control");K?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),ae=K;const Ne=ie;ie=null,this.setClear(Ne)}},getReversed:function(){return ae},setTest:function(K){K?Q(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(K){ce!==K&&!D&&(e.depthMask(K),ce=K)},setFunc:function(K){if(ae&&(K=Gu[K]),Se!==K){switch(K){case zi:e.depthFunc(e.NEVER);break;case Vi:e.depthFunc(e.ALWAYS);break;case ki:e.depthFunc(e.LESS);break;case ii:e.depthFunc(e.LEQUAL);break;case Gi:e.depthFunc(e.EQUAL);break;case Hi:e.depthFunc(e.GEQUAL);break;case Bi:e.depthFunc(e.GREATER);break;case Fi:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Se=K}},setLocked:function(K){D=K},setClear:function(K){ie!==K&&(ae&&(K=1-K),e.clearDepth(K),ie=K)},reset:function(){D=!1,ce=null,Se=null,ie=null,ae=!1}}}function o(){let D=!1,ae=null,ce=null,Se=null,ie=null,K=null,xe=null,Ne=null,je=null;return{setTest:function(Ye){D||(Ye?Q(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(Ye){ae!==Ye&&!D&&(e.stencilMask(Ye),ae=Ye)},setFunc:function(Ye,Bt,It){(ce!==Ye||Se!==Bt||ie!==It)&&(e.stencilFunc(Ye,Bt,It),ce=Ye,Se=Bt,ie=It)},setOp:function(Ye,Bt,It){(K!==Ye||xe!==Bt||Ne!==It)&&(e.stencilOp(Ye,Bt,It),K=Ye,xe=Bt,Ne=It)},setLocked:function(Ye){D=Ye},setClear:function(Ye){je!==Ye&&(e.clearStencil(Ye),je=Ye)},reset:function(){D=!1,ae=null,ce=null,Se=null,ie=null,K=null,xe=null,Ne=null,je=null}}}const r=new t,a=new i,s=new o,u=new WeakMap,d=new WeakMap;let _={},g={},f=new WeakMap,m=[],x=null,p=!1,l=null,c=null,b=null,E=null,h=null,R=null,T=null,w=new pe(0,0,0),L=0,A=!1,S=null,y=null,I=null,z=null,B=null;const W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,Z=0;const U=e.getParameter(e.VERSION);U.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=Z>=1):U.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=Z>=2);let J=null,$={};const ee=e.getParameter(e.SCISSOR_BOX),ge=e.getParameter(e.VIEWPORT),ve=new Tt().fromArray(ee),ne=new Tt().fromArray(ge);function G(D,ae,ce,Se){const ie=new Uint8Array(4),K=e.createTexture();e.bindTexture(D,K),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let xe=0;xe<ce;xe++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(ae,0,e.RGBA,1,1,Se,0,e.RGBA,e.UNSIGNED_BYTE,ie):e.texImage2D(ae+xe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ie);return K}const Y={};Y[e.TEXTURE_2D]=G(e.TEXTURE_2D,e.TEXTURE_2D,1),Y[e.TEXTURE_CUBE_MAP]=G(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[e.TEXTURE_2D_ARRAY]=G(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Y[e.TEXTURE_3D]=G(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),Q(e.DEPTH_TEST),a.setFunc(ii),ke(!1),Re(Vo),Q(e.CULL_FACE),Be(an);function Q(D){_[D]!==!0&&(e.enable(D),_[D]=!0)}function le(D){_[D]!==!1&&(e.disable(D),_[D]=!1)}function te(D,ae){return g[D]!==ae?(e.bindFramebuffer(D,ae),g[D]=ae,D===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=ae),D===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=ae),!0):!1}function fe(D,ae){let ce=m,Se=!1;if(D){ce=f.get(ae),ce===void 0&&(ce=[],f.set(ae,ce));const ie=D.textures;if(ce.length!==ie.length||ce[0]!==e.COLOR_ATTACHMENT0){for(let K=0,xe=ie.length;K<xe;K++)ce[K]=e.COLOR_ATTACHMENT0+K;ce.length=ie.length,Se=!0}}else ce[0]!==e.BACK&&(ce[0]=e.BACK,Se=!0);Se&&e.drawBuffers(ce)}function qe(D){return x!==D?(e.useProgram(D),x=D,!0):!1}const Fe={[An]:e.FUNC_ADD,[Pa]:e.FUNC_SUBTRACT,[ya]:e.FUNC_REVERSE_SUBTRACT};Fe[Gs]=e.MIN,Fe[ks]=e.MAX;const P={[Xa]:e.ZERO,[Wa]:e.ONE,[za]:e.SRC_COLOR,[Va]:e.SRC_ALPHA,[ka]:e.SRC_ALPHA_SATURATE,[Ga]:e.DST_COLOR,[Ha]:e.DST_ALPHA,[Ba]:e.ONE_MINUS_SRC_COLOR,[Fa]:e.ONE_MINUS_SRC_ALPHA,[Oa]:e.ONE_MINUS_DST_COLOR,[Na]:e.ONE_MINUS_DST_ALPHA,[Ia]:e.CONSTANT_COLOR,[Ua]:e.ONE_MINUS_CONSTANT_COLOR,[Da]:e.CONSTANT_ALPHA,[La]:e.ONE_MINUS_CONSTANT_ALPHA};function Be(D,ae,ce,Se,ie,K,xe,Ne,je,Ye){if(D===an){p===!0&&(le(e.BLEND),p=!1);return}if(p===!1&&(Q(e.BLEND),p=!0),D!==gs){if(D!==l||Ye!==A){if((c!==An||h!==An)&&(e.blendEquation(e.FUNC_ADD),c=An,h=An),Ye)switch(D){case jn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Xo:e.blendFunc(e.ONE,e.ONE);break;case Wo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case zo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case jn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Xo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Wo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,E=null,R=null,T=null,w.set(0,0,0),L=0,l=D,A=Ye}return}ie=ie||ae,K=K||ce,xe=xe||Se,(ae!==c||ie!==h)&&(e.blendEquationSeparate(Fe[ae],Fe[ie]),c=ae,h=ie),(ce!==b||Se!==E||K!==R||xe!==T)&&(e.blendFuncSeparate(P[ce],P[Se],P[K],P[xe]),b=ce,E=Se,R=K,T=xe),(Ne.equals(w)===!1||je!==L)&&(e.blendColor(Ne.r,Ne.g,Ne.b,je),w.copy(Ne),L=je),l=D,A=!1}function Te(D,ae){D.side===vt?le(e.CULL_FACE):Q(e.CULL_FACE);let ce=D.side===Ct;ae&&(ce=!ce),ke(ce),D.blending===jn&&D.transparent===!1?Be(an):Be(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const Se=D.stencilWrite;s.setTest(Se),Se&&(s.setMask(D.stencilWriteMask),s.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),s.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ee(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Q(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function ke(D){S!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),S=D)}function Re(D){D!==ms?(Q(e.CULL_FACE),D!==y&&(D===Vo?e.cullFace(e.BACK):D===_s?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):le(e.CULL_FACE),y=D}function Qe(D){D!==I&&(F&&e.lineWidth(D),I=D)}function Ee(D,ae,ce){D?(Q(e.POLYGON_OFFSET_FILL),(z!==ae||B!==ce)&&(e.polygonOffset(ae,ce),z=ae,B=ce)):le(e.POLYGON_OFFSET_FILL)}function Ge(D){D?Q(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function ut(D){D===void 0&&(D=e.TEXTURE0+W-1),J!==D&&(e.activeTexture(D),J=D)}function at(D,ae,ce){ce===void 0&&(J===null?ce=e.TEXTURE0+W-1:ce=J);let Se=$[ce];Se===void 0&&(Se={type:void 0,texture:void 0},$[ce]=Se),(Se.type!==D||Se.texture!==ae)&&(J!==ce&&(e.activeTexture(ce),J=ce),e.bindTexture(D,ae||Y[D]),Se.type=D,Se.texture=ae)}function C(){const D=$[J];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function v(){try{e.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{e.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{e.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{e.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{e.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{e.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{e.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{e.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{e.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{e.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(D){ve.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),ve.copy(D))}function De(D){ne.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),ne.copy(D))}function we(D,ae){let ce=d.get(ae);ce===void 0&&(ce=new WeakMap,d.set(ae,ce));let Se=ce.get(D);Se===void 0&&(Se=e.getUniformBlockIndex(ae,D.name),ce.set(D,Se))}function ue(D,ae){const Se=d.get(ae).get(D);u.get(ae)!==Se&&(e.uniformBlockBinding(ae,Se,D.__bindingPointIndex),u.set(ae,Se))}function Oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),_={},J=null,$={},g={},f=new WeakMap,m=[],x=null,p=!1,l=null,c=null,b=null,E=null,h=null,R=null,T=null,w=new pe(0,0,0),L=0,A=!1,S=null,y=null,I=null,z=null,B=null,ve.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),s.reset()}return{buffers:{color:r,depth:a,stencil:s},enable:Q,disable:le,bindFramebuffer:te,drawBuffers:fe,useProgram:qe,setBlending:Be,setMaterial:Te,setFlipSided:ke,setCullFace:Re,setLineWidth:Qe,setPolygonOffset:Ee,setScissorTest:Ge,activeTexture:ut,bindTexture:at,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:H,texImage2D:be,texImage3D:re,updateUBOMapping:we,uniformBlockBinding:ue,texStorage2D:se,texStorage3D:Ae,texSubImage2D:q,texSubImage3D:j,compressedTexSubImage2D:X,compressedTexSubImage3D:Ce,scissor:me,viewport:De,reset:Oe}}function Vu(e,n,t,i,o,r,a){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new pt,_=new WeakMap;let g;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,v){return m?new OffscreenCanvas(C,v):Os("canvas")}function p(C,v,H){let q=1;const j=at(C);if((j.width>H||j.height>H)&&(q=H/Math.max(j.width,j.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const X=Math.floor(q*j.width),Ce=Math.floor(q*j.height);g===void 0&&(g=x(X,Ce));const se=v?x(X,Ce):g;return se.width=X,se.height=Ce,se.getContext("2d").drawImage(C,0,0,X,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+X+"x"+Ce+")."),se}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function l(C){return C.generateMipmaps}function c(C){e.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(C,v,H,q,j=!1){if(C!==null){if(e[C]!==void 0)return e[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let X=v;if(v===e.RED&&(H===e.FLOAT&&(X=e.R32F),H===e.HALF_FLOAT&&(X=e.R16F),H===e.UNSIGNED_BYTE&&(X=e.R8)),v===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(X=e.R8UI),H===e.UNSIGNED_SHORT&&(X=e.R16UI),H===e.UNSIGNED_INT&&(X=e.R32UI),H===e.BYTE&&(X=e.R8I),H===e.SHORT&&(X=e.R16I),H===e.INT&&(X=e.R32I)),v===e.RG&&(H===e.FLOAT&&(X=e.RG32F),H===e.HALF_FLOAT&&(X=e.RG16F),H===e.UNSIGNED_BYTE&&(X=e.RG8)),v===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(X=e.RG8UI),H===e.UNSIGNED_SHORT&&(X=e.RG16UI),H===e.UNSIGNED_INT&&(X=e.RG32UI),H===e.BYTE&&(X=e.RG8I),H===e.SHORT&&(X=e.RG16I),H===e.INT&&(X=e.RG32I)),v===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(X=e.RGB8UI),H===e.UNSIGNED_SHORT&&(X=e.RGB16UI),H===e.UNSIGNED_INT&&(X=e.RGB32UI),H===e.BYTE&&(X=e.RGB8I),H===e.SHORT&&(X=e.RGB16I),H===e.INT&&(X=e.RGB32I)),v===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),H===e.UNSIGNED_INT&&(X=e.RGBA32UI),H===e.BYTE&&(X=e.RGBA8I),H===e.SHORT&&(X=e.RGBA16I),H===e.INT&&(X=e.RGBA32I)),v===e.RGB&&H===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),v===e.RGBA){const Ce=j?$r:ct.getTransfer(q);H===e.FLOAT&&(X=e.RGBA32F),H===e.HALF_FLOAT&&(X=e.RGBA16F),H===e.UNSIGNED_BYTE&&(X=Ce===tt?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&n.get("EXT_color_buffer_float"),X}function h(C,v){let H;return C?v===null||v===Un||v===Dn?H=e.DEPTH24_STENCIL8:v===nn?H=e.DEPTH32F_STENCIL8:v===oi&&(H=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Un||v===Dn?H=e.DEPTH_COMPONENT24:v===nn?H=e.DEPTH_COMPONENT32F:v===oi&&(H=e.DEPTH_COMPONENT16),H}function R(C,v){return l(C)===!0||C.isFramebufferTexture&&C.minFilter!==Pn&&C.minFilter!==mn?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function T(C){const v=C.target;v.removeEventListener("dispose",T),L(v),v.isVideoTexture&&_.delete(v)}function w(C){const v=C.target;v.removeEventListener("dispose",w),S(v)}function L(C){const v=i.get(C);if(v.__webglInit===void 0)return;const H=C.source,q=f.get(H);if(q){const j=q[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&A(C),Object.keys(q).length===0&&f.delete(H)}i.remove(C)}function A(C){const v=i.get(C);e.deleteTexture(v.__webglTexture);const H=C.source,q=f.get(H);delete q[v.__cacheKey],a.memory.textures--}function S(C){const v=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let j=0;j<v.__webglFramebuffer[q].length;j++)e.deleteFramebuffer(v.__webglFramebuffer[q][j]);else e.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)e.deleteFramebuffer(v.__webglFramebuffer[q]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&e.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&e.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const H=C.textures;for(let q=0,j=H.length;q<j;q++){const X=i.get(H[q]);X.__webglTexture&&(e.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(H[q])}i.remove(C)}let y=0;function I(){y=0}function z(){const C=y;return C>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+o.maxTextures),y+=1,C}function B(C){const v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function W(C,v){const H=i.get(C);if(C.isVideoTexture&&Ge(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,C,v);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+v)}function F(C,v){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Y(H,C,v);return}t.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+v)}function Z(C,v){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Y(H,C,v);return}t.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+v)}function U(C,v){const H=i.get(C);if(C.version>0&&H.__version!==C.version){Q(H,C,v);return}t.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+v)}const J={[Ka]:e.REPEAT,[Ya]:e.CLAMP_TO_EDGE,[qa]:e.MIRRORED_REPEAT},$={[Pn]:e.NEAREST,[Za]:e.NEAREST_MIPMAP_NEAREST,[Hn]:e.NEAREST_MIPMAP_LINEAR,[mn]:e.LINEAR,[_i]:e.LINEAR_MIPMAP_NEAREST,[bn]:e.LINEAR_MIPMAP_LINEAR},ee={[ns]:e.NEVER,[ts]:e.ALWAYS,[es]:e.LESS,[Br]:e.LEQUAL,[ja]:e.EQUAL,[Ja]:e.GEQUAL,[Qa]:e.GREATER,[$a]:e.NOTEQUAL};function ge(C,v){if(v.type===nn&&n.has("OES_texture_float_linear")===!1&&(v.magFilter===mn||v.magFilter===_i||v.magFilter===Hn||v.magFilter===bn||v.minFilter===mn||v.minFilter===_i||v.minFilter===Hn||v.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,J[v.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,J[v.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,J[v.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,$[v.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,$[v.minFilter]),v.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,ee[v.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Pn||v.minFilter!==Hn&&v.minFilter!==bn||v.type===nn&&n.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const H=n.get("EXT_texture_filter_anisotropic");e.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,o.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ve(C,v){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",T));const q=v.source;let j=f.get(q);j===void 0&&(j={},f.set(q,j));const X=B(v);if(X!==C.__cacheKey){j[X]===void 0&&(j[X]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[X].usedTimes++;const Ce=j[C.__cacheKey];Ce!==void 0&&(j[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&A(v)),C.__cacheKey=X,C.__webglTexture=j[X].texture}return H}function ne(C,v,H){return Math.floor(Math.floor(C/H)/v)}function G(C,v,H,q){const X=C.updateRanges;if(X.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,H,q,v.data);else{X.sort((re,me)=>re.start-me.start);let Ce=0;for(let re=1;re<X.length;re++){const me=X[Ce],De=X[re],we=me.start+me.count,ue=ne(De.start,v.width,4),Oe=ne(me.start,v.width,4);De.start<=we+1&&ue===Oe&&ne(De.start+De.count-1,v.width,4)===ue?me.count=Math.max(me.count,De.start+De.count-me.start):(++Ce,X[Ce]=De)}X.length=Ce+1;const se=e.getParameter(e.UNPACK_ROW_LENGTH),Ae=e.getParameter(e.UNPACK_SKIP_PIXELS),be=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let re=0,me=X.length;re<me;re++){const De=X[re],we=Math.floor(De.start/4),ue=Math.ceil(De.count/4),Oe=we%v.width,D=Math.floor(we/v.width),ae=ue,ce=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Oe),e.pixelStorei(e.UNPACK_SKIP_ROWS,D),t.texSubImage2D(e.TEXTURE_2D,0,Oe,D,ae,ce,H,q,v.data)}C.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,se),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ae),e.pixelStorei(e.UNPACK_SKIP_ROWS,be)}}function Y(C,v,H){let q=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=e.TEXTURE_3D);const j=ve(C,v),X=v.source;t.bindTexture(q,C.__webglTexture,e.TEXTURE0+H);const Ce=i.get(X);if(X.version!==Ce.__version||j===!0){t.activeTexture(e.TEXTURE0+H);const se=ct.getPrimaries(ct.workingColorSpace),Ae=v.colorSpace===pn?null:ct.getPrimaries(v.colorSpace),be=v.colorSpace===pn||se===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let re=p(v.image,!1,o.maxTextureSize);re=ut(v,re);const me=r.convert(v.format,v.colorSpace),De=r.convert(v.type);let we=E(v.internalFormat,me,De,v.colorSpace,v.isVideoTexture);ge(q,v);let ue;const Oe=v.mipmaps,D=v.isVideoTexture!==!0,ae=Ce.__version===void 0||j===!0,ce=X.dataReady,Se=R(v,re);if(v.isDepthTexture)we=h(v.format===ni,v.type),ae&&(D?t.texStorage2D(e.TEXTURE_2D,1,we,re.width,re.height):t.texImage2D(e.TEXTURE_2D,0,we,re.width,re.height,0,me,De,null));else if(v.isDataTexture)if(Oe.length>0){D&&ae&&t.texStorage2D(e.TEXTURE_2D,Se,we,Oe[0].width,Oe[0].height);for(let ie=0,K=Oe.length;ie<K;ie++)ue=Oe[ie],D?ce&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,ue.width,ue.height,me,De,ue.data):t.texImage2D(e.TEXTURE_2D,ie,we,ue.width,ue.height,0,me,De,ue.data);v.generateMipmaps=!1}else D?(ae&&t.texStorage2D(e.TEXTURE_2D,Se,we,re.width,re.height),ce&&G(v,re,me,De)):t.texImage2D(e.TEXTURE_2D,0,we,re.width,re.height,0,me,De,re.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){D&&ae&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Se,we,Oe[0].width,Oe[0].height,re.depth);for(let ie=0,K=Oe.length;ie<K;ie++)if(ue=Oe[ie],v.format!==Gt)if(me!==null)if(D){if(ce)if(v.layerUpdates.size>0){const xe=Yo(ue.width,ue.height,v.format,v.type);for(const Ne of v.layerUpdates){const je=ue.data.subarray(Ne*xe/ue.data.BYTES_PER_ELEMENT,(Ne+1)*xe/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,Ne,ue.width,ue.height,1,me,je)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,ue.width,ue.height,re.depth,me,ue.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,we,ue.width,ue.height,re.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ce&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,ue.width,ue.height,re.depth,me,De,ue.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ie,we,ue.width,ue.height,re.depth,0,me,De,ue.data)}else{D&&ae&&t.texStorage2D(e.TEXTURE_2D,Se,we,Oe[0].width,Oe[0].height);for(let ie=0,K=Oe.length;ie<K;ie++)ue=Oe[ie],v.format!==Gt?me!==null?D?ce&&t.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,ue.width,ue.height,me,ue.data):t.compressedTexImage2D(e.TEXTURE_2D,ie,we,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ce&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,ue.width,ue.height,me,De,ue.data):t.texImage2D(e.TEXTURE_2D,ie,we,ue.width,ue.height,0,me,De,ue.data)}else if(v.isDataArrayTexture)if(D){if(ae&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Se,we,re.width,re.height,re.depth),ce)if(v.layerUpdates.size>0){const ie=Yo(re.width,re.height,v.format,v.type);for(const K of v.layerUpdates){const xe=re.data.subarray(K*ie/re.data.BYTES_PER_ELEMENT,(K+1)*ie/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,re.width,re.height,1,me,De,xe)}v.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,me,De,re.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,we,re.width,re.height,re.depth,0,me,De,re.data);else if(v.isData3DTexture)D?(ae&&t.texStorage3D(e.TEXTURE_3D,Se,we,re.width,re.height,re.depth),ce&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,me,De,re.data)):t.texImage3D(e.TEXTURE_3D,0,we,re.width,re.height,re.depth,0,me,De,re.data);else if(v.isFramebufferTexture){if(ae)if(D)t.texStorage2D(e.TEXTURE_2D,Se,we,re.width,re.height);else{let ie=re.width,K=re.height;for(let xe=0;xe<Se;xe++)t.texImage2D(e.TEXTURE_2D,xe,we,ie,K,0,me,De,null),ie>>=1,K>>=1}}else if(Oe.length>0){if(D&&ae){const ie=at(Oe[0]);t.texStorage2D(e.TEXTURE_2D,Se,we,ie.width,ie.height)}for(let ie=0,K=Oe.length;ie<K;ie++)ue=Oe[ie],D?ce&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,me,De,ue):t.texImage2D(e.TEXTURE_2D,ie,we,me,De,ue);v.generateMipmaps=!1}else if(D){if(ae){const ie=at(re);t.texStorage2D(e.TEXTURE_2D,Se,we,ie.width,ie.height)}ce&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,me,De,re)}else t.texImage2D(e.TEXTURE_2D,0,we,me,De,re);l(v)&&c(q),Ce.__version=X.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Q(C,v,H){if(v.image.length!==6)return;const q=ve(C,v),j=v.source;t.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+H);const X=i.get(j);if(j.version!==X.__version||q===!0){t.activeTexture(e.TEXTURE0+H);const Ce=ct.getPrimaries(ct.workingColorSpace),se=v.colorSpace===pn?null:ct.getPrimaries(v.colorSpace),Ae=v.colorSpace===pn||Ce===se?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const be=v.isCompressedTexture||v.image[0].isCompressedTexture,re=v.image[0]&&v.image[0].isDataTexture,me=[];for(let K=0;K<6;K++)!be&&!re?me[K]=p(v.image[K],!0,o.maxCubemapSize):me[K]=re?v.image[K].image:v.image[K],me[K]=ut(v,me[K]);const De=me[0],we=r.convert(v.format,v.colorSpace),ue=r.convert(v.type),Oe=E(v.internalFormat,we,ue,v.colorSpace),D=v.isVideoTexture!==!0,ae=X.__version===void 0||q===!0,ce=j.dataReady;let Se=R(v,De);ge(e.TEXTURE_CUBE_MAP,v);let ie;if(be){D&&ae&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Se,Oe,De.width,De.height);for(let K=0;K<6;K++){ie=me[K].mipmaps;for(let xe=0;xe<ie.length;xe++){const Ne=ie[xe];v.format!==Gt?we!==null?D?ce&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,0,0,Ne.width,Ne.height,we,Ne.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,Oe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ce&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,0,0,Ne.width,Ne.height,we,ue,Ne.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,Oe,Ne.width,Ne.height,0,we,ue,Ne.data)}}}else{if(ie=v.mipmaps,D&&ae){ie.length>0&&Se++;const K=at(me[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Se,Oe,K.width,K.height)}for(let K=0;K<6;K++)if(re){D?ce&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,me[K].width,me[K].height,we,ue,me[K].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Oe,me[K].width,me[K].height,0,we,ue,me[K].data);for(let xe=0;xe<ie.length;xe++){const je=ie[xe].image[K].image;D?ce&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,0,0,je.width,je.height,we,ue,je.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,Oe,je.width,je.height,0,we,ue,je.data)}}else{D?ce&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,we,ue,me[K]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Oe,we,ue,me[K]);for(let xe=0;xe<ie.length;xe++){const Ne=ie[xe];D?ce&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,0,0,we,ue,Ne.image[K]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,Oe,we,ue,Ne.image[K])}}}l(v)&&c(e.TEXTURE_CUBE_MAP),X.__version=j.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function le(C,v,H,q,j,X){const Ce=r.convert(H.format,H.colorSpace),se=r.convert(H.type),Ae=E(H.internalFormat,Ce,se,H.colorSpace),be=i.get(v),re=i.get(H);if(re.__renderTarget=v,!be.__hasExternalTextures){const me=Math.max(1,v.width>>X),De=Math.max(1,v.height>>X);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?t.texImage3D(j,X,Ae,me,De,v.depth,0,Ce,se,null):t.texImage2D(j,X,Ae,me,De,0,Ce,se,null)}t.bindFramebuffer(e.FRAMEBUFFER,C),Ee(v)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,j,re.__webglTexture,0,Qe(v)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,q,j,re.__webglTexture,X),t.bindFramebuffer(e.FRAMEBUFFER,null)}function te(C,v,H){if(e.bindRenderbuffer(e.RENDERBUFFER,C),v.depthBuffer){const q=v.depthTexture,j=q&&q.isDepthTexture?q.type:null,X=h(v.stencilBuffer,j),Ce=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=Qe(v);Ee(v)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se,X,v.width,v.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,se,X,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,X,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ce,e.RENDERBUFFER,C)}else{const q=v.textures;for(let j=0;j<q.length;j++){const X=q[j],Ce=r.convert(X.format,X.colorSpace),se=r.convert(X.type),Ae=E(X.internalFormat,Ce,se,X.colorSpace),be=Qe(v);H&&Ee(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,be,Ae,v.width,v.height):Ee(v)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be,Ae,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,Ae,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(v.depthTexture);q.__renderTarget=v,(!q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);const j=q.__webglTexture,X=Qe(v);if(v.depthTexture.format===eo)Ee(v)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(v.depthTexture.format===ni)Ee(v)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function qe(C){const v=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){const q=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){const j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",j)};q.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=q}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const q=C.texture.mipmaps;q&&q.length>0?fe(v.__webglFramebuffer[0],C):fe(v.__webglFramebuffer,C)}else if(H){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=e.createRenderbuffer(),te(v.__webglDepthbuffer[q],C,!1);else{const j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[q];e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,X)}}else{const q=C.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),te(v.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,X)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Fe(C,v,H){const q=i.get(C);v!==void 0&&le(q.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&qe(C)}function P(C){const v=C.texture,H=i.get(C),q=i.get(v);C.addEventListener("dispose",w);const j=C.textures,X=C.isWebGLCubeRenderTarget===!0,Ce=j.length>1;if(Ce||(q.__webglTexture===void 0&&(q.__webglTexture=e.createTexture()),q.__version=v.version,a.memory.textures++),X){H.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[se]=[];for(let Ae=0;Ae<v.mipmaps.length;Ae++)H.__webglFramebuffer[se][Ae]=e.createFramebuffer()}else H.__webglFramebuffer[se]=e.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)H.__webglFramebuffer[se]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(Ce)for(let se=0,Ae=j.length;se<Ae;se++){const be=i.get(j[se]);be.__webglTexture===void 0&&(be.__webglTexture=e.createTexture(),a.memory.textures++)}if(C.samples>0&&Ee(C)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let se=0;se<j.length;se++){const Ae=j[se];H.__webglColorRenderbuffer[se]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[se]);const be=r.convert(Ae.format,Ae.colorSpace),re=r.convert(Ae.type),me=E(Ae.internalFormat,be,re,Ae.colorSpace,C.isXRRenderTarget===!0),De=Qe(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,De,me,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.RENDERBUFFER,H.__webglColorRenderbuffer[se])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),te(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(X){t.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),ge(e.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ae=0;Ae<v.mipmaps.length;Ae++)le(H.__webglFramebuffer[se][Ae],C,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae);else le(H.__webglFramebuffer[se],C,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);l(v)&&c(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let se=0,Ae=j.length;se<Ae;se++){const be=j[se],re=i.get(be);let me=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(me,re.__webglTexture),ge(me,be),le(H.__webglFramebuffer,C,be,e.COLOR_ATTACHMENT0+se,me,0),l(be)&&c(me)}t.unbindTexture()}else{let se=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(se,q.__webglTexture),ge(se,v),v.mipmaps&&v.mipmaps.length>0)for(let Ae=0;Ae<v.mipmaps.length;Ae++)le(H.__webglFramebuffer[Ae],C,v,e.COLOR_ATTACHMENT0,se,Ae);else le(H.__webglFramebuffer,C,v,e.COLOR_ATTACHMENT0,se,0);l(v)&&c(se),t.unbindTexture()}C.depthBuffer&&qe(C)}function Be(C){const v=C.textures;for(let H=0,q=v.length;H<q;H++){const j=v[H];if(l(j)){const X=b(C),Ce=i.get(j).__webglTexture;t.bindTexture(X,Ce),c(X),t.unbindTexture()}}}const Te=[],ke=[];function Re(C){if(C.samples>0){if(Ee(C)===!1){const v=C.textures,H=C.width,q=C.height;let j=e.COLOR_BUFFER_BIT;const X=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ce=i.get(C),se=v.length>1;if(se)for(let be=0;be<v.length;be++)t.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Ae=C.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let be=0;be<v.length;be++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),se){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ce.__webglColorRenderbuffer[be]);const re=i.get(v[be]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,re,0)}e.blitFramebuffer(0,0,H,q,0,0,H,q,j,e.NEAREST),u===!0&&(Te.length=0,ke.length=0,Te.push(e.COLOR_ATTACHMENT0+be),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Te.push(X),ke.push(X),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ke)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),se)for(let be=0;be<v.length;be++){t.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,Ce.__webglColorRenderbuffer[be]);const re=i.get(v[be]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.TEXTURE_2D,re,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&u){const v=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function Qe(C){return Math.min(o.maxSamples,C.samples)}function Ee(C){const v=i.get(C);return C.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ge(C){const v=a.render.frame;_.get(C)!==v&&(_.set(C,v),C.update())}function ut(C,v){const H=C.colorSpace,q=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==li&&H!==pn&&(ct.getTransfer(H)===tt?(q!==Gt||j!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),v}function at(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(d.width=C.naturalWidth||C.width,d.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(d.width=C.displayWidth,d.height=C.displayHeight):(d.width=C.width,d.height=C.height),d}this.allocateTextureUnit=z,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=F,this.setTexture3D=Z,this.setTextureCube=U,this.rebindTextures=Fe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Ee}function zu(e,n){function t(i,o=pn){let r;const a=ct.getTransfer(o);if(i===ln)return e.UNSIGNED_BYTE;if(i===Gr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===kr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ss)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===cs)return e.BYTE;if(i===ls)return e.SHORT;if(i===oi)return e.UNSIGNED_SHORT;if(i===Vr)return e.INT;if(i===Un)return e.UNSIGNED_INT;if(i===nn)return e.FLOAT;if(i===ci)return e.HALF_FLOAT;if(i===fs)return e.ALPHA;if(i===ds)return e.RGB;if(i===Gt)return e.RGBA;if(i===eo)return e.DEPTH_COMPONENT;if(i===ni)return e.DEPTH_STENCIL;if(i===us)return e.RED;if(i===zr)return e.RED_INTEGER;if(i===ps)return e.RG;if(i===Wr)return e.RG_INTEGER;if(i===Xr)return e.RGBA_INTEGER;if(i===gi||i===vi||i===Si||i===Ei)if(a===tt)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gi)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Si)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ei)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gi)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Si)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ei)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_o||i===go||i===vo||i===So)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eo||i===Mo||i===xo)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Eo||i===Mo)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===To||i===Ao||i===Ro||i===bo||i===wo||i===Co||i===yo||i===Po||i===Lo||i===Do||i===Uo||i===Io||i===No||i===Oo)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===To)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ao)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ro)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Co)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Po)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Do)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Io)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===No)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mi||i===Fo||i===Bo)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Mi)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hs||i===Ho||i===Go||i===ko)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mi)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}class aa extends Zr{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}}const Wu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xu=`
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

}`;class qu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new aa(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Ft({vertexShader:Wu,fragmentShader:Xu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new On(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yu extends ba{constructor(n,t){super();const i=this;let o=null,r=1,a=null,s="local-floor",u=1,d=null,_=null,g=null,f=null,m=null,x=null;const p=new qu,l={},c=t.getContextAttributes();let b=null,E=null;const h=[],R=[],T=new pt;let w=null;const L=new yn;L.viewport=new Tt;const A=new yn;A.viewport=new Tt;const S=[L,A],y=new wa;let I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Y=h[G];return Y===void 0&&(Y=new mi,h[G]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(G){let Y=h[G];return Y===void 0&&(Y=new mi,h[G]=Y),Y.getGripSpace()},this.getHand=function(G){let Y=h[G];return Y===void 0&&(Y=new mi,h[G]=Y),Y.getHandSpace()};function B(G){const Y=R.indexOf(G.inputSource);if(Y===-1)return;const Q=h[Y];Q!==void 0&&(Q.update(G.inputSource,G.frame,d||a),Q.dispatchEvent({type:G.type,data:G.inputSource}))}function W(){o.removeEventListener("select",B),o.removeEventListener("selectstart",B),o.removeEventListener("selectend",B),o.removeEventListener("squeeze",B),o.removeEventListener("squeezestart",B),o.removeEventListener("squeezeend",B),o.removeEventListener("end",W),o.removeEventListener("inputsourceschange",F);for(let G=0;G<h.length;G++){const Y=R[G];Y!==null&&(R[G]=null,h[G].disconnect(Y))}I=null,z=null,p.reset();for(const G in l)delete l[G];n.setRenderTarget(b),m=null,f=null,g=null,o=null,E=null,ne.stop(),i.isPresenting=!1,n.setPixelRatio(w),n.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(G){d=G},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return g},this.getFrame=function(){return x},this.getSession=function(){return o},this.setSession=async function(G){if(o=G,o!==null){if(b=n.getRenderTarget(),o.addEventListener("select",B),o.addEventListener("selectstart",B),o.addEventListener("selectend",B),o.addEventListener("squeeze",B),o.addEventListener("squeezestart",B),o.addEventListener("squeezeend",B),o.addEventListener("end",W),o.addEventListener("inputsourceschange",F),c.xrCompatible!==!0&&await t.makeXRCompatible(),w=n.getPixelRatio(),n.getSize(T),typeof XRWebGLBinding<"u"&&(g=new XRWebGLBinding(o,t)),g!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,le=null,te=null;c.depth&&(te=c.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=c.stencil?ni:eo,le=c.stencil?Dn:Un);const fe={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};f=g.createProjectionLayer(fe),o.updateRenderState({layers:[f]}),n.setPixelRatio(1),n.setSize(f.textureWidth,f.textureHeight,!1),E=new En(f.textureWidth,f.textureHeight,{format:Gt,type:ln,depthTexture:new Fr(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:c.stencil,colorSpace:n.outputColorSpace,samples:c.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Q={antialias:c.antialias,alpha:!0,depth:c.depth,stencil:c.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(o,t,Q),o.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new En(m.framebufferWidth,m.framebufferHeight,{format:Gt,type:ln,colorSpace:n.outputColorSpace,stencilBuffer:c.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(u),d=null,a=await o.requestReferenceSpace(s),ne.setContext(o),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function F(G){for(let Y=0;Y<G.removed.length;Y++){const Q=G.removed[Y],le=R.indexOf(Q);le>=0&&(R[le]=null,h[le].disconnect(Q))}for(let Y=0;Y<G.added.length;Y++){const Q=G.added[Y];let le=R.indexOf(Q);if(le===-1){for(let fe=0;fe<h.length;fe++)if(fe>=R.length){R.push(Q),le=fe;break}else if(R[fe]===null){R[fe]=Q,le=fe;break}if(le===-1)break}const te=h[le];te&&te.connect(Q)}}const Z=new Ie,U=new Ie;function J(G,Y,Q){Z.setFromMatrixPosition(Y.matrixWorld),U.setFromMatrixPosition(Q.matrixWorld);const le=Z.distanceTo(U),te=Y.projectionMatrix.elements,fe=Q.projectionMatrix.elements,qe=te[14]/(te[10]-1),Fe=te[14]/(te[10]+1),P=(te[9]+1)/te[5],Be=(te[9]-1)/te[5],Te=(te[8]-1)/te[0],ke=(fe[8]+1)/fe[0],Re=qe*Te,Qe=qe*ke,Ee=le/(-Te+ke),Ge=Ee*-Te;if(Y.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ge),G.translateZ(Ee),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),te[10]===-1)G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const ut=qe+Ee,at=Fe+Ee,C=Re-Ge,v=Qe+(le-Ge),H=P*Fe/at*ut,q=Be*Fe/at*ut;G.projectionMatrix.makePerspective(C,v,H,q,ut,at),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function $(G,Y){Y===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Y.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(o===null)return;let Y=G.near,Q=G.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(Q=p.depthFar)),y.near=A.near=L.near=Y,y.far=A.far=L.far=Q,(I!==y.near||z!==y.far)&&(o.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,z=y.far),y.layers.mask=G.layers.mask|6,L.layers.mask=y.layers.mask&3,A.layers.mask=y.layers.mask&5;const le=G.parent,te=y.cameras;$(y,le);for(let fe=0;fe<te.length;fe++)$(te[fe],le);te.length===2?J(y,L,A):y.projectionMatrix.copy(L.projectionMatrix),ee(G,y,le)};function ee(G,Y,Q){Q===null?G.matrix.copy(Y.matrixWorld):(G.matrix.copy(Q.matrixWorld),G.matrix.invert(),G.matrix.multiply(Y.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ca*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return u},this.setFoveation=function(G){u=G,f!==null&&(f.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(y)},this.getCameraTexture=function(G){return l[G]};let ge=null;function ve(G,Y){if(_=Y.getViewerPose(d||a),x=Y,_!==null){const Q=_.views;m!==null&&(n.setRenderTargetFramebuffer(E,m.framebuffer),n.setRenderTarget(E));let le=!1;Q.length!==y.cameras.length&&(y.cameras.length=0,le=!0);for(let Fe=0;Fe<Q.length;Fe++){const P=Q[Fe];let Be=null;if(m!==null)Be=m.getViewport(P);else{const ke=g.getViewSubImage(f,P);Be=ke.viewport,Fe===0&&(n.setRenderTargetTextures(E,ke.colorTexture,ke.depthStencilTexture),n.setRenderTarget(E))}let Te=S[Fe];Te===void 0&&(Te=new yn,Te.layers.enable(Fe),Te.viewport=new Tt,S[Fe]=Te),Te.matrix.fromArray(P.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(P.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Be.x,Be.y,Be.width,Be.height),Fe===0&&(y.matrix.copy(Te.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),le===!0&&y.cameras.push(Te)}const te=o.enabledFeatures;if(te&&te.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&g){const Fe=g.getDepthInformation(Q[0]);Fe&&Fe.isValid&&Fe.texture&&p.init(Fe,o.renderState)}if(te&&te.includes("camera-access")&&(n.state.unbindTexture(),g))for(let Fe=0;Fe<Q.length;Fe++){const P=Q[Fe].camera;if(P){let Be=l[P];Be||(Be=new aa,l[P]=Be);const Te=g.getCameraImage(P);Be.sourceTexture=Te}}}for(let Q=0;Q<h.length;Q++){const le=R[Q],te=h[Q];le!==null&&te!==void 0&&te.update(le,Y,d||a)}ge&&ge(G,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),x=null}const ne=new ta;ne.setAnimationLoop(ve),this.setAnimationLoop=function(G){ge=G},this.dispose=function(){}}}const Zt=new Kr,Ku=new Sn;function Zu(e,n){function t(l,c){l.matrixAutoUpdate===!0&&l.updateMatrix(),c.value.copy(l.matrix)}function i(l,c){c.color.getRGB(l.fogColor.value,Yr(e)),c.isFog?(l.fogNear.value=c.near,l.fogFar.value=c.far):c.isFogExp2&&(l.fogDensity.value=c.density)}function o(l,c,b,E,h){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(l,c):c.isMeshToonMaterial?(r(l,c),g(l,c)):c.isMeshPhongMaterial?(r(l,c),_(l,c)):c.isMeshStandardMaterial?(r(l,c),f(l,c),c.isMeshPhysicalMaterial&&m(l,c,h)):c.isMeshMatcapMaterial?(r(l,c),x(l,c)):c.isMeshDepthMaterial?r(l,c):c.isMeshDistanceMaterial?(r(l,c),p(l,c)):c.isMeshNormalMaterial?r(l,c):c.isLineBasicMaterial?(a(l,c),c.isLineDashedMaterial&&s(l,c)):c.isPointsMaterial?u(l,c,b,E):c.isSpriteMaterial?d(l,c):c.isShadowMaterial?(l.color.value.copy(c.color),l.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(l,c){l.opacity.value=c.opacity,c.color&&l.diffuse.value.copy(c.color),c.emissive&&l.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(l.map.value=c.map,t(c.map,l.mapTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.bumpMap&&(l.bumpMap.value=c.bumpMap,t(c.bumpMap,l.bumpMapTransform),l.bumpScale.value=c.bumpScale,c.side===Ct&&(l.bumpScale.value*=-1)),c.normalMap&&(l.normalMap.value=c.normalMap,t(c.normalMap,l.normalMapTransform),l.normalScale.value.copy(c.normalScale),c.side===Ct&&l.normalScale.value.negate()),c.displacementMap&&(l.displacementMap.value=c.displacementMap,t(c.displacementMap,l.displacementMapTransform),l.displacementScale.value=c.displacementScale,l.displacementBias.value=c.displacementBias),c.emissiveMap&&(l.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,l.emissiveMapTransform)),c.specularMap&&(l.specularMap.value=c.specularMap,t(c.specularMap,l.specularMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest);const b=n.get(c),E=b.envMap,h=b.envMapRotation;E&&(l.envMap.value=E,Zt.copy(h),Zt.x*=-1,Zt.y*=-1,Zt.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Zt.y*=-1,Zt.z*=-1),l.envMapRotation.value.setFromMatrix4(Ku.makeRotationFromEuler(Zt)),l.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,l.reflectivity.value=c.reflectivity,l.ior.value=c.ior,l.refractionRatio.value=c.refractionRatio),c.lightMap&&(l.lightMap.value=c.lightMap,l.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,l.lightMapTransform)),c.aoMap&&(l.aoMap.value=c.aoMap,l.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,l.aoMapTransform))}function a(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,c.map&&(l.map.value=c.map,t(c.map,l.mapTransform))}function s(l,c){l.dashSize.value=c.dashSize,l.totalSize.value=c.dashSize+c.gapSize,l.scale.value=c.scale}function u(l,c,b,E){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.size.value=c.size*b,l.scale.value=E*.5,c.map&&(l.map.value=c.map,t(c.map,l.uvTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)}function d(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.rotation.value=c.rotation,c.map&&(l.map.value=c.map,t(c.map,l.mapTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)}function _(l,c){l.specular.value.copy(c.specular),l.shininess.value=Math.max(c.shininess,1e-4)}function g(l,c){c.gradientMap&&(l.gradientMap.value=c.gradientMap)}function f(l,c){l.metalness.value=c.metalness,c.metalnessMap&&(l.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,l.metalnessMapTransform)),l.roughness.value=c.roughness,c.roughnessMap&&(l.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,l.roughnessMapTransform)),c.envMap&&(l.envMapIntensity.value=c.envMapIntensity)}function m(l,c,b){l.ior.value=c.ior,c.sheen>0&&(l.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),l.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(l.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,l.sheenColorMapTransform)),c.sheenRoughnessMap&&(l.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,l.sheenRoughnessMapTransform))),c.clearcoat>0&&(l.clearcoat.value=c.clearcoat,l.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(l.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,l.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(l.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Ct&&l.clearcoatNormalScale.value.negate())),c.dispersion>0&&(l.dispersion.value=c.dispersion),c.iridescence>0&&(l.iridescence.value=c.iridescence,l.iridescenceIOR.value=c.iridescenceIOR,l.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(l.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,l.iridescenceMapTransform)),c.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),c.transmission>0&&(l.transmission.value=c.transmission,l.transmissionSamplerMap.value=b.texture,l.transmissionSamplerSize.value.set(b.width,b.height),c.transmissionMap&&(l.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,l.transmissionMapTransform)),l.thickness.value=c.thickness,c.thicknessMap&&(l.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=c.attenuationDistance,l.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(l.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(l.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=c.specularIntensity,l.specularColor.value.copy(c.specularColor),c.specularColorMap&&(l.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,l.specularColorMapTransform)),c.specularIntensityMap&&(l.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,l.specularIntensityMapTransform))}function x(l,c){c.matcap&&(l.matcap.value=c.matcap)}function p(l,c){const b=n.get(c).light;l.referencePosition.value.setFromMatrixPosition(b.matrixWorld),l.nearDistance.value=b.shadow.camera.near,l.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function $u(e,n,t,i){let o={},r={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function u(b,E){const h=E.program;i.uniformBlockBinding(b,h)}function d(b,E){let h=o[b.id];h===void 0&&(x(b),h=_(b),o[b.id]=h,b.addEventListener("dispose",l));const R=E.program;i.updateUBOMapping(b,R);const T=n.render.frame;r[b.id]!==T&&(f(b),r[b.id]=T)}function _(b){const E=g();b.__bindingPointIndex=E;const h=e.createBuffer(),R=b.__size,T=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,h),e.bufferData(e.UNIFORM_BUFFER,R,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,E,h),h}function g(){for(let b=0;b<s;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const E=o[b.id],h=b.uniforms,R=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let T=0,w=h.length;T<w;T++){const L=Array.isArray(h[T])?h[T]:[h[T]];for(let A=0,S=L.length;A<S;A++){const y=L[A];if(m(y,T,A,R)===!0){const I=y.__offset,z=Array.isArray(y.value)?y.value:[y.value];let B=0;for(let W=0;W<z.length;W++){const F=z[W],Z=p(F);typeof F=="number"||typeof F=="boolean"?(y.__data[0]=F,e.bufferSubData(e.UNIFORM_BUFFER,I+B,y.__data)):F.isMatrix3?(y.__data[0]=F.elements[0],y.__data[1]=F.elements[1],y.__data[2]=F.elements[2],y.__data[3]=0,y.__data[4]=F.elements[3],y.__data[5]=F.elements[4],y.__data[6]=F.elements[5],y.__data[7]=0,y.__data[8]=F.elements[6],y.__data[9]=F.elements[7],y.__data[10]=F.elements[8],y.__data[11]=0):(F.toArray(y.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,I,y.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(b,E,h,R){const T=b.value,w=E+"_"+h;if(R[w]===void 0)return typeof T=="number"||typeof T=="boolean"?R[w]=T:R[w]=T.clone(),!0;{const L=R[w];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return R[w]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function x(b){const E=b.uniforms;let h=0;const R=16;for(let w=0,L=E.length;w<L;w++){const A=Array.isArray(E[w])?E[w]:[E[w]];for(let S=0,y=A.length;S<y;S++){const I=A[S],z=Array.isArray(I.value)?I.value:[I.value];for(let B=0,W=z.length;B<W;B++){const F=z[B],Z=p(F),U=h%R,J=U%Z.boundary,$=U+J;h+=J,$!==0&&R-$<Z.storage&&(h+=R-$),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=h,h+=Z.storage}}}const T=h%R;return T>0&&(h+=R-T),b.__size=h,b.__cache={},this}function p(b){const E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function l(b){const E=b.target;E.removeEventListener("dispose",l);const h=a.indexOf(E.__bindingPointIndex);a.splice(h,1),e.deleteBuffer(o[E.id]),delete o[E.id],delete r[E.id]}function c(){for(const b in o)e.deleteBuffer(o[b]);a=[],o={},r={}}return{bind:u,update:d,dispose:c}}class Qu{constructor(n={}){const{canvas:t=Ta(),context:i=null,depth:o=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1}=n;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const x=new Uint32Array(4),p=new Int32Array(4);let l=null,c=null;const b=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const h=this;let R=!1;this._outputColorSpace=si;let T=0,w=0,L=null,A=-1,S=null;const y=new Tt,I=new Tt;let z=null;const B=new pe(0);let W=0,F=t.width,Z=t.height,U=1,J=null,$=null;const ee=new Tt(0,0,F,Z),ge=new Tt(0,0,F,Z);let ve=!1;const ne=new Or;let G=!1,Y=!1;const Q=new Sn,le=new Ie,te=new Tt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Fe(){return L===null?U:1}let P=i;function Be(M,N){return t.getContext(M,N)}try{const M={alpha:!0,depth:o,stencil:r,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Aa}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ie,!1),P===null){const N="webgl2";if(P=Be(N,M),P===null)throw Be(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Te,ke,Re,Qe,Ee,Ge,ut,at,C,v,H,q,j,X,Ce,se,Ae,be,re,me,De,we,ue,Oe;function D(){Te=new sd(P),Te.init(),we=new zu(P,Te),ke=new ed(P,Te,n,we),Re=new ku(P,Te),ke.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),Qe=new fd(P),Ee=new Cu,Ge=new Vu(P,Te,Re,Ee,ke,we,Qe),ut=new nd(h),at=new ad(h),C=new mc(P),ue=new Jf(P,C),v=new cd(P,C,Qe,ue),H=new ud(P,v,C,Qe),re=new dd(P,ke,Ge),se=new td(Ee),q=new wu(h,ut,at,Te,ke,ue,se),j=new Zu(h,Ee),X=new Pu,Ce=new Ou(Te),be=new Qf(h,ut,at,Re,H,m,u),Ae=new Hu(h,H,ke),Oe=new $u(P,Qe,ke,Re),me=new jf(P,Te,Qe),De=new ld(P,Te,Qe),Qe.programs=q.programs,h.capabilities=ke,h.extensions=Te,h.properties=Ee,h.renderLists=X,h.shadowMap=Ae,h.state=Re,h.info=Qe}D();const ae=new Yu(h,P);this.xr=ae,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const M=Te.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Te.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(M){M!==void 0&&(U=M,this.setSize(F,Z,!1))},this.getSize=function(M){return M.set(F,Z)},this.setSize=function(M,N,k=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=M,Z=N,t.width=Math.floor(M*U),t.height=Math.floor(N*U),k===!0&&(t.style.width=M+"px",t.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(F*U,Z*U).floor()},this.setDrawingBufferSize=function(M,N,k){F=M,Z=N,U=k,t.width=Math.floor(M*k),t.height=Math.floor(N*k),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(y)},this.getViewport=function(M){return M.copy(ee)},this.setViewport=function(M,N,k,V){M.isVector4?ee.set(M.x,M.y,M.z,M.w):ee.set(M,N,k,V),Re.viewport(y.copy(ee).multiplyScalar(U).round())},this.getScissor=function(M){return M.copy(ge)},this.setScissor=function(M,N,k,V){M.isVector4?ge.set(M.x,M.y,M.z,M.w):ge.set(M,N,k,V),Re.scissor(I.copy(ge).multiplyScalar(U).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(M){Re.setScissorTest(ve=M)},this.setOpaqueSort=function(M){J=M},this.setTransparentSort=function(M){$=M},this.getClearColor=function(M){return M.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,k=!0){let V=0;if(M){let O=!1;if(L!==null){const oe=L.texture.format;O=oe===Xr||oe===Wr||oe===zr}if(O){const oe=L.texture.type,he=oe===ln||oe===Un||oe===oi||oe===Dn||oe===Gr||oe===kr,Me=be.getClearColor(),_e=be.getClearAlpha(),Le=Me.r,Ue=Me.g,ye=Me.b;he?(x[0]=Le,x[1]=Ue,x[2]=ye,x[3]=_e,P.clearBufferuiv(P.COLOR,0,x)):(p[0]=Le,p[1]=Ue,p[2]=ye,p[3]=_e,P.clearBufferiv(P.COLOR,0,p))}else V|=P.COLOR_BUFFER_BIT}N&&(V|=P.DEPTH_BUFFER_BIT),k&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),be.dispose(),X.dispose(),Ce.dispose(),Ee.dispose(),ut.dispose(),at.dispose(),H.dispose(),ue.dispose(),Oe.dispose(),q.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",It),ae.removeEventListener("sessionend",co),qt.stop()};function ce(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const M=Qe.autoReset,N=Ae.enabled,k=Ae.autoUpdate,V=Ae.needsUpdate,O=Ae.type;D(),Qe.autoReset=M,Ae.enabled=N,Ae.autoUpdate=k,Ae.needsUpdate=V,Ae.type=O}function ie(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function K(M){const N=M.target;N.removeEventListener("dispose",K),xe(N)}function xe(M){Ne(M),Ee.remove(M)}function Ne(M){const N=Ee.get(M).programs;N!==void 0&&(N.forEach(function(k){q.releaseProgram(k)}),M.isShaderMaterial&&q.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,k,V,O,oe){N===null&&(N=fe);const he=O.isMesh&&O.matrixWorld.determinant()<0,Me=ga(M,N,k,V,O);Re.setMaterial(V,he);let _e=k.index,Le=1;if(V.wireframe===!0){if(_e=v.getWireframeAttribute(k),_e===void 0)return;Le=2}const Ue=k.drawRange,ye=k.attributes.position;let Ve=Ue.start*Le,Ze=(Ue.start+Ue.count)*Le;oe!==null&&(Ve=Math.max(Ve,oe.start*Le),Ze=Math.min(Ze,(oe.start+oe.count)*Le)),_e!==null?(Ve=Math.max(Ve,0),Ze=Math.min(Ze,_e.count)):ye!=null&&(Ve=Math.max(Ve,0),Ze=Math.min(Ze,ye.count));const rt=Ze-Ve;if(rt<0||rt===1/0)return;ue.setup(O,V,Me,k,_e);let et,Je=me;if(_e!==null&&(et=C.get(_e),Je=De,Je.setIndex(et)),O.isMesh)V.wireframe===!0?(Re.setLineWidth(V.wireframeLinewidth*Fe()),Je.setMode(P.LINES)):Je.setMode(P.TRIANGLES);else if(O.isLine){let Pe=V.linewidth;Pe===void 0&&(Pe=1),Re.setLineWidth(Pe*Fe()),O.isLineSegments?Je.setMode(P.LINES):O.isLineLoop?Je.setMode(P.LINE_LOOP):Je.setMode(P.LINE_STRIP)}else O.isPoints?Je.setMode(P.POINTS):O.isSprite&&Je.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Jn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))Je.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Pe=O._multiDrawStarts,nt=O._multiDrawCounts,ze=O._multiDrawCount,At=_e?C.get(_e).bytesPerElement:1,fn=Ee.get(V).currentProgram.getUniforms();for(let Rt=0;Rt<ze;Rt++)fn.setValue(P,"_gl_DrawID",Rt),Je.render(Pe[Rt]/At,nt[Rt])}else if(O.isInstancedMesh)Je.renderInstances(Ve,rt,O.count);else if(k.isInstancedBufferGeometry){const Pe=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,nt=Math.min(k.instanceCount,Pe);Je.renderInstances(Ve,rt,nt)}else Je.render(Ve,rt)};function je(M,N,k){M.transparent===!0&&M.side===vt&&M.forceSinglePass===!1?(M.side=Ct,M.needsUpdate=!0,Bn(M,N,k),M.side=Ln,M.needsUpdate=!0,Bn(M,N,k),M.side=vt):Bn(M,N,k)}this.compile=function(M,N,k=null){k===null&&(k=M),c=Ce.get(k),c.init(N),E.push(c),k.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(c.pushLight(O),O.castShadow&&c.pushShadow(O))}),M!==k&&M.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(c.pushLight(O),O.castShadow&&c.pushShadow(O))}),c.setupLights();const V=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const oe=O.material;if(oe)if(Array.isArray(oe))for(let he=0;he<oe.length;he++){const Me=oe[he];je(Me,k,O),V.add(Me)}else je(oe,k,O),V.add(oe)}),c=E.pop(),V},this.compileAsync=function(M,N,k=null){const V=this.compile(M,N,k);return new Promise(O=>{function oe(){if(V.forEach(function(he){Ee.get(he).currentProgram.isReady()&&V.delete(he)}),V.size===0){O(M);return}setTimeout(oe,10)}Te.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Ye=null;function Bt(M){Ye&&Ye(M)}function It(){qt.stop()}function co(){qt.start()}const qt=new ta;qt.setAnimationLoop(Bt),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(M){Ye=M,ae.setAnimationLoop(M),M===null?qt.stop():qt.start()},ae.addEventListener("sessionstart",It),ae.addEventListener("sessionend",co),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),M.isScene===!0&&M.onBeforeRender(h,M,N,L),c=Ce.get(M,E.length),c.init(N),E.push(c),Q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ne.setFromProjectionMatrix(Q,mo,N.reversedDepth),Y=this.localClippingEnabled,G=se.init(this.clippingPlanes,Y),l=X.get(M,b.length),l.init(),b.push(l),ae.enabled===!0&&ae.isPresenting===!0){const oe=h.xr.getDepthSensingMesh();oe!==null&&pi(oe,N,-1/0,h.sortObjects)}pi(M,N,0,h.sortObjects),l.finish(),h.sortObjects===!0&&l.sort(J,$),qe=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,qe&&be.addToRenderList(l,M),this.info.render.frame++,G===!0&&se.beginShadows();const k=c.state.shadowsArray;Ae.render(k,M,N),G===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=l.opaque,O=l.transmissive;if(c.setupLights(),N.isArrayCamera){const oe=N.cameras;if(O.length>0)for(let he=0,Me=oe.length;he<Me;he++){const _e=oe[he];fo(V,O,M,_e)}qe&&be.render(M);for(let he=0,Me=oe.length;he<Me;he++){const _e=oe[he];lo(l,M,_e,_e.viewport)}}else O.length>0&&fo(V,O,M,N),qe&&be.render(M),lo(l,M,N);L!==null&&w===0&&(Ge.updateMultisampleRenderTarget(L),Ge.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(h,M,N),ue.resetDefaultState(),A=-1,S=null,E.pop(),E.length>0?(c=E[E.length-1],G===!0&&se.setGlobalState(h.clippingPlanes,c.state.camera)):c=null,b.pop(),b.length>0?l=b[b.length-1]:l=null};function pi(M,N,k,V){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)c.pushLight(M),M.castShadow&&c.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ne.intersectsSprite(M)){V&&te.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Q);const he=H.update(M),Me=M.material;Me.visible&&l.push(M,he,Me,k,te.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ne.intersectsObject(M))){const he=H.update(M),Me=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),te.copy(M.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),te.copy(he.boundingSphere.center)),te.applyMatrix4(M.matrixWorld).applyMatrix4(Q)),Array.isArray(Me)){const _e=he.groups;for(let Le=0,Ue=_e.length;Le<Ue;Le++){const ye=_e[Le],Ve=Me[ye.materialIndex];Ve&&Ve.visible&&l.push(M,he,Ve,k,te.z,ye)}}else Me.visible&&l.push(M,he,Me,k,te.z,null)}}const oe=M.children;for(let he=0,Me=oe.length;he<Me;he++)pi(oe[he],N,k,V)}function lo(M,N,k,V){const O=M.opaque,oe=M.transmissive,he=M.transparent;c.setupLightsView(k),G===!0&&se.setGlobalState(h.clippingPlanes,k),V&&Re.viewport(y.copy(V)),O.length>0&&Fn(O,N,k),oe.length>0&&Fn(oe,N,k),he.length>0&&Fn(he,N,k),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function fo(M,N,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[V.id]===void 0&&(c.state.transmissionRenderTarget[V.id]=new En(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?ci:ln,minFilter:bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const oe=c.state.transmissionRenderTarget[V.id],he=V.viewport||y;oe.setSize(he.z*h.transmissionResolutionScale,he.w*h.transmissionResolutionScale);const Me=h.getRenderTarget(),_e=h.getActiveCubeFace(),Le=h.getActiveMipmapLevel();h.setRenderTarget(oe),h.getClearColor(B),W=h.getClearAlpha(),W<1&&h.setClearColor(16777215,.5),h.clear(),qe&&be.render(k);const Ue=h.toneMapping;h.toneMapping=zt;const ye=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),c.setupLightsView(V),G===!0&&se.setGlobalState(h.clippingPlanes,V),Fn(M,k,V),Ge.updateMultisampleRenderTarget(oe),Ge.updateRenderTargetMipmap(oe),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Ze=0,rt=N.length;Ze<rt;Ze++){const et=N[Ze],Je=et.object,Pe=et.geometry,nt=et.material,ze=et.group;if(nt.side===vt&&Je.layers.test(V.layers)){const At=nt.side;nt.side=Ct,nt.needsUpdate=!0,uo(Je,k,V,Pe,nt,ze),nt.side=At,nt.needsUpdate=!0,Ve=!0}}Ve===!0&&(Ge.updateMultisampleRenderTarget(oe),Ge.updateRenderTargetMipmap(oe))}h.setRenderTarget(Me,_e,Le),h.setClearColor(B,W),ye!==void 0&&(V.viewport=ye),h.toneMapping=Ue}function Fn(M,N,k){const V=N.isScene===!0?N.overrideMaterial:null;for(let O=0,oe=M.length;O<oe;O++){const he=M[O],Me=he.object,_e=he.geometry,Le=he.group;let Ue=he.material;Ue.allowOverride===!0&&V!==null&&(Ue=V),Me.layers.test(k.layers)&&uo(Me,N,k,_e,Ue,Le)}}function uo(M,N,k,V,O,oe){M.onBeforeRender(h,N,k,V,O,oe),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(h,N,k,V,M,oe),O.transparent===!0&&O.side===vt&&O.forceSinglePass===!1?(O.side=Ct,O.needsUpdate=!0,h.renderBufferDirect(k,N,V,O,M,oe),O.side=Ln,O.needsUpdate=!0,h.renderBufferDirect(k,N,V,O,M,oe),O.side=vt):h.renderBufferDirect(k,N,V,O,M,oe),M.onAfterRender(h,N,k,V,O,oe)}function Bn(M,N,k){N.isScene!==!0&&(N=fe);const V=Ee.get(M),O=c.state.lights,oe=c.state.shadowsArray,he=O.state.version,Me=q.getParameters(M,O.state,oe,N,k),_e=q.getProgramCacheKey(Me);let Le=V.programs;V.environment=M.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(M.isMeshStandardMaterial?at:ut).get(M.envMap||V.environment),V.envMapRotation=V.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Le===void 0&&(M.addEventListener("dispose",K),Le=new Map,V.programs=Le);let Ue=Le.get(_e);if(Ue!==void 0){if(V.currentProgram===Ue&&V.lightsStateVersion===he)return ho(M,Me),Ue}else Me.uniforms=q.getUniforms(M),M.onBeforeCompile(Me,h),Ue=q.acquireProgram(Me,_e),Le.set(_e,Ue),V.uniforms=Me.uniforms;const ye=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ye.clippingPlanes=se.uniform),ho(M,Me),V.needsLights=Sa(M),V.lightsStateVersion=he,V.needsLights&&(ye.ambientLightColor.value=O.state.ambient,ye.lightProbe.value=O.state.probe,ye.directionalLights.value=O.state.directional,ye.directionalLightShadows.value=O.state.directionalShadow,ye.spotLights.value=O.state.spot,ye.spotLightShadows.value=O.state.spotShadow,ye.rectAreaLights.value=O.state.rectArea,ye.ltc_1.value=O.state.rectAreaLTC1,ye.ltc_2.value=O.state.rectAreaLTC2,ye.pointLights.value=O.state.point,ye.pointLightShadows.value=O.state.pointShadow,ye.hemisphereLights.value=O.state.hemi,ye.directionalShadowMap.value=O.state.directionalShadowMap,ye.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ye.spotShadowMap.value=O.state.spotShadowMap,ye.spotLightMatrix.value=O.state.spotLightMatrix,ye.spotLightMap.value=O.state.spotLightMap,ye.pointShadowMap.value=O.state.pointShadowMap,ye.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Ue,V.uniformsList=null,Ue}function po(M){if(M.uniformsList===null){const N=M.currentProgram.getUniforms();M.uniformsList=ei.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function ho(M,N){const k=Ee.get(M);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function ga(M,N,k,V,O){N.isScene!==!0&&(N=fe),Ge.resetTextureUnits();const oe=N.fog,he=V.isMeshStandardMaterial?N.environment:null,Me=L===null?h.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:li,_e=(V.isMeshStandardMaterial?at:ut).get(V.envMap||he),Le=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ue=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ye=!!k.morphAttributes.position,Ve=!!k.morphAttributes.normal,Ze=!!k.morphAttributes.color;let rt=zt;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(rt=h.toneMapping);const et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Je=et!==void 0?et.length:0,Pe=Ee.get(V),nt=c.state.lights;if(G===!0&&(Y===!0||M!==S)){const St=M===S&&V.id===A;se.setState(V,M,St)}let ze=!1;V.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==nt.state.version||Pe.outputColorSpace!==Me||O.isBatchedMesh&&Pe.batching===!1||!O.isBatchedMesh&&Pe.batching===!0||O.isBatchedMesh&&Pe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Pe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Pe.instancing===!1||!O.isInstancedMesh&&Pe.instancing===!0||O.isSkinnedMesh&&Pe.skinning===!1||!O.isSkinnedMesh&&Pe.skinning===!0||O.isInstancedMesh&&Pe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Pe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Pe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Pe.instancingMorph===!1&&O.morphTexture!==null||Pe.envMap!==_e||V.fog===!0&&Pe.fog!==oe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==se.numPlanes||Pe.numIntersection!==se.numIntersection)||Pe.vertexAlphas!==Le||Pe.vertexTangents!==Ue||Pe.morphTargets!==ye||Pe.morphNormals!==Ve||Pe.morphColors!==Ze||Pe.toneMapping!==rt||Pe.morphTargetsCount!==Je)&&(ze=!0):(ze=!0,Pe.__version=V.version);let At=Pe.currentProgram;ze===!0&&(At=Bn(V,N,O));let fn=!1,Rt=!1,Tn=!1;const it=At.getUniforms(),Pt=Pe.uniforms;if(Re.useProgram(At.program)&&(fn=!0,Rt=!0,Tn=!0),V.id!==A&&(A=V.id,Rt=!0),fn||S!==M){Re.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),it.setValue(P,"projectionMatrix",M.projectionMatrix),it.setValue(P,"viewMatrix",M.matrixWorldInverse);const Mt=it.map.cameraPosition;Mt!==void 0&&Mt.setValue(P,le.setFromMatrixPosition(M.matrixWorld)),ke.logarithmicDepthBuffer&&it.setValue(P,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&it.setValue(P,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,Rt=!0,Tn=!0)}if(O.isSkinnedMesh){it.setOptional(P,O,"bindMatrix"),it.setOptional(P,O,"bindMatrixInverse");const St=O.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),it.setValue(P,"boneTexture",St.boneTexture,Ge))}O.isBatchedMesh&&(it.setOptional(P,O,"batchingTexture"),it.setValue(P,"batchingTexture",O._matricesTexture,Ge),it.setOptional(P,O,"batchingIdTexture"),it.setValue(P,"batchingIdTexture",O._indirectTexture,Ge),it.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&it.setValue(P,"batchingColorTexture",O._colorsTexture,Ge));const Lt=k.morphAttributes;if((Lt.position!==void 0||Lt.normal!==void 0||Lt.color!==void 0)&&re.update(O,k,At),(Rt||Pe.receiveShadow!==O.receiveShadow)&&(Pe.receiveShadow=O.receiveShadow,it.setValue(P,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Pt.envMap.value=_e,Pt.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Pt.envMapIntensity.value=N.environmentIntensity),Rt&&(it.setValue(P,"toneMappingExposure",h.toneMappingExposure),Pe.needsLights&&va(Pt,Tn),oe&&V.fog===!0&&j.refreshFogUniforms(Pt,oe),j.refreshMaterialUniforms(Pt,V,U,Z,c.state.transmissionRenderTarget[M.id]),ei.upload(P,po(Pe),Pt,Ge)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ei.upload(P,po(Pe),Pt,Ge),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&it.setValue(P,"center",O.center),it.setValue(P,"modelViewMatrix",O.modelViewMatrix),it.setValue(P,"normalMatrix",O.normalMatrix),it.setValue(P,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const St=V.uniformsGroups;for(let Mt=0,hi=St.length;Mt<hi;Mt++){const Yt=St[Mt];Oe.update(Yt,At),Oe.bind(Yt,At)}}return At}function va(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Sa(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,N,k){const V=Ee.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ee.get(M.texture).__webglTexture=N,Ee.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:k,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){const k=Ee.get(M);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};const Ea=P.createFramebuffer();this.setRenderTarget=function(M,N=0,k=0){L=M,T=N,w=k;let V=!0,O=null,oe=!1,he=!1;if(M){const _e=Ee.get(M);if(_e.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(_e.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(_e.__hasExternalTextures)Ge.rebindTextures(M,Ee.get(M.texture).__webglTexture,Ee.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const ye=M.depthTexture;if(_e.__boundDepthTexture!==ye){if(ye!==null&&Ee.has(ye)&&(M.width!==ye.image.width||M.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}const Le=M.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(he=!0);const Ue=Ee.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ue[N])?O=Ue[N][k]:O=Ue[N],oe=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?O=Ee.get(M).__webglMultisampledFramebuffer:Array.isArray(Ue)?O=Ue[k]:O=Ue,y.copy(M.viewport),I.copy(M.scissor),z=M.scissorTest}else y.copy(ee).multiplyScalar(U).floor(),I.copy(ge).multiplyScalar(U).floor(),z=ve;if(k!==0&&(O=Ea),Re.bindFramebuffer(P.FRAMEBUFFER,O)&&V&&Re.drawBuffers(M,O),Re.viewport(y),Re.scissor(I),Re.setScissorTest(z),oe){const _e=Ee.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,k)}else if(he){const _e=N;for(let Le=0;Le<M.textures.length;Le++){const Ue=Ee.get(M.textures[Le]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Le,Ue.__webglTexture,k,_e)}}else if(M!==null&&k!==0){const _e=Ee.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_e.__webglTexture,k)}A=-1},this.readRenderTargetPixels=function(M,N,k,V,O,oe,he,Me=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ee.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&he!==void 0&&(_e=_e[he]),_e){Re.bindFramebuffer(P.FRAMEBUFFER,_e);try{const Le=M.textures[Me],Ue=Le.format,ye=Le.type;if(!ke.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-V&&k>=0&&k<=M.height-O&&(M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Me),P.readPixels(N,k,V,O,we.convert(Ue),we.convert(ye),oe))}finally{const Le=L!==null?Ee.get(L).__webglFramebuffer:null;Re.bindFramebuffer(P.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(M,N,k,V,O,oe,he,Me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ee.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&he!==void 0&&(_e=_e[he]),_e)if(N>=0&&N<=M.width-V&&k>=0&&k<=M.height-O){Re.bindFramebuffer(P.FRAMEBUFFER,_e);const Le=M.textures[Me],Ue=Le.format,ye=Le.type;if(!ke.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ve=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ve),P.bufferData(P.PIXEL_PACK_BUFFER,oe.byteLength,P.STREAM_READ),M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Me),P.readPixels(N,k,V,O,we.convert(Ue),we.convert(ye),0);const Ze=L!==null?Ee.get(L).__webglFramebuffer:null;Re.bindFramebuffer(P.FRAMEBUFFER,Ze);const rt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ra(P,rt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ve),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,oe),P.deleteBuffer(Ve),P.deleteSync(rt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,k=0){const V=Math.pow(2,-k),O=Math.floor(M.image.width*V),oe=Math.floor(M.image.height*V),he=N!==null?N.x:0,Me=N!==null?N.y:0;Ge.setTexture2D(M,0),P.copyTexSubImage2D(P.TEXTURE_2D,k,0,0,he,Me,O,oe),Re.unbindTexture()};const Ma=P.createFramebuffer(),xa=P.createFramebuffer();this.copyTextureToTexture=function(M,N,k=null,V=null,O=0,oe=null){oe===null&&(O!==0?(Jn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=O,O=0):oe=0);let he,Me,_e,Le,Ue,ye,Ve,Ze,rt;const et=M.isCompressedTexture?M.mipmaps[oe]:M.image;if(k!==null)he=k.max.x-k.min.x,Me=k.max.y-k.min.y,_e=k.isBox3?k.max.z-k.min.z:1,Le=k.min.x,Ue=k.min.y,ye=k.isBox3?k.min.z:0;else{const Lt=Math.pow(2,-O);he=Math.floor(et.width*Lt),Me=Math.floor(et.height*Lt),M.isDataArrayTexture?_e=et.depth:M.isData3DTexture?_e=Math.floor(et.depth*Lt):_e=1,Le=0,Ue=0,ye=0}V!==null?(Ve=V.x,Ze=V.y,rt=V.z):(Ve=0,Ze=0,rt=0);const Je=we.convert(N.format),Pe=we.convert(N.type);let nt;N.isData3DTexture?(Ge.setTexture3D(N,0),nt=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ge.setTexture2DArray(N,0),nt=P.TEXTURE_2D_ARRAY):(Ge.setTexture2D(N,0),nt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const ze=P.getParameter(P.UNPACK_ROW_LENGTH),At=P.getParameter(P.UNPACK_IMAGE_HEIGHT),fn=P.getParameter(P.UNPACK_SKIP_PIXELS),Rt=P.getParameter(P.UNPACK_SKIP_ROWS),Tn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,et.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,et.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Le),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ue),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ye);const it=M.isDataArrayTexture||M.isData3DTexture,Pt=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){const Lt=Ee.get(M),St=Ee.get(N),Mt=Ee.get(Lt.__renderTarget),hi=Ee.get(St.__renderTarget);Re.bindFramebuffer(P.READ_FRAMEBUFFER,Mt.__webglFramebuffer),Re.bindFramebuffer(P.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let Yt=0;Yt<_e;Yt++)it&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(M).__webglTexture,O,ye+Yt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(N).__webglTexture,oe,rt+Yt)),P.blitFramebuffer(Le,Ue,he,Me,Ve,Ze,he,Me,P.DEPTH_BUFFER_BIT,P.NEAREST);Re.bindFramebuffer(P.READ_FRAMEBUFFER,null),Re.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||M.isRenderTargetTexture||Ee.has(M)){const Lt=Ee.get(M),St=Ee.get(N);Re.bindFramebuffer(P.READ_FRAMEBUFFER,Ma),Re.bindFramebuffer(P.DRAW_FRAMEBUFFER,xa);for(let Mt=0;Mt<_e;Mt++)it?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.__webglTexture,O,ye+Mt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Lt.__webglTexture,O),Pt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.__webglTexture,oe,rt+Mt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,St.__webglTexture,oe),O!==0?P.blitFramebuffer(Le,Ue,he,Me,Ve,Ze,he,Me,P.COLOR_BUFFER_BIT,P.NEAREST):Pt?P.copyTexSubImage3D(nt,oe,Ve,Ze,rt+Mt,Le,Ue,he,Me):P.copyTexSubImage2D(nt,oe,Ve,Ze,Le,Ue,he,Me);Re.bindFramebuffer(P.READ_FRAMEBUFFER,null),Re.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Pt?M.isDataTexture||M.isData3DTexture?P.texSubImage3D(nt,oe,Ve,Ze,rt,he,Me,_e,Je,Pe,et.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(nt,oe,Ve,Ze,rt,he,Me,_e,Je,et.data):P.texSubImage3D(nt,oe,Ve,Ze,rt,he,Me,_e,Je,Pe,et):M.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,oe,Ve,Ze,he,Me,Je,Pe,et.data):M.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,oe,Ve,Ze,et.width,et.height,Je,et.data):P.texSubImage2D(P.TEXTURE_2D,oe,Ve,Ze,he,Me,Je,Pe,et);P.pixelStorei(P.UNPACK_ROW_LENGTH,ze),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,At),P.pixelStorei(P.UNPACK_SKIP_PIXELS,fn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Rt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Tn),oe===0&&N.generateMipmaps&&P.generateMipmap(nt),Re.unbindTexture()},this.copyTextureToTexture3D=function(M,N,k=null,V=null,O=0){return Jn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,N,k,V,O)},this.initRenderTarget=function(M){Ee.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),Re.unbindTexture()},this.resetState=function(){T=0,w=0,L=null,Re.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(n),t.unpackColorSpace=ct._getUnpackColorSpace()}}const yi=["leftSeat","aisleSeat","rightSeat"],Ju=Math.PI*2,Ki=-1.35;class ju{lastTime;phase=0;lateral=0;forward=0;lastX=0;lastZ=0;water=0;get active(){return this.water>.025||this.phase>0}reset(){this.lastTime=void 0,this.phase=this.lateral=this.forward=this.water=0}update(n,t,i,o,r){const a=this.lastTime;(a===void 0||n<a)&&(this.reset(),this.water=t);const s=Math.max(0,n-(a??n));this.lastTime=n,this.lateral=(this.lateral+s*(i+this.lastX)/34)%1,this.forward=(this.forward+s*(o+this.lastZ)/56)%1,this.lastX=i,this.lastZ=o;const u=r==="on"||r==="auto"&&t>=.12,d=r==="on"?.83:u?.39+t*.51:.53;u?this.phase=(this.phase+s*d)%1:this.phase>0&&(this.phase+=s*d,this.phase>=1&&(this.phase=0));const _=u||this.phase>0,g=t>this.water?2.6:_?3.8:11;return this.water=t+(this.water-t)*Math.exp(-s/g),{lateral:this.lateral,forward:this.forward,water:this.water,wiping:_,blade:Ki+(1.08-Ki)*(.5-.5*Math.cos(this.phase*Ju))}}}const ep=new pe("#10182f"),tp=new pe("#478bb8"),np=new pe("#536273"),ip=new pe("#c5d8cc"),op=new pe("#1b2841"),rp=new pe("#e9a474"),ap=new pe("#8f9fa9"),sp=new pe("#cad7d6"),cp=new pe("#ffc583"),lp=new pe("#fff0ce");function fp(){const e=new Ft({depthWrite:!1,side:Ct,toneMapped:!1,uniforms:{horizon:{value:new pe},zenith:{value:new pe},sunVector:{value:new Ie},day:{value:1},clouds:{value:0},clock:{value:0},fogAmount:{value:0},lightning:{value:0},flashDirection:{value:new pt(0,1)}},vertexShader:`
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
      }`}),n=new Ke(new Ys(1380,36,22),e);return n.renderOrder=-1,n}function dp(){const n=new Float32Array(5440);let t=9763;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let s=0;s<680;s++){const u=i(),d=i(),_=i();n.set([u,d,_,0,u,d,_,1],s*8)}const o=new Ut;o.setAttribute("position",new vn(new Float32Array(680*6),3)),o.setAttribute("drop",new vn(n,4));const r=new Ft({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{clock:{value:0},rain:{value:0},day:{value:1},drift:{value:new pt},relativeWind:{value:new pt}},vertexShader:`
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
    `}),a=new to(o,r);return a.frustumCulled=!1,a}function up(){const e=new Ft({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{clock:{value:0},rain:{value:0},blade:{value:0},wiping:{value:0},day:{value:1}},vertexShader:`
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
      }`}),n=new Ke(new On(3.29,1.27),e);return n.position.set(0,.18,-1.967),n.renderOrder=5,n}class pp{constructor(n,t,i){this.rig=t,n.fog=this.fog,n.add(this.sky,this.fill,this.sun,this.headlight,this.headlight.target),t.add(this.rain),this.cabLight.position.set(.22,.24,-.86),i.add(this.glass,this.cabLight)}rig;sky=fp();fog=new Vs("#adbfbd",.00105);fill=new zs("#bed7f6","#586047",1.9);sun=new Ws("#fff0ce",2.1);rain=dp();glass=up();cabLight=new Xs("#98c1c7",0,3.3,1.8);headlight=new qs("#fff4d7",0,110,.37,.64,1.6);scratchColor=new pe;rainMotion=new ju;localWind=new Ie;inverseView=new Jr;fogScale=1;reducedMotion=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");setRenderRange(n,t){this.sky.scale.setScalar(Math.min(1,(n-60)/1380)),this.fogScale=Math.max(1,1550/n);const i=this.rain.geometry.getAttribute("position").count/2;this.rain.geometry.setDrawRange(0,Math.round(i*t)*2)}get glassAnimationActive(){return this.rainMotion.active}resetRainMotion(){this.rainMotion.reset()}update(n,t,i,o,r,a=i,s=0){const{daylight:u,twilight:d,clouds:_,rain:g,fog:f,seconds:m,wipers:x}=n,p=this.sun.position.set(n.sunX,n.sunY,n.sunZ);this.sky.material.uniforms.sunVector.value.copy(p),p.multiplyScalar(110);const l=this.sky.material.uniforms;l.zenith.value.copy(ep).lerp(tp,u).lerp(np,u*_*.73),l.horizon.value.copy(op).lerp(ip,u).lerp(rp,d*(1-_*.68)).lerp(ap,u*_*.65).lerp(sp,f*(.26+.48*u)),l.clouds.value=_,l.day.value=u,l.clock.value=m,l.fogAmount.value=f;const c=i||this.reducedMotion?.matches?0:n.lightning;l.lightning.value=c,l.flashDirection.value.set(Math.cos(n.lightningBearing),Math.sin(n.lightningBearing)),this.fog.color.copy(l.horizon.value),this.fog.density=i?.0017:.00118*this.fogScale+f*.0062,this.fill.intensity=i?.4+u*.15+.84*s:.16+u*(1.78-_*.53)+.37*c,this.sun.intensity=i?.04:u*Math.max(0,n.sunY)*(2.48-_*2.25),this.sun.color.copy(this.scratchColor.copy(lp).lerp(cp,d)),this.headlight.intensity=i?365:100+390*(1-u)+170*f,this.cabLight.intensity=o?.45+(i?1.1:(1-u)*1.2):0;const b=a?0:g,E=this.localWind.set(n.windX-(r?.x??0)*t,0,n.windZ-(r?.z??0)*t).applyQuaternion(this.inverseView.copy(this.rig.quaternion).invert());r||(E.z+=t);const h=this.rainMotion.update(m,b,E.x,E.z,x),R=this.rain.material.uniforms;this.rain.visible=b>.025,R.clock.value=m,R.rain.value=b,R.day.value=u,R.drift.value.set(h.lateral,h.forward),R.relativeWind.value.set(_t.clamp(E.x/7.5,-3,3),_t.clamp(E.z/7.5,-3,3)),this.glass.visible=o&&h.water>.025;const T=this.glass.material.uniforms;return T.clock.value=m,T.rain.value=h.water,T.blade.value=h.blade,T.wiping.value=Number(h.wiping),T.day.value=u,h.blade}}function hp(e,n,t){return e.userData.wetSurface={minimumRoughness:n,dryRoughness:e.roughness,color:e.color.clone(),darkening:t},e}function $t(e,n,t){const i={value:0};return e.userData.wetSurface={wetness:i},e.customProgramCacheKey=()=>"track-wetness",e.onBeforeCompile=o=>{o.uniforms.trackWetness=i,o.uniforms.trackWetRoughness={value:n},o.uniforms.trackWetDarkening={value:t},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float trackRainExposure;
varying float vTrackRainExposure;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTrackRainExposure = trackRainExposure;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying float vTrackRainExposure;
        uniform float trackWetness;
        uniform float trackWetRoughness;
        uniform float trackWetDarkening;`).replace("#include <color_fragment>",`#include <color_fragment>
        float localWetness = trackWetness * vTrackRainExposure;
        diffuseColor.rgb *= 1.0 - trackWetDarkening * localWetness;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, trackWetRoughness, localWetness);`)},e}function xr(e,n){const t=e.userData.wetSurface;if(t){if(t.wetness){t.wetness.value=n;return}e.roughness=_t.lerp(t.dryRoughness,t.minimumRoughness,n),e.color.copy(t.color).multiplyScalar(1-t.darkening*n)}}function mp(e,n,t,i){const o=n[0]-e[0],r=n[2]-e[2];for(let a=0;a<t.length;a+=2){const s=(a+2)%t.length,u=t[s]-t[a],d=t[s+1]-t[a+1],_=o*d-r*u;if(Math.abs(_)<1e-7)continue;const g=t[a]-e[0],f=t[a+1]-e[2],m=(g*d-f*u)/_,x=(g*r-f*o)/_;m>0&&m<1&&x>=0&&x<=1&&i.push(m)}}function _p(e,n,t,i,o=0){const r=[0,1],a=n[0]-e[0],s=n[2]-e[2],u=Math.hypot(a,s)||1,d=-s/u*o,_=a/u*o,g=o?[-1,0,1]:[0],f=(p,l,c,b)=>g.some(E=>{const h=p+E*d,R=l+E*_;return ri(h,R,c)&&!b.some(T=>ri(h,R,T))}),m=[];for(const p of t){const{2:l,8:c,9:b}=p;if(l==="platform"||l==="roof")continue;const[E,h]=i(p),R=h+(o?.85:0);if(R<Math.min(e[1],n[1])||E>Math.max(e[1],n[1])+2.85)continue;const T=[];for(const L of g){const A=[e[0]+L*d,e[1],e[2]+L*_],S=[n[0]+L*d,n[1],n[2]+L*_];for(const y of[c,...b])mp(A,S,y,T)}if(!T.length&&!f(e[0],e[2],c,b))continue;const w=n[1]-e[1];if(Math.abs(w)>1e-6)for(const L of[R,E-2.85]){const A=(L-e[1])/w;A>0&&A<1&&T.push(A)}r.push(...T),m.push({outer:c,holes:b,bottom:E,top:R})}if(!m.length)return[[0,1]];r.sort((p,l)=>p-l);const x=[];for(let p=1;p<r.length;p++){const l=r[p-1],c=r[p];if(c-l<1e-6)continue;const b=(l+c)/2,E=e[0]+(n[0]-e[0])*b,h=e[1]+(n[1]-e[1])*b,R=e[2]+(n[2]-e[2])*b;m.some(({outer:T,holes:w,bottom:L,top:A})=>h<=A&&h+2.85>=L&&f(E,R,T,w))||x.push([l,c])}return x}const Zi=new pe("#a8afb0"),$i=new pe("#687779"),gp=new pe("#876854"),vp=new pe("#31494f"),sa=new pe("#607475"),Xn={x:-1706.57,z:22527.74};function Sp(e,n){const{ax:t,az:i,dx:o,dz:r,length:a,outside:s,base:u,top:d}=n,_=-r/a*s,g=o/a*s,f=(l,c,b)=>[t+o/a*l+_*b,c,i+r/a*l+g*b],m=(l,c,b,E,h,R)=>e(f(l,b,h),f(c,b,h),f(c,E,h),f(l,E,h),R);if(m(0,a,d-.4,d+.12,.18,$i),e(f(0,d+.12,0),f(a,d+.12,0),f(a,d+.12,.18),f(0,d+.12,.18),Zi),a<8||d-u<5)return;const x=d-4.1,p=d-.85;m(.18,a-.18,x,p,.06,vp),m(0,a,x-.38,x,.12,Zi);for(let l=.65;l<a-.4;l+=1.05){const c=Math.round(l/1.05)%6===0?sa:gp;m(l,l+.11,x+.03,p,.17,c),e(f(l,x+.03,.06),f(l,x+.03,.17),f(l,p,.17),f(l,p,.06),c)}}function Ep(e,n,t,i){let o;for(let c=0;c<n.length;c+=2){const b=(c+2)%n.length,E=n[c],h=n[c+1],R=n[b]-E,T=n[b+1]-h,w=Math.hypot(R,T);if(w<8)continue;const L=Math.max(.1,Math.min(.9,((Xn.x-E)*R+(Xn.z-h)*T)/(w*w))),A=E+R*L,S=h+T*L,y=Math.hypot(Xn.x-A,Xn.z-S);(!o||y<o.distance)&&(o={x:A,z:S,dx:R/w,dz:T/w,distance:y})}if(!o)return;const{x:r,z:a,dx:s,dz:u}=o,d=Math.sign((r-t.x)*-u+(a-t.z)*s)||1,_=-u*d,g=s*d,f=i(r,a)+3.95,m=6.6,x=m-.35,p=(c,b,E)=>[r+c*s+b*_,E,a+c*u+b*g];e(p(-4.2,0,f+.25),p(4.2,0,f+.25),p(4.2,m,f),p(-4.2,m,f),Zi),e(p(-4.2,m,f-.27),p(4.2,m,f-.27),p(4.2,m,f),p(-4.2,m,f),$i);for(const c of[-3.72,3.72]){const b=p(c,x,f),E=i(b[0],b[2])-.12;e(p(c-.12,x+.12,E),p(c+.12,x+.12,E),p(c+.12,x+.12,f),p(c-.12,x+.12,f),$i),e(p(c+.12,x-.12,E),p(c+.12,x+.12,E),p(c+.12,x+.12,f),p(c+.12,x-.12,f),sa)}const l=p(0,m+.05,f-.4);return{x:l[0],y:l[1],z:l[2],facing:Math.atan2(_,g)}}class Pi{points=[];colors=[];clip;triangle(n,t,i,o){if(!this.clip){this.write(n,t,i,o);return}for(const[r,...a]of this.clip([n,t,i]))for(let s=0;s+1<a.length;s++)this.write(r,a[s],a[s+1],o)}write(n,t,i,o){this.points.push(...n,...t,...i);for(let r=0;r<3;r++)this.colors.push(o.r,o.g,o.b)}quad(n,t,i,o,r){this.triangle(n,t,i,r),this.triangle(n,i,o,r)}plane(n,t,i,o){const r=d=>{const _=[];for(let g=0;g<d.length;g+=2)_.push(new pt(d[g],d[g+1]));return _},a=r(n),s=t.map(r),u=[...a,...s.flat()].map(({x:d,y:_})=>[d,i(d,_),_]);for(const[d,_,g]of Ks.triangulateShape(a,s))this.triangle(u[d],u[g],u[_],o)}add(n,t=.88){if(!this.points.length)return;const i=new Ut;i.setAttribute("position",new wt(this.points,3)),i.setAttribute("color",new wt(this.colors,3)),i.computeVertexNormals();const o=new yt({vertexColors:!0,roughness:t,side:vt});return n.add(new Ke(i,o)),o}}const Mp={sentral:"#b1ab9c",mall:"#7b8d93",tbs:"#c8c1ae",station:"#9b9f91",metro:"#a2aeb1","mrt-terminal":"#b1b5b2",bus:"#b8b6a8",parking:"#9d9686",depot:"#a0aaa2",t1:"#bac2bc",tower:"#b6b5ac",towerGlass:"#34605b",pier:"#b1bcb7",hotel:"#c7b89d",platform:"#8f9b98",gateway:"#b5beb9",t2:"#b4c0c3",roof:"#a7aeac",housing:"#a49279",urban:"#8d999e"},Tr={sentral:"#a35f48",tbs:"#2d807b",station:"#28756d",metro:"#497d95",bus:"#2a7773",depot:"#527064",t1:"#63848a",gateway:"#476d7e",t2:"#3e778a",pier:"#547986",hotel:"#836f59",platform:"#2c716e"},ao=new pe("#484b50"),xp=new pe("#575753"),kt=new pe("#91938c"),Tp=new pe("#d8d4ba"),ca=new pe("#396c68"),sn=["#3d5865","#476470","#546d74","#334e5c"].map(e=>new pe(e)),Ap=new pe("#c8c4b2"),Rp=new pe("#d5ad47"),bp=new pe("#a2a49b"),wp=new pe("#5b594e"),Cp=new pe("#536466"),Li=new pe("#889398"),yp=new Set(["platform","roof"]);function cn(e,n,t,i,o,r,a){const s=t[0]-n[0],u=t[2]-n[2],d=Math.hypot(s,u);if(d<.005)return;const _=-u/d,g=s/d;la(e,n,t,[_,g],[_,g],i,o,r,a)}function la(e,n,t,i,o,r,a,s,u){const d=s-r/2,_=s+r/2,g=kn(n,i,d),f=kn(n,i,_),m=kn(t,o,d),x=kn(t,o,_);e.quad(g,m,x,f,u),!(a<=0)&&(e.quad(g,rn(g,-a),rn(m,-a),m,u),e.quad(f,x,rn(x,-a),rn(f,-a),u))}function rn(e,n){return[e[0],e[1]+n,e[2]]}function Di(e,n,t){return[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t,e[2]+(n[2]-e[2])*t]}function qn(e,n,t,i,o,r,a=!1){const s=[];for(let h=0;h<n.length;h+=2){const R=(h+2)%n.length,T=n[R]-n[h],w=n[R+1]-n[h+1];s.push({dx:T,dz:w,span:Math.hypot(T,w)})}const u=s.reduce((h,R)=>h.span>=R.span?h:R),d=u.dx/u.span,_=u.dz/u.span,g=-_,f=d,m=(h,R)=>[h*d+R*_,h*g+R*f],x=[];for(let h=0;h<n.length;h+=2)x.push(m(n[h],n[h+1]));const p=Math.min(...x.map(h=>h[0])),l=Math.max(...x.map(h=>h[0])),c=Math.min(...x.map(h=>h[1])),b=Math.max(...x.map(h=>h[1])),E=(h,R)=>[h*d+R*g,h*_+R*f];for(let h=p+.35;h+i<l;h+=i)for(let R=c+.35;R+i<b;R+=i){const T=i*.49,w=h+T,L=R+T;if(![[-T,-T],[-T,T],[T,-T],[T,T],[0,0]].every(([S,y])=>{const[I,z]=E(w+S,L+y);return ri(I,z,n)}))continue;const A=(S,y)=>{const[I,z]=E(w+S*T*.98,L+y*T*.98),B=a?o*(.24+.76*(1-S*S)):o*(.12+.8*S*S*y*y+.18*(1-Math.abs(S*y)));return[I,t+B,z]};for(let S=-1;S<1;S+=.5)for(let y=-1;y<1;y+=.5)e.quad(A(S,y),A(S+.5,y),A(S+.5,y+.5),A(S,y+.5),S===-.5&&y===0?sn[2]:r)}}function fa(e,n){const[t,,i,,o,r,a,s]=e,u=n(t,a,s),d=(r?Math.max(u.ground+r,u.covered?u.rail+8:-1/0):u.ground)-.28,_=i==="mrt-terminal"?u.rail+9.25:-1/0;return[d,Math.max(d+.45,u.ground+o,_)]}function Pp(e,n,t,i,o){const[r,a,s,u,,d,_,g,f,m]=n,[x,p]=fa(n,t),l=new pe(Mp[s]).multiplyScalar(.85+a%21/100),c=l.clone().lerp(new pe("#728083"),.36),b=Tr[s]?new pe(Tr[s]):null,E=o(r),h=!["roof","platform","depot","parking","tower","towerGlass"].includes(s),R=(w,L)=>d?x:Math.min(x,t(r,w,L).ground-.35);let T;for(const w of[f,...m])for(let L=0;L<w.length;L+=2){const A=(L+2)%w.length,S=w[L],y=w[L+1],I=w[A],z=w[A+1],B=I-S,W=z-y,F=Math.hypot(B,W);if(F<.3)continue;const Z=(S+I)/2,U=(y+z)/2,J=l.clone().multiplyScalar(.9+(L+a)%9/48),$=yp.has(s),ee=p-.38;if(e.quad([S,$?ee:R(S,y),y],[I,$?ee:R(I,z),z],[I,p,z],[S,p,y],J),s==="platform"&&w===f&&F>5)for(let Y=2.5;Y<F-1.3;Y+=8.4){const Q=Y/F,le=(S+B*Q)*.97+_*.03,te=(y+W*Q)*.97+g*.03,fe=t(r,le,te);fe.gap<8||fe.ground>ee||(cn(e,[le-.13,p,te],[le+.13,p,te],.26,p-fe.ground,0,Li),cn(e,[le,p,te-.13],[le,p,te+.13],.26,p-fe.ground,0,Li))}if(s==="roof"||s==="tower"||s==="towerGlass"||F<2.65)continue;const ge=["t1","t2","gateway","tbs","sentral"].includes(s)?4.6:3.5,ve=Math.min(b?36:16,Math.max(1,Math.floor(F/(b?4:5.8)))),ne=Math.min(13,Math.max(0,Math.floor((p-x-.7)/ge))),G=(Y,Q,le,te,fe)=>{const qe=-W/F*.026,Fe=B/F*.026,P=(Be,Te,ke)=>[S+B*Be+qe*ke,Te,y+W*Be+Fe*ke];for(const Be of[-1,1])e.quad(P(Y,le,Be),P(Q,le,Be),P(Q,le+te,Be),P(Y,le+te,Be),fe)};if(s==="mrt-terminal"&&w===f){const Y=Math.sign((Z-_)*-W+(U-g)*B)||1;Sp((...Q)=>e.quad(...Q),{ax:S,az:y,dx:B,dz:W,length:F,outside:Y,base:x,top:p})}if((h||s==="parking")&&s!=="mrt-terminal")for(let Y=0;Y<ne;Y++){const Q=x+1.03+Y*ge;for(let le=0;le<ve;le++){const te=s==="parking"?.07:b?.1:.18;G((le+te)/ve,(le+1-te)/ve,Q,b?2.35:s==="parking"?1.35:1.45,sn[(a+Y+le)%sn.length])}}if(s==="depot"&&F>12&&F<75){const Y=Math.max(1,Math.floor(F/8.2));for(let Q=0;Q<Y;Q++){const le=(Q+.12)/Y,te=(Q+.88)/Y;G(le,te,x+.32,Math.min(4.8,p-x-1),Cp);for(let fe=1;fe<=4;fe++)G(le+.012,te-.012,x+.32+fe*.91,.045,Li)}}if(s==="bus"||s==="tbs"||s==="pier")for(let Y=0;Y<ve;Y++)G((Y+.36)/ve,(Y+.64)/ve,x+.24,Math.min(2.7,p-x-.7),sn[0]);if(b&&G(.025,.975,p-($?.34:1.05),$?.32:.52,b),u&&w===f&&F>8){const Q=Math.hypot(Z-E.x,U-E.z)-Math.min(48,F)*.85;if(!T||Q<T.score){const le=(E.x-Z)*-W+(E.z-U)*B<0?-1:1,te=-W/F*le,fe=B/F*le;T={x:Z+te*.1,z:U+fe*.1,face:Math.atan2(te,fe),width:Math.min(F*.9,Math.max(10,u.length*(b?.58:.42))),score:Q}}}}if(e.plane(f,m,()=>p,c),s==="t1"&&qn(e,f,p,38.4,5.2,new pe("#c4c9bf")),s==="sentral"&&qn(e,f,p,31,2.8,new pe("#9b9690"),!0),s==="tbs"&&qn(e,f,p,34,3.5,new pe("#d1d5cc"),!0),(s==="t2"||s==="metro")&&qn(e,f,p,s==="t2"?39:13,s==="t2"?2.7:1.25,new pe("#b7c2c2"),!0),s==="mrt-terminal"){const w=Ep((...L)=>e.quad(...L),f,{x:_,z:g},(L,A)=>t(r,L,A).ground);w&&i("MRT Putrajaya Sentral · PY41",w.x,w.y,w.z,w.facing,7.8);return}if(T){const w=s==="platform"?Math.min(11,T.width):T.width,L=s==="platform"?p-.2:Math.max(x+1.7,p-(b?3.3:2));i(u,T.x,L,T.z,T.face,w)}}function Lp(e,n,t,i){const[o,r,a,s,u]=t;if(r==="field"||r==="forest")return;const d=i(o,a,s),_=r==="lake"?ca:r==="apron"?kt:ao;(r==="lake"?n:e).plane(u,[],(f,m)=>{const x=i(o,f,m);return r==="lake"?d.ground+.12:x.ground+.075},_)}function Ar(e,n,t){const i=t.get(e);if(i!==void 0)return i;const o=e[5];let r=-1/0;for(let a=0;a+5<o.length;a+=3){const s=Math.max(1,Math.ceil(Math.hypot(o[a+3]-o[a],o[a+4]-o[a+1])/6));for(let u=0;u<=s;u++){const d=u/s,_=n(o[a+2]*(1-d)+o[a+5]*d,o[a]*(1-d)+o[a+3]*d,o[a+1]*(1-d)+o[a+4]*d);_.gap<8+e[3]/2&&(r=Math.max(r,_.rail+7.9))}}return t.set(e,r),r}function Dp(e,n,t,i,o,r,a){const[,s,u,d,_,g]=t,f=s==="road"||s==="street",m=f?ai(g,!1):"",x=f?ai(g,!0):"",p=o.roadBridges.get(m),l=o.roadBridges.get(x),c=p||l?10:21,b=g.slice(0,3);for(let U=3;U<g.length;U+=3){const J=g[U]-g[U-3],$=g[U+1]-g[U-2],ee=g[U+2]-g[U-1],ge=Math.ceil(Math.hypot(J,$)/c);for(let ve=1;ve<=ge;ve++){const ne=ve/ge;b.push(g[U-3]+J*ne,g[U-2]+$*ne,g[U-1]+ee*ne)}}const E=s==="rail"||s==="metro",h=s==="walk",R=s==="runway"||s==="taxi";let T=0,w=-38;const L=Math.max(u,h?1:0),A=L>0?Ar(t,i,r):-1/0,S=[],y=[],I=[0],z=[];for(let U=0;U<b.length;U+=3){const J=b[U],$=b[U+1],ee=i(b[U+2],J,$);z.push(E&&ee.gap<7&&(u===0||u<0&&ee.covered));const ge=L>0?Math.max(ee.ground+4.6*L+.24,A):ee.ground+(s==="river"?.11:.24)+Math.min(u,0)*2.6;S.push([J,ge,$]),y.push(ee.ground),U&&I.push(I.at(-1)+Math.hypot(J-b[U-3],$-b[U-2]))}const B=I.at(-1),W=o.roadJunctions.has(m)?Math.min(d*.7,9):0,F=B-(o.roadJunctions.has(x)?Math.min(d*.7,9):0);if((p||l)&&u>=0){const U=(ee,ge)=>{const ve=S[ee][1];return(ge??[]).reduce((ne,G)=>Math.max(ne,y[ee]+4.6*G[2]+.24,Ar(G,i,r)),ve)-ve},J=U(0,p),$=U(S.length-1,l);for(let ee=0;ee<S.length;ee++)S[ee]=rn(S[ee],hc(I[ee],B,J,$))}const Z=pc(S,d/2);for(let U=1;U<S.length;U++){if(z[U-1]||z[U])continue;const J=S[U-1],$=S[U],ee=Z[U-1],ge=Z[U],ve=Math.hypot($[0]-J[0],$[2]-J[2]);if(ve<.07)continue;const ne=(te,fe,qe,Fe,P,Be=0,Te=0,ke=1)=>{const Re=Qe=>[ee[0]+(ge[0]-ee[0])*Qe,ee[1]+(ge[1]-ee[1])*Qe];la(te,rn(Di(J,$,Te),Be),rn(Di(J,$,ke),Be),Re(Te),Re(ke),fe,qe,Fe,P)};if(s==="river"){ne(n,d,0,0,ca);continue}if(s==="footway"){ne(e,d,.08,0,kt);continue}if(h){for(const[te,fe]of _p(J,$,o.nearbyBuildings,a,d/2+.35))if(!((te>0||fe<1)&&(fe-te)*ve<.8)){ne(e,d,.115,0,kt,0,te,fe),ne(e,d+.33,.23,0,kt,2.85,te,fe);for(const qe of[-1,1])ne(e,.075,1.95,qe*(d/2-.04),sn[2],2.48,te,fe),ne(e,.18,.7,qe*(d/2-.04),kt,.68,te,fe)}continue}const G=E?wp:s==="street"?xp:ao,Y=L>0||f&&Math.max(J[1]-y[U-1],$[1]-y[U])>1.15;Y&&ne(e,d,.61,0,kt,-.005),ne(e,Y?d-.1:d,0,0,G);const Q=Math.max(0,W-I[U-1]),le=Math.min(ve,F-I[U-1]);if(Y&&le>Q)for(const te of[-1,1])ne(e,.28,.63,te*(d/2-.14),kt,.63,Q/ve,le/ve);if(Y&&T-w>=39){const te=Di(J,$,.5),fe=i((b[U*3-1]+b[U*3+2])/2,te[0],te[2]);fe.gap>9&&te[1]-fe.ground>2.4&&(cn(e,[te[0]-.9,te[1]-.4,te[2]],[te[0]+.9,te[1]-.4,te[2]],1.55,te[1]-fe.ground,0,kt),w=T)}if(E)for(const te of[-1,1])ne(e,.07,.12,te*.76,bp,.18);if((f||R)&&le>Q){if(s!=="taxi"&&s!=="street")for(const fe of[-1,1])ne(e,R?.43:.14,0,fe*(d/2-.38),Tp,.022,Q/ve,le/ve);s==="taxi"&&ne(e,.28,0,0,Rp,.022);for(let fe=1;fe<Math.max(R?2:1,_);fe++){const qe=R?0:(fe/_-.5)*d,Fe=R?50:12;for(let P=-T%Fe;P<ve;P+=Fe){const Be=Math.max(Q,P),Te=Math.min(le,P+(R?22:4.5));Be<Te&&ne(e,R?.56:.12,0,qe,Ap,.022,Be/ve,Te/ve)}}}T+=ve}}function Up(e,n,t){const i=[8912,31648,58767],o=new Map,r=["#d9e1db","#469183","#a65d4e","#406689"].map(a=>new pe(a));for(const[a,s,u,d,,_]of n.paths){if(s!=="street"||u!==0||d<3.7||n.roadBridges.has(ai(_,!1))||n.roadBridges.has(ai(_,!0)))continue;const g=i.find(m=>Math.abs(a-m)<115);if(!g)continue;const f=o.get(g)??[];if(o.set(g,f),!(f.length>=5))for(let m=3;m<_.length;m+=3){const x=_[m]-_[m-3],p=_[m+1]-_[m-2],l=Math.hypot(x,p);if(l<17||l>120)continue;const c=(_[m]+_[m-3])/2,b=(_[m+1]+_[m-2])/2,E=t(a,c,b);if(E.gap<16||f.some(w=>Math.hypot(w[0]-c,w[2]-b)<19))continue;const h=[c,E.ground+.26,b];f.push(h);const R=(w,L)=>[c+x*w/l,h[1]+L,b+p*w/l],T=r[f.length%r.length];cn(e,R(-5.25,3.27),R(5.25,3.27),2.56,2.85,0,T);for(const w of[-1,1]){cn(e,R(-4.9,2.95),R(4.9,2.95),.065,1.08,w*1.3,sn[0]);for(const L of[-3.36,3.31])cn(e,R(L-.57,.85),R(L+.57,.85),.36,.84,w*1.1,ao)}break}}}function Ip(e,n,t){const i=new pe("#d9dfdf"),o=new pe("#b8c7ca"),r=new pe("#28878a"),a=[];for(const[s,u,d,_,g]of n.areas){if(u!=="apron"||s<54800||a.length>=4||a.some(([E,h])=>Math.hypot(E-d,h-_)<46))continue;const f=t(s,d,_).ground+.37;let m=0,x=0;for(let E=0;E<g.length;E+=2){const h=(E+2)%g.length,R=g[h]-g[E],T=g[h+1]-g[E+1];Math.hypot(R,T)>x&&(x=Math.hypot(R,T),m=Math.atan2(R,T))}const p=Math.sin(m),l=Math.cos(m),c=(E,h,R)=>[d+l*E+p*h,f+R,_-p*E+l*h];if(![c(13.6,2,0),c(-13.6,2,0),c(0,14.2,0),c(0,-14.2,0),c(0,0,0)].every(E=>ri(E[0],E[2],g)))continue;a.push([d,_]);const b=[[-14.2,.28],[-11.9,1.33],[-8.5,1.55],[10.2,1.55],[13,1.12],[14.7,.22]];for(let E=1;E<b.length;E++){const[h,R]=b[E-1],[T,w]=b[E];for(let L=0;L<8;L++){const A=L*Math.PI/4,S=(L+1)*Math.PI/4,y=(I,z,B)=>c(Math.cos(B)*z,I,3.32+Math.sin(B)*z);e.quad(y(h,R,A),y(h,R,S),y(T,w,S),y(T,w,A),E===5&&L<=2?sn[0]:i)}}for(const E of[-1,1])e.quad(c(E,-3.5,3.5),c(E*13.5,1,3.95),c(E*13.6,3.6,3.85),c(E,6.8,3.4),o),e.triangle(c(E,8.8,4.1),c(E*5.2,13,4.3),c(E,13.5,4.05),o),cn(e,c(E*4.7,-2.3,3.6),c(E*4.7,2.1,3.6),1.75,1.6,0,i);e.quad(c(0,8.3,4.5),c(0,12,9),c(0,13.9,9.05),c(0,14,4.1),r)}}function Np(e,n,t,i,o,r){const a=new Pi,s=new Pi,u=new Pi,d=(x,p,l,c,b,E)=>{if(r){const h=Math.max(1,Math.ceil(E/4));for(let R=0;R<=h;R++){const T=E*(R/h-.5);if(r.contains([p+Math.cos(b)*T,l,c-Math.sin(b)*T],.8))return}}i(x,p,l,c,b,E)};for(const x of n.buildings)a.clip=r?.forFootprint(x[8]),Pp(a,x,t,d,o);for(const x of n.areas)s.clip=u.clip=r?.forMappedSurface(x[4]),Lp(s,u,x,t);const _=new Map,g=new Map,f=x=>{let p=g.get(x);return p||(p=fa(x,t),g.set(x,p)),p};for(const x of n.paths)s.clip=u.clip=r?.forMappedSurface(x[5],x[3],3),Dp(s,u,x,t,n,_,f);s.clip=void 0,Up(s,n,t),Ip(s,n,t),a.add(e)&&(e.children.at(-1).name="Mapped buildings");const m=s.add(e);m&&hp(m,.38,.29),u.add(e,.26)}function Wt(e,n){const t=Math.abs(gt(e,n))/tc;return 10.185+st(e,n)-on+2.3*t}function Op(e,n){for(const t of di(e)){if(t.structure==="elevated")continue;const i=Math.abs(n-t.position)-t.platformLength/2;if(i>=45)continue;const o=Math.min(1,1-i/45);return o*o*(3-2*o)}return 0}const Yn={left:-8.65,right:10.75},Qt={left:-2.6,right:6.6},Ui={left:-9.15,right:10.45},Ii=8.55,Kn=1,Dt=10,Fp=1e-4,Zn=180;function*Cn(e){for(let n=Math.floor(e.minX/Zn);n<=Math.floor(e.maxX/Zn);n++)for(let t=Math.floor(e.minZ/Zn);t<=Math.floor(e.maxZ/Zn);t++)yield n+":"+t}function Rr(e){const n=new Map;for(const t of e)for(const i of Cn(t)){const o=n.get(i);o?o.push(t):n.set(i,[t])}return n}function $n(e){return{minX:Math.min(...e.map(n=>n[0])),maxX:Math.max(...e.map(n=>n[0])),minZ:Math.min(...e.map(n=>n[2])),maxZ:Math.max(...e.map(n=>n[2]))}}function Qn(e,n){return e.minX<=n.maxX&&e.maxX>=n.minX&&e.minZ<=n.maxZ&&e.maxZ>=n.minZ}function Bp(e,n){return Math.abs(e.position-n)-e.platformLength/2}function Vt(e,n){let t=20;for(const i of e.stations){if(i.platformLayout?.kind==="island")continue;const o=Bp(i,n);if(o<=4)return 1;t=Math.min(t,o)}return(20-t)/16}function Hp(e,n){const t=[],i=[];let o=e.at(-1),r=n(o);for(const a of e){const s=n(a);if(r>=0!=s>=0){const u=r/(r-s),d=[o[0]+(a[0]-o[0])*u,o[1]+(a[1]-o[1])*u,o[2]+(a[2]-o[2])*u];t.push(d),i.push(d)}s>=0?t.push(a):i.push(a),o=a,r=s}return{inside:t,outside:i}}function br(e,n){if(n.some(o=>e.every(r=>o(r)<0)))return[e];const t=[];let i=e;for(const o of n){const{inside:r,outside:a}=Hp(i,o);if(a.length>=3&&t.push(a),r.length<3)break;i=r}return t}class Gp{sections=[];surfaceSections=[];buildingIndex;surfaceIndex;constructor(n,t,i=n.structures,o){const r=[];n.fullSceneryClearance&&(this.addSections(t,-100,n.length+100,Qt),r.push([-100,n.length+100]));const a=n.stations.find(d=>d.id==="sentral"),s=n.stations.find(d=>d.id==="bandar");a&&s&&r.push([Math.min(a.position,s.position)-40,Math.max(a.position,s.position)+40]);for(const d of n.stations){const _=d.position-d.platformLength/2-3,g=d.position+d.platformLength/2+3;this.addSections(t,_-160,_,Qt),this.addSections(t,_,g,Yn),n.fullSceneryClearance&&this.addSections(t,_,g,Yn,this.surfaceSections,-.35,7.09),this.addSections(t,g,g+160,Qt),d.id==="putrajaya"&&r.push([_-650,g+650])}for(const[d,_,g]of i)g==="tunnel"&&(this.addSections(t,d-30,_+30,Qt),n.fullSceneryClearance&&(this.addSections(t,d,_,Ui),this.addSections(t,d,_,Ui,this.surfaceSections,-.35,7.09)),r.push([d-30,_+30]));const u=[];for(const[d,_]of r.sort((g,f)=>g[0]-f[0])){const g=u.at(-1);g&&d<=g[1]?g[1]=Math.max(g[1],_):u.push([d,_])}for(const[d,_]of u)this.addSections(t,d,_,Qt,this.surfaceSections,-.18,7.09);for(const d of di(n)){const _=d.platformLayout.kind==="stacked",g=d.platformLength/2+(_?nc+16:ic),f=d.structure==="underground"||d.structure==="trench";for(let m=d.position-g;m<d.position+g;m+=Dt){const x=f?Math.max(Wt(n,m),Wt(n,m+Dt))+.27:Math.max(st(n,m),st(n,m+Dt))+3.3,p={left:f?Ui.left:-3.3,right:x},l=_?gt(n,m):0,c=_?gt(n,m+Dt):0,b=Math.min(0,l,c),E=Math.max(0,l,c);this.addSections(t,m,m+Dt,p,this.sections,-.75,Ii,b,E),this.addSections(t,m,m+Dt,p,this.surfaceSections,-.35,7.09,b,E)}if(d.platformLayout.kind==="side"){const m=d.platformLength/2+3,x={left:Yn.left,right:d.platformLayout.trackSpacing+_n+qi+.55};this.addSections(t,d.position-m,d.position+m,x),this.addSections(t,d.position-m,d.position+m,x,this.surfaceSections,-.35,7.09)}}if(o){const{track:d,stop:_,route:g}=o;if(this.addSections(d,_-290,_+290,Qt),this.addSections(d,_-62,_+62,Yn),this.addSections(d,_-290,_+290,Qt,this.surfaceSections,-.18,7.09),g)for(let f=_-225;f<_+225;f+=Dt){const x={left:-3.3,right:Math.max(st(g,f),st(g,f+Dt))+3.3};this.addSections(d,f,f+Dt,x),this.addSections(d,f,f+Dt,x,this.surfaceSections,-.35,7.09)}}this.buildingIndex=Rr(this.sections),this.surfaceIndex=Rr(this.surfaceSections)}addSections(n,t,i,{left:o,right:r},a=this.sections,s=-.75,u=Ii,d=0,_=0){for(let g=t;g<i;g+=Dt){const f=n(g),m=n(Math.min(g+Dt,i)),x=m.x-f.x,p=m.z-f.z,l=Math.hypot(x,p);if(l<Fp)continue;const c=x/l,b=p/l,E=Math.min(f.y,m.y)+s+d,h=Math.max(f.y,m.y)+u+_,R=I=>(I[0]-f.x)*c+(I[2]-f.z)*b,T=I=>(I[2]-f.z)*c-(I[0]-f.x)*b,w=[I=>R(I)+Kn,I=>l+Kn-R(I),I=>T(I)-o,I=>r-T(I)],L=I=>f.y+(m.y-f.y)*R(I)/l,A=[...w,I=>I[1]-E,I=>h-I[1]],S=[...w,I=>I[1]-L(I)+.34-d,I=>Ii+.3+L(I)+_-I[1]],y=[];for(const I of[o,r])for(const z of[-Kn,l+Kn])y.push([f.x+z*c-I*b,0,f.z+z*b+I*c]);a.push({...$n(y),bottom:E,top:h,planes:A,terrainPlanes:S})}}contains(n,t=0){return this.inVolume(this.buildingIndex,n,t)}containsSurface(n,t=0){return this.inVolume(this.surfaceIndex,n,t)}intersectsScenery(n,t,i,o,r){const a={minX:n-r,maxX:n+r,minZ:t-r,maxZ:t+r},s=[n,i,t];for(const u of Cn(a))for(const d of this.buildingIndex.get(u)??[])if(!(o<d.bottom||i>d.top||!Qn(a,d))&&d.planes.slice(0,4).every(_=>_(s)>=-r))return!0;return!1}inVolume(n,t,i){const[o,r,a]=t,s=Math.max(0,i),u={minX:o-s,maxX:o+s,minZ:a-s,maxZ:a+s};return[...Cn(u)].some(d=>n.get(d)?.some(_=>o>=_.minX-i&&o<=_.maxX+i&&r>=_.bottom-i&&r<=_.top+i&&a>=_.minZ-i&&a<=_.maxZ+i&&_.planes.every(g=>g(t)>=-i)))}forFootprint(n){return this.forGeometry(n,this.buildingIndex)}forMappedSurface(n,t=0,i=2){return this.forGeometry(n,this.surfaceIndex,t*.75+1,i)}cutTerrain(n){const t=$n(n),i=Math.min(...n.map(s=>s[1])),o=Math.max(...n.map(s=>s[1])),r=new Set;for(const s of Cn(t))for(const u of this.buildingIndex.get(s)??[])u.top+.5>=i&&u.bottom<=o&&Qn(t,u)&&r.add(u);let a=[n];for(const s of r)if(a=a.flatMap(u=>br(u,s.terrainPlanes)),!a.length)break;return a.length!==1||a[0]!==n?a:void 0}forGeometry(n,t,i=0,o=2){const r=[];for(let u=0;u<n.length;u+=o)r.push([n[u],0,n[u+1]]);const a=$n(r);a.minX-=i,a.maxX+=i,a.minZ-=i,a.maxZ+=i;const s=[...new Set([...Cn(a)].flatMap(u=>t.get(u)??[]))].filter(u=>Qn(a,u));if(s.length)return u=>{const d=$n(u),_=Math.min(...u.map(m=>m[1])),g=Math.max(...u.map(m=>m[1]));let f=[u];for(const m of s){if(!f.length)break;m.top<_||m.bottom>g||!Qn(d,m)||(f=f.flatMap(x=>br(x,m.planes)))}return f}}}function Qi(e,n){return e.positionReference==="center"?oc(n)/2:0}class da{front=new Ie;rear=new Ie;up=new Ie(0,1,0);basis=new Sn;place(n,t,i,o){const{carLength:r,carPitch:a,bogieSpacing:s=r*.7}=n.layout,u=s/2;for(const[d,_]of n.cars.entries()){const g=t-i*(r/2+d*a),f=o(g+i*u),m=o(g-i*u);_.position.copy(f).add(m).multiplyScalar(.5),_.quaternion.setFromRotationMatrix(this.basis.lookAt(m,f,this.up)),_.updateMatrix()}for(const[d,_]of(n.connections??[]).entries())this.front.set(0,1.49,r/2).applyMatrix4(n.cars[d].matrix),this.rear.set(0,1.49,-r/2).applyMatrix4(n.cars[d+1].matrix),_.position.copy(this.front).lerp(this.rear,.5),_.quaternion.setFromRotationMatrix(this.basis.lookAt(this.rear,this.front,this.up)),_.scale.z=this.front.distanceTo(this.rear)+.09}}const un=new jr,kp=new Ie(0,1,0),Vp=new Ie(0,0,1);function $e(e,n,t,i,o=.015){const r=new Ie().subVectors(n,e),a=r.length();return r.z<0&&r.negate(),{p:e.clone().lerp(n,.5),s:new Ie(t,i,a+o),q:new Jr().setFromUnitVectors(Vp,r.normalize())}}function Et(e,n,t,i){const o=new no(n,t,i.length);for(const[r,a]of i.entries())un.position.copy(a.p),un.scale.copy(a.s),a.q?un.quaternion.copy(a.q):un.quaternion.setFromAxisAngle(kp,a.yaw??0),un.updateMatrix(),o.setMatrixAt(r,un.matrix),a.color&&o.setColorAt(r,a.color);o.computeBoundingSphere(),e.add(o)}const wr=145,Cr=5;function ua(e,n){if(e.electrification==="third-rail")return 0;const t=e.stations.find(o=>o.id==="putrajaya");if(!t)return 0;const i=Math.max(0,1-Math.max(0,Math.abs(n-t.position)-120)/450);return 13*i*i*(3-2*i)}function Ji(e,n,t){const i=e.point(t),o=e.point(t-.8),r=e.point(t+.8),a=o.z-r.z,s=r.x-o.x,u=Math.hypot(a,s)||1;return{x:i.x,z:i.z,nx:a/u,nz:s/u,y:e.elevation(t)+n.railDatum(e,t)+ua(e,t)}}function ji(e,n,t){return new Ie(e.x+e.nx*n,e.y+t,e.z+e.nz*n)}function pa(e,n,t,i=0,o=0){return ji(Ji(e,n,t),i,o)}function zp(e){return{...e,buildings:e.buildings.map(n=>n[1]===961422433?[n[0],n[1],"mrt-terminal",n[3],n[4],n[5],...n.slice(6)]:n[1]===1164909159?[n[0],n[1],"station","Putrajaya & Cyberjaya · ERL",n[4],n[5],...n.slice(6)]:n)}}class Wp{constructor(n,t){this.data=n,this.terrain=t,this.root.name="Putrajaya adjacent railway";const i=new Xt,o=new yt({color:"#9c9f9f",roughness:.4}),r=new yt({color:"#858a88",roughness:.88}),a=n.route.electrification!=="third-rail",s=n.route.stations.find(f=>f.position===n.otherStop)?.platformLayout,u=Math.max(-290,-n.otherStop-110),d=Math.min(290,n.route.length-n.otherStop+110);let _=Ji(n.route,t,n.otherStop+u),g=st(n.route,n.otherStop+u);for(let f=u;f<d;f+=wr){const m=[],x=[];for(let p=f;p<Math.min(f+wr,d);p+=Cr){const l=n.otherStop+p+Cr,c=Ji(n.route,t,l),b=st(n.route,l),E=(h,R,T,w,L,A=R)=>h.push($e(ji(_,R,T),ji(c,A,T),w,L,.02));E(m,0,-.36,3.5,.48),E(m,g,-.36,3.5,.48,b);for(const h of[-.75,.75])E(x,h,.04,.075,.12),E(x,g+h,.04,.075,.12,b+h);if(Math.abs(p)<55&&(s?.kind==="island"&&E(m,g/2,.55,g-2*_n,1.86),a))for(const h of[-3.75,g+3.75])E(m,h,-.03,3.5,.48),E(x,h,4.8,3.6,.19);_=c,g=b}Et(this.root,i,r,m),Et(this.root,i,o,x)}}data;terrain;root=new lt;placement=new da;trains=new Map;track=(n,t=0,i=0)=>pa(this.data.route,this.terrain,n,t,i);draw(n,t){if(this.root.visible=Math.abs(n-this.data.playerStop)<420,!!this.root.visible){for(const i of this.trains.values())i.root.visible=!1;for(const i of this.data.trainsAt(t)){let o=this.trains.get(i.direction);o||(o=this.data.makeTrain(),this.trains.set(i.direction,o),this.root.add(o.root)),o.root.visible=!0;const r=i.front+i.direction*Qi(this.data.route,o.layout);this.placement.place(o,r,i.direction,a=>this.track(a,i.direction<0?st(this.data.route,a):0,.13))}}}photoView(n){const t=this.track(this.data.otherStop,st(this.data.route,this.data.otherStop)/2),i=t.clone().sub(n).setY(0).normalize(),o=n.clone().lerp(t,.5),r=new Ie(-i.z,0,i.x);r.z>0&&r.negate();const a=o.clone().addScaledVector(r,123);return a.y=Math.max(n.y,t.y)+16,{eye:a,target:o}}}function Xp(e,n,t){const{x:i,z:o}=e.point(t),r=e.point(t-4),a=e.point(t+4),s=a.x-r.x,u=a.z-r.z,d=Math.hypot(s,u)||1;return{x:i,y:e.elevation(t)+n.railDatum(e,t)+ua(e,t),z:o,nx:-u/d,nz:s/d}}function so(e,n,t,i,o,r,a,s){const u=st(e,o)-on,d=Math.max(-r,r-u),_=Math.min(1,Math.max(0,(d-7)/48)),g=n.groundElevation(a??i.x+i.nx*r,s??i.z+i.nz*r),f=Math.max(-38,Math.min(60,g-i.y)),m=.36*Math.sin(o*.038+r*.041)+.21*Math.cos(r*.093-o*.028),x=t.find(([E,h,R])=>R==="bridge"&&o>=E&&o<=h),p=x?Math.min(6.5,Math.min(o-x[0],x[1]-o)*.25):0,l=-.6+_*(f+m)-p*(1-_),c=e.fullSceneryClearance?t.find(([E,h,R])=>R==="tunnel"&&o>=E-30&&o<=h+30):void 0;if(c){const[E,h]=c,R=_t.smoothstep(d,13,54),T=_t.smoothstep(Math.max(E-o,o-h,0),0,30),w=Math.min(0,gt(e,o));return _t.lerp(w-.65+R*(f+m-w),l,T)}const b=Math.max(0,Math.min(1,(14-Math.abs(r))/4.5));return l>-.55&&b?_t.lerp(l,-.55,b*Vt(e,o)):l}function qp(e,n,t,i,o,r,a){const s=n.position(e,o),u=i(s),d=(r-u.x)*u.nz-(a-u.z)*u.nx,_=s+_t.clamp(d,-95,95),g=i(_),f=(r-g.x)*g.nx+(a-g.z)*g.nz,m=Math.hypot(r-g.x,a-g.z),x=t.some(([p,l,c])=>c==="tunnel"&&_>=p&&_<l);return{ground:g.y+so(e,n,t,g,_,f,r,a),rail:g.y,gap:m,covered:x}}function Yp(e,n,t,i){const o=[],r=a=>[e[a],e[a+1],e[a+2]];for(let a=0;a<t.length;a+=3){const s=t[a]*3,u=t[a+1]*3,d=t[a+2]*3,_=r(s),g=r(u),f=r(d),m=i.cutTerrain([_,g,f]);if(!m){o.push(s/3,u/3,d/3);continue}const x=g[0]-_[0],p=g[2]-_[2],l=f[0]-_[0],c=f[2]-_[2],b=x*c-p*l;for(const E of m){const h=e.length/3;for(const[R,T,w]of E){const L=R-_[0],A=w-_[2],S=b?(L*c-A*l)/b:0,y=b?(x*A-p*L)/b:0;e.push(R,T,w);for(let I=0;I<3;I++)n.push(n[s+I]*(1-S-y)+n[u+I]*S+n[d+I]*y)}for(let R=1;R+1<E.length;R++)o.push(h,h+R,h+R+1)}}return o}function Kp(e,n,t,i,o,r,a,s){const u=[],d=[],_=[],g=[-850,-620,-450,-360,-250,-180,-128,-96,-72,-54,-40,-30,-24,-18,-13,-9,-7,-5,0,5,7,9,13,18,24,30,40,54,72,96,128,180,250,360,450,620,850];for(let x=o,p=0;x<=r;x+=7,p++){const l=i(x),c=t.some(([b,E,h])=>h==="tunnel"&&x>=b&&x<E);for(const[b,E]of g.entries()){const h={x:l.x+E*l.nx,z:l.z+E*l.nz,y:l.y+so(e,n,t,l,x,E)};u.push(h.x,h.y,h.z);const R=.5+.5*Math.sin(x*1.89+E*2.48+Math.sin(x*.63+E)),T=n.cover(a,h.x,h.z);T==="lake"&&Math.abs(E)>11&&(u[u.length-2]-=.95);const w=new pe().setHSL(.225+R*.066,.42+R*.2,.16+R*.105);if((T==="solid"||T==="lot"||T==="apron")&&w.setHSL(.12,.08,.22+R*.07),T==="lake"&&w.setHSL(.45,.22,.21+R*.05),T==="forest"&&w.multiplyScalar(.8),T==="field"&&w.setHSL(.205+R*.04,.39,.19+R*.075),Math.abs(E)<7&&w.setHSL(.135,.19,.17+R*.07),c&&w.setHSL(.11,.11,.13+R*.03),d.push(w.r,w.g,w.b),b>0&&p>0){const L=p*g.length+b;_.push(L-g.length-1,L-g.length,L-1,L-g.length,L,L-1)}}}const f=new Ut,m=s?Yp(u,d,_,s):_;return f.setAttribute("position",new wt(u,3)),f.setAttribute("color",new wt(d,3)),f.setIndex(m),f.computeVertexNormals(),f}function Jt(e,n=.74,t=.05){return new yt({color:e,roughness:n,metalness:t})}function yr(e,n,t){const i=document.createElement("canvas");i.width=i.height=512;const o=i.getContext("2d");o.fillStyle="#152124",o.fillRect(0,0,512,512),o.textAlign="center",o.textBaseline="middle";for(let a=0;a<=t;a+=10){const s=(a/t*260+140)*Math.PI/180,u=Math.cos(s),d=Math.sin(s),_=a%20===0;o.beginPath(),o.moveTo(256+u*(_?181:195),256+d*(_?181:195)),o.lineTo(256+u*216,256+d*216),o.strokeStyle=a>n?"#e8a273":"#d8dfcf",o.lineWidth=_?7:3,o.stroke(),_&&(o.font="600 32px sans-serif",o.fillStyle="#e5eddf",o.fillText(String(a),256+u*151,256+d*151))}o.font="600 28px sans-serif",o.fillStyle="#bacdca",o.fillText(e,256,366);const r=new oo(i);return r.colorSpace=si,new mt({map:r,toneMapped:!1})}class Zp{constructor(n,t="km/h"){this.limit=n,this.unit=t,this.dialMaximum=Math.ceil((n+10)/20)*20,this.dial=yr(t,n,this.dialMaximum),this.root.position.set(0,-.62,-1.49),this.root.rotation.x=.16;const i=new Zs;i.moveTo(-1.31,-.45),i.lineTo(1.31,-.45),i.quadraticCurveTo(1.46,-.45,1.46,-.29),i.lineTo(1.46,.42),i.quadraticCurveTo(1.46,.57,1.28,.59),i.lineTo(-1.28,.59),i.quadraticCurveTo(-1.46,.57,-1.46,.42),i.lineTo(-1.46,-.29),i.quadraticCurveTo(-1.46,-.45,-1.31,-.45);const o=new $s(i,{depth:.095,bevelEnabled:!0,bevelThickness:.018,bevelSize:.017,bevelSegments:2});o.rotateX(Math.PI/2),this.root.add(new Ke(o,this.shell)),this.block(this.root,this.inset,0,.035,-.36,2.52,.08,.11),this.makeGauge(),this.power=this.makeLever(-.38,.02,"#303942"),this.brake=this.makeLever(.38,.02,"#6b5142"),this.makeSwitches()}limit;unit;root=new lt;box=new Xt;round=new io(1,1,1,24);shell=Jt("#46535a");inset=Jt("#232e34");grip=Jt("#20262a");steel=Jt("#a3acab",.44,.28);power;brake;needle=new lt;dial;dialMaximum;doorLamp=new mt({color:"#40514d"});brakeLamp=new mt({color:"#593f35"});block(n,t,i,o,r,a,s,u){const d=new Ke(this.box,t);return d.position.set(i,o,r),d.scale.set(a,s,u),n.add(d),d}cylinder(n,t,i,o,r,a,s){const u=new Ke(this.round,t);return u.position.set(i,o,r),u.scale.set(a,s,a),n.add(u),u}makeLever(n,t,i){const o=new lt;o.position.set(n,0,t),this.root.add(o),this.block(o,this.inset,0,.018,0,.23,.037,.28),this.block(o,this.steel,0,.039,0,.145,.009,.193),this.block(o,this.grip,0,.045,0,.048,.017,.176);for(const a of[-1,1])for(const s of[-1,1])this.cylinder(o,this.steel,a*.093,.04,s*.111,.011,.007);const r=new lt;r.position.y=.044,o.add(r),this.cylinder(r,this.steel,0,.073,0,.019,.146),this.cylinder(r,Jt(i,.58),0,.151,0,.031,.131).rotation.z=Math.PI/2;for(const a of[-.038,0,.038])this.cylinder(r,this.grip,a,.151,0,.032,.005).rotation.z=Math.PI/2;return r}makeGauge(){const n=new lt;n.position.set(0,.09,-.215),n.rotation.x=-.54,this.root.add(n),this.block(n,this.inset,0,.024,-.009,.314,.272,.093),this.cylinder(n,this.steel,0,.025,.044,.126,.022).rotation.x=Math.PI/2,this.cylinder(n,this.grip,0,.025,.057,.118,.016).rotation.x=Math.PI/2;const t=new Ke(new ea(.109,40),this.dial);t.position.set(0,.025,.066),n.add(t),this.needle.position.copy(t.position),n.add(this.needle);const i=new mt({color:"#efb475"});this.block(this.needle,i,.037,0,.003,.104,.006,.004),this.cylinder(n,this.steel,0,.025,.073,.012,.012).rotation.x=Math.PI/2}makeSwitches(){this.block(this.root,this.inset,0,.024,.084,.31,.053,.177);for(const[n,t,i]of[[-.099,"#bbc8bd",this.doorLamp],[0,"#a38042",this.brakeLamp],[.099,"#4d7874",void 0]])this.cylinder(this.root,this.steel,n,.058,.09,.033,.018),this.cylinder(this.root,Jt(t,.54),n,.074,.09,.023,.021),i&&this.cylinder(this.root,i,n,.056,.032,.013,.01);for(const n of[-.67,.67])this.block(this.root,this.inset,n,.022,-.087,.22,.048,.269);for(let n=-3;n<=3;n++)this.block(this.root,this.grip,-.67+n*.024,.051,-.087,.01,.012,.21),this.block(this.root,this.grip,.67+n*.024,.051,-.087,.01,.012,.21);this.cylinder(this.root,this.inset,.64,.018,.164,.053,.033),this.cylinder(this.root,Jt("#a54f47",.58),.64,.056,.164,.045,.05)}setUnit(n){if(n===this.unit)return;const t=yr(n,this.limit,this.dialMaximum);this.dial.map?.dispose(),this.dial.map=t.map,t.dispose(),this.unit=n}update(n){const t=n.emergency||n.protection==="intervening";this.power.rotation.x=-.54*n.throttle/rc,this.brake.rotation.x=.54*(t?1:n.brake/ac),this.needle.rotation.z=_t.degToRad(-140-_t.clamp(n.speed*3.6/this.dialMaximum,0,1)*260),this.doorLamp.color.set(n.doors?"#83dccd":"#40514d"),this.brakeLamp.color.set(t?"#ff9380":"#593f35")}}function $p(e,n){switch(n.phase){case"ready":return{status:"destination",station:e.stations[e.calls.at(-1)].name};case"overrun":return{status:"interrupted",station:""};case"berth":case"dwelling":return{status:"arrived",station:e.stations[n.stationIndex].name};case"complete":return{status:"terminus",station:e.stations[n.stationIndex].name};default:return{status:"next",station:e.stations[n.stationIndex].name}}}const ti=126,Pr=2.45,Qp=6.34,Rn=72,Nt=16;function hn(e,n){const t=Math.abs(e)/(ti/2),i=5.25*Math.exp(-((t/.29)**2)),o=2.76*t**5,r=Math.sin(Math.PI*n)**.8*(1.22+.5*(1-t));return 3.68+i+o+r+.22*n}function Jp(e,n,t,i,o){const r=[],a=[],s=[],u=[],d=[],_=[],g=new pe("#c4c3bd"),f=new pe("#565e64"),m=(h,R,T=0)=>{const w=.25*(Math.abs(h)/(ti/2))**7;return n(t+h,i+o*R*(Qp+w),hn(h,R)+T)},x=[[-ti/2,-Pr],[Pr,ti/2]],p=(h,...R)=>{for(const T of R)h.push(T.x,T.y,T.z)},l=(h,R)=>{const T=h.clone(),w=R.clone();T.y-=.16,w.y-=.16,p(_,h,R,T,R,w,T),p(d,h,R)};for(const[h,R]of x){const T=r.length/3;for(let w=0;w<=Rn;w++){const L=_t.lerp(h,R,w/Rn);for(let S=0;S<=Nt;S++){const y=S/Nt,I=m(L,y);r.push(I.x,I.y,I.z);const z=Math.abs(L)>27&&Math.abs(L)<48&&y>.27&&y<.67,B=.94+.065*(w%3)/2,W=z?f:g;if(s.push(W.r*B,W.g*B,W.b*B),w>0&&S>0){const F=T+w*(Nt+1)+S,Z=F-Nt-2,U=Z+1,J=F-1;o>0?a.push(Z,U,J,U,F,J):a.push(Z,J,U,U,J,F)}}if(w%2===0)for(let S=0;S<Nt;S++)p(u,m(L,S/Nt,.025),m(L,(S+1)/Nt,.025));const A=_t.lerp(h,R,(w+1)/Rn);if(w<Rn)for(const S of[0,1])l(m(L,S),m(A,S));if(w===0||w===Rn)for(let S=0;S<Nt;S++)l(m(L,S/Nt),m(L,(S+1)/Nt))}}const c=new Ut;c.setIndex(a),c.setAttribute("position",new wt(r,3)),c.setAttribute("color",new wt(s,3)),c.computeVertexNormals();const b=new Ke(c,new yt({vertexColors:!0,side:vt,metalness:.23,roughness:.55}));b.name="Salak Tinggi wave canopy",e.add(b);const E=new Ut;E.setAttribute("position",new wt(_,3)),E.computeVertexNormals(),e.add(new Ke(E,new yt({color:"#adb0ab",side:vt,roughness:.75})));for(const[h,R]of[[u,"#808683"],[d,"#596160"]]){const T=new Ut;T.setAttribute("position",new wt(h,3)),e.add(new to(T,new Qs({color:R})))}}function jp(e,n,t,i,o,r){const a=new Map,s=new Xt,u=new io(.5,.5,1,12).rotateX(Math.PI/2),d=new Ie(0,0,1),_=new jr,g=(f,m,x,p,l)=>{const c=new Ie().subVectors(x,m);_.position.copy(m).lerp(x,.5),_.scale.set(p,l,c.length()+.005),_.quaternion.setFromUnitVectors(d,c.normalize()),_.updateMatrix();const b=a.get(f)??[];b.push(_.matrix.clone()),a.set(f,b)};for(const[f,m]of[[-1.98,-1],[5.88,1]]){Jp(e,n,i,f+m*.06,m);const x=p=>f+m*p;for(let p=t-o/2;p<t+o/2;p+=4){const l=Math.min(p+4,t+o/2);g("#a5a49b",n(p,x(3.05),.15),n(l,x(3.05),.15),6.1,1),g("#ddd1ba",n(p,x(.15),.654),n(l,x(.15),.654),.3,.038),g("#dfac42",n(p,x(.56),.675),n(l,x(.56),.675),.27,.037),g("#7f8179",n(p,x(.72),.66),n(p,x(5.96),.66),.034,.018)}for(const p of[-55,-43,-31,-19,-7,7,19,31,43,55]){const l=i+p;for(const[c,b]of[[1,.15],[5.5,.86]]){const E=hn(p,b)-.19;g("#abb4b2",n(l,x(c),.64),n(l,x(c),E),.28,.29),g("#6b7572",n(l-.28,x(c),.8),n(l+.28,x(c),.8),.52,.3)}if(g("#899391",n(l,x(.94),hn(p,.14)-.2),n(l,x(5.55),hn(p,.87)-.2),.24,.26),g("#f4dfb5",n(l-1.22,x(1.4),hn(p,.2)-.3),n(l+1.22,x(1.4),hn(p,.2)-.3),.18,.1),Math.abs(p)===31||Math.abs(p)===43){const c=x(4.8);g("#787d77",n(l-1.1,c,1.13),n(l+1.1,c,1.13),.48,.12);for(const b of[l-.82,l+.82])g("#53605d",n(b,c,.66),n(b,c,1.11),.14,.15)}}for(const p of[-43,32])r(i+p,x(1),2.69,m)}for(const[f,m]of a){const x=f==="#f4dfb5"?new mt({color:f}):new yt({color:f,roughness:.81}),p=new no(f==="#abb4b2"?u:s,x,m.length);m.forEach((l,c)=>p.setMatrixAt(c,l)),p.computeBoundingSphere(),e.add(p)}}const eh={sentral:"KTM Komuter · LRT Kelana Jaya · KL Monorail",bandar:"Terminal Bersepadu Selatan · KTM Komuter · LRT Sri Petaling",putrajaya:"MRT Putrajaya Line"};function Lr(e,n,t=!1){const i=Gn.transit.stopIds.find(s=>s===n.id);if(!i||e.serviceId!=="transit"&&e.serviceId!=="express"||e.direction!=="city"&&e.direction!=="airport")return;const o=e.serviceId==="express"&&Gn.express.stopIds.some(s=>s===i)?Gn.express:Gn.transit,r=e.direction==="airport"!==t,a=e.stations.find(s=>s.id===(r?"terminal2":"sentral"));if(a)return{name:n.name,service:o.name,destination:i===a.id?null:a.name,connection:eh[i]}}function th(e){const n=document.createElement("canvas");n.width=768,n.height=224;const t=n.getContext("2d");t.fillStyle="#101923",t.fillRect(0,0,768,224),t.fillStyle="#ad3d72",t.fillRect(0,0,11,224),t.fillStyle="#f6d9e7",t.font="bold 27px Arial",t.fillText(e.service,27,38,711),t.fillStyle="#f8fafe",t.font="bold 60px Arial",t.fillText(e.name,27,103,714),t.fillStyle="#314455",t.fillRect(27,117,714,2),t.fillStyle="#e8f0ff",t.font="bold 34px Arial",t.fillText(e.destination?"Ke / Towards  "+e.destination:"Ketibaan / Arrivals",27,163,714),e.connection&&(t.fillStyle="#b8cede",t.font="bold 21px Arial",t.fillText("Sambungan / Connections  ·  "+e.connection,27,200,714));const i=new oo(n);return i.colorSpace=si,new mt({map:i,toneMapped:!1})}function nh(e,n,t=4.05){const i=new lt;i.name="ERL platform wayfinding";const o=t*224/768,r=new yt({color:"#29353d",roughness:.72}),a=new Ke(new Xt(t,o,.055),r);i.add(a);const s=new On(t,o),u=th(e);for(const g of[-1,1]){const f=new Ke(s,u);f.name=e.name,f.position.z=g*.045,f.rotation.y=g<0?Math.PI:0,i.add(f)}const d=n-o/2,_=new Xt(.07,d,.075);for(const g of[-1,1]){const f=new Ke(_,r);f.position.set(g*t*.36,-o/2-d/2,0),i.add(f)}return i}function ih(e){const n=e.stations.find(a=>a.id==="putrajaya"),t=sc(e).filter(([a,s])=>!n||!(a<=n.position&&s>=n.position&&s-a<200)),i=e.structures.filter(([a,s,u])=>u==="bridge"&&!t.some(([d,_])=>d<=a&&s<=_)),o=di(e).filter(a=>a.structure==="elevated");if(!o.length)return[...t,...i].sort((a,s)=>a[0]-s[0]);const r=[];for(const a of o){const s=a.platformLength/2+20;i.push([a.position-s,a.position+s,"bridge"])}for(const[a,s]of i.sort((u,d)=>u[0]-d[0])){const u=r.at(-1);u&&a<=u[1]?r[r.length-1]=[u[0],Math.max(s,u[1]),"bridge"]:r.push([a,s,"bridge"])}return[...t,...r].sort((a,s)=>a[0]-s[0])}function ha(e,n){const t=gt(e,n);return{left:-7.19-1.7*Vt(e,n),right:Wt(e,n),other:t,ceiling:7.12+Math.max(0,t),bottom:Math.min(0,t)}}function oh(e,n,t,i,o,r,a){const s=[],u=[],d=[],_=[],g=new pe("#384149"),f=new pe("#424c53"),m=new pe("#343b40"),x=Math.max(1,Math.ceil((o-i)/4)),p=n.fullSceneryClearance,l=p?4:3,c=x+1;for(let T=0;T<c;T++){const w=_t.lerp(i,o,T/x),{left:L,right:A,other:S,ceiling:y,bottom:I}=ha(n,w),z=[[L,I-.78],[L,y],[L,y],[A,y],[A,y],[A,I-.78]];p&&z.push([A,I-.28],[L,I-.28]);for(const[B,[W,F]]of z.entries()){const Z=t(w,W,F);s.push(Z.x,Z.y,Z.z);const U=B>=6?m:B===2||B===3?g:f;_.push(U.r,U.g,U.b)}if(T>0)for(let B=0;B<l;B++){const W=2*(T*l+B),F=W-l*2;u.push(F,F+1,W,F+1,W+1,W)}if(T>0&&Math.abs(S)>=7.9){const B=_t.lerp(i,o,(T-1)/x),W=gt(n,B);if(Math.abs(W)>=7.9){const F=t(B,-7.19-1.7*Vt(n,B),Math.max(0,W)-.28),Z=t(B,Wt(n,B),Math.max(0,W)-.28),U=t(w,A,Math.max(0,S)-.28),J=t(w,L,Math.max(0,S)-.28);for(const $ of[F,Z,U,F,U,J])d.push($.x,$.y,$.z)}}}const b=new Ut;b.setIndex(u),b.setAttribute("position",new wt(s,3)),b.setAttribute("color",new wt(_,3));const E=new Ke(b,new mt({vertexColors:!0,side:vt}));if(E.name="tunnel lining",e.add(E),d.length){const T=new Ut;T.setAttribute("position",new wt(d,3));const w=new Ke(T,new mt({color:m,side:vt}));w.name="Stacked platform slab",e.add(w)}const h=[],R=T=>{const w=-7.19-1.7*Vt(n,T),L=Wt(n,T),A=[[[w-.48,-.78],[w,-.78],[w,7.12],[w-.48,7.12]],[[w-.48,7.12],[L+.48,7.12],[L+.48,7.55],[w-.48,7.55]],[[L,-.78],[L+.48,-.78],[L+.48,7.12],[L,7.12]]];for(const[S,y,I,z]of A)for(const[B,W]of[S,y,I,S,I,z]){const F=t(T,B,W);h.push(F.x,F.y,F.z)}};if(r&&R(i),a&&R(o),h.length){const T=new Ut;T.setAttribute("position",new wt(h,3)),T.computeVertexNormals(),e.add(new Ke(T,new yt({color:"#858883",side:vt,roughness:.8})))}}function Dr(e,n){return e.find(t=>Math.abs(t.position-n)<=t.platformLength/2)}function rh(e,n){const t=_t.radToDeg(2*Math.atan2(8,e));return Math.min(n,Math.max(4,t))}function ah(e,n){const t=cc(e);if(!t)return[];const i=e.position+t;let o=e.position-t;const r=[],a=s=>{o<s&&r.push({from:o,to:s,center:1.1,width:18.9,height:8.04,depth:.75})};for(const[s,u]of n)if(!(u<=o)){if(s>=i)break;a(s),o=u}return a(i),r}function ma(e,n){const t=e.position-e.platformLength/2,i=e.position+e.platformLength/2;if(!e.structure&&e.id!=="salak")return{from:t,to:i,center:-5.2,width:6.6,height:4.4,depth:.29};if(e.structure!=="elevated"||e.id==="mrt-py-35")return;const o=e.platformLayout;return{from:t,to:i,center:o?o.trackSpacing/2:0,width:o?n[1]-n[0]+.6:17.6,height:7.75,depth:.33}}function _a(e){const n=e.platformLayout,t=n?.trackSpacing??on;return n?.kind==="island"?[-3.05,t+3.05]:n?.kind==="side"||n?.kind==="stacked"?[-8.23,t+8.23]:[-8.23,8.16]}class sh{constructor(n,t){this.route=n,this.tunnels=t.filter(([,,i])=>i==="tunnel");for(const i of n.stations){const o=ah(i,this.tunnels);o.length&&this.airportRoofs.set(i.id,o),this.roofs.push(...o);const r=ma(i,_a(i));r&&this.roofs.push(r)}}route;tunnels;roofs=[];airportRoofs=new Map;airportAtStation(n){return this.airportRoofs.get(n.id)??[]}at([n,t,i]){if(this.tunnels.some(([o,r])=>n>=o&&n<r)){const{left:o,right:r,ceiling:a,bottom:s}=ha(this.route,n);if(t>=o&&t<=r&&i>=s-.78&&i<a)return"tunnel"}return this.roofs.some(o=>n>=o.from&&n<o.to&&Math.abs(t-o.center)<=o.width/2&&i>=-1&&i<o.height-o.depth/2)?"roof":"open"}fromWorld(n,t,i){const o=Math.max(0,t-220),r=Math.min(this.route.length,t+220);let a=o,s=1/0;const u=p=>{const l=i(p),c=(n.x-l.x)**2+(n.z-l.z)**2;c<s&&(s=c,a=p)};for(let p=o;p<r;p+=16)u(p);u(r);const d=a;for(let p=Math.max(o,d-16);p<Math.min(r,d+16);p+=2)u(p);const _=i(a),g=(n.x-_.x)*_.nz-(n.z-_.z)*_.nx,f=a+g,m=i(f),x=(n.x-m.x)*m.nx+(n.z-m.z)*m.nz;return this.at([f,x,n.y-m.y])}}const Ur=["cab","window","overview","chase","passenger"],Ni=546,ch=1.48,ht=new Xt(1,1,1),Ir=new io(.24,.43,1,7),Oi=new ec(1,1),Nn=new Ut;Nn.setAttribute("position",new wt([0,0,0,.69,.4,-.23,1.48,.48,0,.69,.4,.23,2.23,.21,0,2.9,-.42,0],3));Nn.setIndex([0,1,2,0,2,3,1,4,2,2,4,3,2,4,5]);Nn.computeVertexNormals();function We(e,n=.86){return new yt({color:e,roughness:n})}function ot(e,n,t,i,o,r,a,s){const u=new Ke(ht,n);return u.position.set(t,i,o),u.scale.set(r,a,s),e.add(u),u}function bt(e,n,t,i,o,r,a=0){return{p:new Ie(e,n,t),s:new Ie(i,o,r),yaw:a}}function jt(e,n,t,i){const o=n.clone();o.setAttribute("trackRainExposure",new js(Float32Array.from(i,r=>r.rainExposure),1)),Et(e,o,t,i)}function Nr(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}class uh{constructor(n,t,i,o,r=lc,a="km/h",s,u){this.host=n,this.route=t,this.corridor=i,this.models=o,this.interchange=s,this.fixedBuffer=u,this.quality=r,this.desk=new Zp(t.designSpeed,a),this.renderer=new Qu({antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Qr,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.setAttribute("aria-hidden","true"),u&&(this.renderer.domElement.style.objectFit="contain"),n.append(this.renderer.domElement),this.atmosphere=new pp(this.scene,this.rig,this.cab),this.applyQuality(),this.structures=ih(t),this.shelter=new sh(t,this.structures),this.trackExposure=fc(t),this.stationClearance=new Gp(t,_=>this.track(_),this.structures,s&&{stop:s.otherStop,route:s.route,track:_=>pa(s.route,i,_)}),this.trafficModels.set("preceding",[o.preceding]),this.trafficModels.set("opposing",[o.opposing]),this.playerTrain=o.player,this.playerFrontOffset=Qi(t,this.playerTrain.layout);const d=this.playerTrain.observation;this.coach=d?.car??null,this.passengerCoaches=d?.coaches??(d?[d.car]:[]),this.scene.add(this.rig,o.preceding.root,o.opposing.root,this.playerTrain.root),this.rig.add(this.camera,this.cab),this.camera.rotation.x=-.027,this.makeCab(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(n),this.resize()}host;route;corridor;models;interchange;fixedBuffer;scene=new Js;camera=new yn(56,1,.14,1550);shelter;overviewWideFov=56;rig=new lt;cab=new lt;desk;renderer;observer;atmosphere;stationClearance;structures;trackExposure;wiper=new lt;wetness=0;chunkSurfaces=new WeakMap;chunks=new Map;signalHeads=new Map;lastChunk=Number.NaN;quality;sampleCache;mode="cab";photo=null;seat="leftSeat";coach;passengerCoaches;aim=new Ie;lastInspection=null;siding=null;switchBlades=null;trafficModels=new Map;playerTrain;playerFrontOffset;doorAmount=0;doorSide="left";lastDraw=0;trainPlacement=new da;interchangeView;frame(n){const t=this.sampleCache?.get(n);if(t)return t;const i=Xp(this.route,this.corridor,n);return this.sampleCache?.set(n,i),i}track(n,t=0,i=0){const o=this.frame(n);return new Ie(o.x+t*o.nx,o.y+i,o.z+t*o.nz)}groundOffset(n,t,i,o){const r=this.frame(n);return so(this.route,this.corridor,this.structures,r,n,t,i,o)}updateChunks(n){const t=Math.floor(n/Ni);if(t===this.lastChunk)return 0;this.lastChunk=t;const i=Zo[this.quality].ahead;let o=0;for(const[r,a]of this.chunks)if(!(r>=t-1&&r<=t+i)){this.switchBlades?.parent===a&&(this.switchBlades=null),this.scene.remove(a),this.disposeMeshes(a),this.chunks.delete(r);for(const[s,u]of this.signalHeads)u.chunk===r&&this.signalHeads.delete(s)}for(let r=t-1;r<=t+i;r++){if(this.chunks.has(r))continue;const a=r*Ni,s=a+Ni,u=new lt;this.sampleCache=new Map;const d=this.corridor.region(this.route,a,s),_=this.interchange&&a<this.interchange.playerStop+480&&s>this.interchange.playerStop-480?zp(d):d;this.makeTerrain(u,a,s,_),this.makeRailway(u,a,s),this.makeScenery(u,a,s,_),Np(u,_,(f,m,x)=>qp(this.route,this.corridor,this.structures,p=>this.frame(p),f,m,x),(f,m,x,p,l,c)=>{const b=new lt;b.position.set(m,x,p),b.rotation.y=l,this.sign(b,f,0,0,0,c,Math.max(1.45,c*.11),"#1f5061","#fff4d3"),u.add(b)},f=>this.route.point(this.corridor.position(this.route,f)),this.stationClearance),this.makeStructures(u,a,s),this.makeSignals(u,r,a,s),this.makeSiding(u,a,s),this.sampleCache=void 0;const g=[];u.traverse(f=>{!(f instanceof Ke)||!(f.material instanceof yt)||!f.material.userData.wetSurface||(g.push(f.material),xr(f.material,this.wetness))}),this.chunkSurfaces.set(u,g),this.chunks.set(r,u),this.scene.add(u),o++}return o}makeSiding(n,t,i){const o=this.siding;if(!o||o.end<t||o.from>=i)return;const r=[],a=[],s=[],u=[],d=f=>xi(o,f),_=Math.max(0,Math.ceil((t-o.from)/2.7));for(let f=o.from+_*2.7;f<Math.min(i,o.end);f+=2.7){const m=Math.min(f+2.7,o.end),x=(f+m)/2,p=this.trackExposure(x,x);d(f)<-2.6&&s.push({...$e(this.track(f,d(f),-.3),this.track(m,d(m),-.3),2.47,.37),rainExposure:p});for(const l of[-.75,.75])r.push({...$e(this.track(f,d(f)+l,.055),this.track(m,d(m)+l,.055),.069,.13),rainExposure:p});f>=o.from+74&&u.push($e(this.track(f,d(f),5.73),this.track(m,d(m),5.73),.021,.021))}const g=Math.max(0,Math.ceil((t-o.from)/.76));for(let f=o.from+g*.76;f<Math.min(i,o.end);f+=.76){const m=this.track(f,d(f),-.066);a.push({...bt(m.x,m.y,m.z,2.15,.15,.25,this.signHeading(f)),rainExposure:this.trackExposure(f,f)})}if(jt(n,ht,$t(We("#8e9996",.38),.16,.14),r),s.length&&jt(n,ht,$t(We("#5c564a"),.63,.32),s),jt(n,ht,$t(We("#777367"),.46,.3),a),Et(n,ht,We("#404b41"),u),o.from>=t&&o.from<i){const f=new lt,m=o.from+2.8;f.position.copy(this.track(m,-.04,.125)),f.rotation.y=this.signHeading(m);const x=We("#bac6bf",.39);for(const l of[-.61,.61])ot(f,x,l,0,-1.95,.067,.072,5.8);const p=this.track(m,-1.65,.18);ot(n,We("#716d4f"),p.x,p.y,p.z,.68,.43,.66),n.add(f),this.switchBlades=f}if(o.end>=t&&o.end<i){const f=this.track(o.end,d(o.end),.57);ot(n,We("#7e4840"),f.x,f.y,f.z,2.43,1.03,.48).rotation.y=this.signHeading(o.end);const m=new lt;m.position.copy(this.track(o.end,d(o.end)-1.54)),m.rotation.y=this.signHeading(o.end),ot(m,We("#6e7167"),0,.73,0,.08,1.47,.09),this.sign(m,"SIDING",0,1.51,0,1.12,.33,"#465255","#fff2d2"),n.add(m)}}makeSignals(n,t,i,o){const r=this.route.signals.filter(u=>u.position+this.playerFrontOffset>=i&&u.position+this.playerFrontOffset<o);if(!r.length)return;const a=We("#777d77"),s=We("#252c2e");for(const u of r){const d=u.position+this.playerFrontOffset,_=new lt;_.position.copy(this.track(d,-2.9)),_.rotation.y=this.signHeading(d),n.add(_),ot(_,a,0,1.55,0,.18,3.1,.2),ot(_,s,0,3.31,.08,.49,1.44,.24),ot(_,s,0,4.08,.19,.57,.14,.4),this.sign(_,"S"+(u.id+1),0,2.23,.17,.44,.225,"#223435","#fff1cb");const g=new ea(.145,18),f=m=>{const x=new mt({color:"#232729"}),p=new Ke(g,x);return p.position.set(0,m,.209),_.add(p),x};this.signalHeads.set(u.id,{chunk:t,lenses:{danger:f(3.72),caution:f(3.31),clear:f(2.9)}})}}makeTerrain(n,t,i,o){const r=this.route.fullSceneryClearance?this.stationClearance:void 0,a=Kp(this.route,this.corridor,this.structures,s=>this.frame(s),t,i,o,r);n.add(new Ke(a,new yt({vertexColors:!0,roughness:1})))}makeRailway(n,t,i){const o=[],r=[],a=[],s=[],u=[],d=[],_=[],g=[],f=[],m=Nr(213+t);for(let p=t;p<i;p+=3){const l=this.trackExposure(p+1.5,p+1.5),c=st(this.route,p),b=st(this.route,p+3),E=gt(this.route,p),h=gt(this.route,p+3);for(const[R,T,w,L]of[[0,0,0,0],[c,b,E,h]]){a.push({...$e(this.track(p,R,w-.29),this.track(p+3,T,L-.29),2.65,.35),rainExposure:l});for(const A of[-.755,.755])o.push({...$e(this.track(p,R+A,w+.055),this.track(p+3,T+A,L+.055),.069,.13),rainExposure:l})}}for(let p=Math.ceil(t/.76);p*.76<i;p++){const l=p*.76,c=this.frame(l),b=Math.atan2(-c.nz,c.nx),E=this.trackExposure(l,l),h=st(this.route,l);for(const R of[0,h]){const T=R===0?0:gt(this.route,l),w=this.track(l,R,T-.066),L=R===0||h===on?void 0:this.track(l+.5,st(this.route,l+.5)),A=L?Math.atan2(L.x-w.x,L.z-w.z):b;r.push({...bt(w.x,w.y,w.z,2.16,.15,.25,A),rainExposure:E});const S=this.track(l+m()*.5,R+(m()-.5)*2.55,T-.11);s.push({...bt(S.x,S.y,S.z,.09+m()*.14,.06,.09+m()*.15,m()*6),color:new pe().setHSL(.08,.15,.23+m()*.24),rainExposure:E})}}const x=this.route.stations.find(p=>p.id==="salak");for(let p=t;this.route.electrification!=="third-rail"&&p<i;p+=39){const l=x&&Math.abs(p-x.position)<x.platformLength/2?5.66:6.6,c=this.track(p,l);d.push(bt(c.x,c.y+3.35,c.z,.22,7.45,.24)),g.push(bt(c.x,c.y-.1,c.z,.68,.63,.62)),d.push($e(this.track(p,-1.22,6.58),this.track(p,l,6.58),.145,.16)),d.push($e(this.track(p,l,6.06),this.track(p,l-1.85,6.58),.08,.08));for(const b of[0,on])for(let E=0;E<39;E+=6.5){const h=Math.sin(E/39*Math.PI)*.48,R=Math.sin((E+6.5)/39*Math.PI)*.48;u.push($e(this.track(p+E,b,5.73),this.track(p+E+6.5,b,5.73),.022,.022)),u.push($e(this.track(p+E,b,6.51-h),this.track(p+E+6.5,b,6.51-R),.018,.018)),_.push($e(this.track(p+E,b,5.73),this.track(p+E,b,6.51-h),.018,.018))}}if(this.route.electrification==="third-rail")for(let p=t;p<i;p+=3)u.push($e(this.track(p,-1.25,.13),this.track(p+3,-1.25,.13),.09,.13)),u.push($e(this.track(p,st(this.route,p)+1.25,gt(this.route,p)+.13),this.track(p+3,st(this.route,p+3)+1.25,gt(this.route,p+3)+.13),.09,.13));for(let p=Math.ceil(t/64)*64;p<i;p+=64){if(Math.abs(st(this.route,p)-on)>.6)continue;const l=this.track(p,2.03);f.push(bt(l.x,l.y-.08,l.z,.2,.64,.19))}jt(n,ht,$t(We("#8e9996",.38),.16,.14),o),jt(n,ht,$t(We("#6f6b5f"),.46,.3),r),jt(n,ht,$t(We("#57554c"),.63,.32),a),jt(n,Oi,$t(We("#ffffff"),.63,.32),s),Et(n,ht,We("#565e58"),d),Et(n,ht,We("#878376"),g),Et(n,ht,We("#343f37"),u.concat(_)),Et(n,ht,We("#bcb7a2"),f)}besideSiding(n,t){const i=this.siding;return i&&n>=i.from&&n<=i.end&&Math.abs(t-xi(i,n))<4}makeScenery(n,t,i,o){const r=Nr(52+t),a=[],s=[],u=[],d=[],_=["#38572b","#4c6830","#657a34","#788a3b","#496e46","#274f36"].map(x=>new pe(x)),g=this.route.fullSceneryClearance||!!(this.interchange&&t<this.interchange.playerStop+350&&i>this.interchange.playerStop-350),f=(x,p,l,c,b)=>!g||!this.stationClearance.intersectsScenery(x,l,p,p+c,b);for(let x=t;x<i;x+=4.1){const p=this.route.landscape(x);if(!this.inTunnel(x,5)&&!(p==="city"&&r()<.66||p==="airport"&&r()<.54))for(const l of[-1,1]){const c=9+r()*62,b=x+r()*4;if(this.route.stations.some(F=>Math.abs(b-F.position)<F.platformLength*.62&&c<19)||this.besideSiding(b,l*c))continue;const{x:E,y:h,z:R}=this.track(b,l*c,this.groundOffset(b,l*c));if(this.corridor.occupied(o,E,R))continue;const T=3.6+r()*9.7,w=_[Math.floor(r()*_.length)],L=r()<.56,A=L?4.4:2.28*(2.25+T*.19),S=f(E,h,R,T*1.3+2.7,A);if(S&&a.push(bt(E,h+T*.47,R,.77+T*.049,T,.77+T*.049)),L){const F=r()*6.28;for(let Z=0;Z<9;Z++){const U=.7+r()*.81;S&&u.push({...bt(E,h+T*.97,R,U,U,U,F+Z*.698),color:w})}}else for(let F=0;F<4;F++){const Z=1.25+T*.19+r(),U=E+(r()-.5)*Z*1.8,J=h+T+(r()-.5)*Z,$=R+(r()-.5)*Z*1.8,ee=r()*6;S&&s.push({...bt(U,J,$,Z,Z*.68,Z,ee),color:w})}const y=l*(8+r()*12);if(this.besideSiding(b,y)||Math.abs(y)<11&&Vt(this.route,b))continue;const I=this.track(b,y,this.groundOffset(b,y)+.31);if(this.corridor.occupied(o,I.x,I.z))continue;const z=1.1+r()*1.25,B=.48+r()*.77,W=r()*6;f(I.x,I.y-B,I.z,B*2,Math.max(z,1.2))&&d.push({...bt(I.x,I.y,I.z,z,B,1.2,W),color:w})}}Et(n,Ir,We("#7f7254"),a),Et(n,Oi,We("#ffffff"),s.concat(d));const m=We("#ffffff");m.side=vt,Et(n,Nn,m,u);for(const x of this.route.stations)x.position>=t&&x.position<i&&this.makeStation(n,x);for(const{from:x,limit:p}of this.route.speedZones.slice(1)){const l=x+this.playerFrontOffset;if(l<t||l>=i)continue;const c=new lt;c.position.copy(this.track(l,2.5)),c.rotation.y=this.signHeading(l),ot(c,We("#7d8377"),0,.98,0,.08,2,.08),this.sign(c,String(p),0,2.1,0,.8,.6,"#e9d399","#1a2226"),n.add(c)}}makeStructures(n,t,i){const o=[],r=[],a=[],s=[],u=[];for(const[d,_,g]of this.structures)if(!(_<=t||d>=i)){g==="tunnel"&&oh(n,this.route,(f,m,x)=>this.track(f,m,x),Math.max(t,d),Math.min(i,_),d>=t,_<=i);for(let f=Math.max(t,d);f<Math.min(i,_);f+=5){const m=Math.min(f+5,i,_),x=Vt(this.route,f),p=Vt(this.route,m),l=(x+p)/2;if(g==="tunnel")l||s.push($e(this.track(f,-6.78,-.02),this.track(m,-6.78,-.02),.99,.29)),s.push($e(this.track(f,Wt(this.route,f)-.675,gt(this.route,f)-.02),this.track(m,Wt(this.route,m)-.675,gt(this.route,m)-.02),.99,.29));else{const c=st(this.route,f),b=st(this.route,m),E=-2.9-5.85*x,h=-2.9-5.85*p,R=c+2.9+5.85*$o(this.route,f),T=b+2.9+5.85*$o(this.route,m),w=.8+(R-E+T-h)/2;o.push($e(this.track(f,(E+R)/2,-.79),this.track(m,(h+T)/2,-.79),w,.88)),o.push($e(this.track(f,E,.18),this.track(m,h,.18),.26,.64)),o.push($e(this.track(f,R,.18),this.track(m,T,.18),.26,.64))}}for(let f=Math.ceil(Math.max(t,d)/26)*26;f<Math.min(i,_);f+=26){const m=this.track(f,g==="tunnel"?-5.8:st(this.route,f)/2,g==="tunnel"?6.88:-3.45),x=this.signHeading(f);if(g==="tunnel"){const p=Wt(this.route,f),l=gt(this.route,f);for(const[c,b]of[[-5.8,0],[p-1.885,l]]){const E=this.track(f,c,6.88+b);a.push(bt(E.x,E.y,E.z,.24,.13,3.4,x))}for(const[c,b]of[[-7.12-1.7*Vt(this.route,f),0],[p-.065,l]]){const E=this.track(f,c,3.35+b);u.push(bt(E.x,E.y,E.z,.14,6.8,.22,x))}}else f>=d+5&&f<=_-5&&r.push(bt(m.x,m.y,m.z,2.46,5.5,2,x))}}s.length&&(Et(n,ht,new mt({color:"#524e49"}),s),Et(n,ht,new mt({color:"#252e35"}),u),Et(n,ht,new mt({color:"#f1d3a8"}),a)),o.length&&Et(n,ht,We("#7e827e"),o.concat(r))}sign(n,t,i,o,r,a,s,u,d){const _=document.createElement("canvas");_.width=512,_.height=128;const g=_.getContext("2d");g.fillStyle=u,g.fillRect(0,0,512,128),g.fillStyle=d,g.font="bold 76px Arial",g.textAlign="center",g.textBaseline="middle",g.fillText(t,256,69,465);const f=new oo(_);f.colorSpace=si;const m=new Ke(new On(a,s),new mt({map:f}));m.position.set(i,o,r),n.add(m)}signHeading(n){const{nx:t,nz:i}=this.frame(n);return Math.atan2(-i,t)}makeErlWayfinding(n,t,i,o,r,a){const s=a==="approach",u=s?2.15:2.28,d=nh(t,u,s?2.9:4.05);d.position.copy(this.track(i,o,r+u)),d.rotation.y=this.signHeading(i)+(s?0:a==="opposing-track"?-Math.PI/2:Math.PI/2),n.add(d)}makeStation(n,t){const{position:i,name:o,platformLength:r,id:a,structure:s}=t,u=Lr(this.route,t);if(a==="salak"){const J=this.corridor.position(this.route,46787.1),$=Lr(this.route,t,!0);jp(n,(ee,ge,ve)=>this.track(ee,ge,ve),i,J,r,(ee,ge,ve,ne)=>{const G=ne>0?$:u;G&&this.makeErlWayfinding(n,G,ee,ge-ne*.25,.65,ne>0?"opposing-track":"own-track")}),u&&this.makeErlWayfinding(n,u,i-r*.36,-5.85,.65,"approach"),this.makeStopSign(n,i);return}const d=a==="sentral"||a==="terminal1"||a==="terminal2",_=We(d?"#a6a398":"#8c9185"),g=new mt({color:"#f2d9a2"}),f=We("#e4af46"),m=We(d?"#354955":a==="bandar"?"#5a7884":a==="putrajaya"?"#808f8d":"#567069"),x=this.shelter.airportAtStation(t),p=x.length?We("#9fa6a6"):null,l=We("#c0c0a8"),c=s==="elevated"&&a!=="mrt-py-35",b=c?We("#99a5aa"):null,E=c?new yt({color:"#526e78",opacity:.33,transparent:!0,depthWrite:!1}):null,h=t.platformLayout,R=h?.trackSpacing??on,T=h?.kind==="island",w=h?.kind==="stacked",L=h?.kind==="side"||w,A=_n+qi/2,S=T?[R/2]:L?[-A,R+A]:[-5.05],y=T?R-2*_n:L?qi:6.15,I=h?ch:.28,z=h?-.4:-.2,B=_a(t),W=ma(t,B),F=_n+.18,Z=T?[F,R-F]:L?[-F,R+F]:[-2.09],U=J=>w&&J>R?gt(this.route,i):0;for(let J=-r/2;J<r/2;J+=5){const $=i+J,ee=Math.min(i+r/2,$+5),ge=(I+z)/2,ve=S.map(ne=>({geometry:$e(this.track($,ne,ge+U(ne)),this.track(ee,ne,ge+U(ne)),y,I-z),mat:_}));for(const ne of Z)ve.push({geometry:$e(this.track($,ne,I+.014+U(ne)),this.track(ee,ne,I+.014+U(ne)),.18,.026),mat:f});if(W&&ve.push({geometry:$e(this.track($,W.center,W.height),this.track(ee,W.center,W.height),W.width,W.depth),mat:b??m}),b&&E)for(const ne of B)ve.push({geometry:$e(this.track($,ne,1.28),this.track(ee,ne,1.28),.23,2.06),mat:b},{geometry:$e(this.track($,ne,4.55),this.track(ee,ne,4.55),.1,4.5),mat:E},{geometry:$e(this.track($,ne,7.18),this.track(ee,ne,7.18),.32,.86),mat:b});if(s){const ne=T?[R/2-2.3,R/2+2.3]:L?S:[-3.6];for(const G of ne)ve.push({geometry:$e(this.track($,G,5.6+U(G)),this.track(ee,G,5.6+U(G)),.12,.08),mat:g})}if(p)for(const ne of x){const G=Math.max($,ne.from),Y=Math.min(ee,ne.to);G<Y&&(ve.push({geometry:$e(this.track(G,ne.center,ne.height),this.track(Y,ne.center,ne.height),ne.width,ne.depth),mat:p}),ve.push({geometry:$e(this.track(G,8.1,3.22),this.track(Y,8.1,3.22),.31,7.48),mat:p}),ve.push({geometry:$e(this.track(G,2.8,7.57),this.track(Y,2.8,7.57),.28,.095),mat:g}))}for(const{geometry:ne,mat:G}of ve)ot(n,G,ne.p.x,ne.p.y,ne.p.z,ne.s.x,ne.s.y,ne.s.z).quaternion.copy(ne.q);if(Math.round((J+r/2)/5)%3===0){const ne=this.track($,-5.27,2.29);if(!s){ot(n,l,ne.x,ne.y,ne.z,.34,4.15,.37);const G=this.track($,-3.45,4.19);ot(n,g,G.x,G.y,G.z,.14,.1,2.8).rotation.y=this.signHeading($)}if(b)for(const G of B){const Y=this.track($,G,3.96);ot(n,b,Y.x,Y.y,Y.z,.4,7.55,.47)}if(p&&x.some(G=>$>=G.from&&$<G.to)){const G=this.track($,-7.45,3.96);ot(n,l,G.x,G.y,G.z,.53,7.35,.55)}}}if(u){const{carLength:J,carPitch:$}=this.playerTrain.layout,ee=-J/2-$,ge=Math.max(-r/2+8,-J/2-(this.playerTrain.cars.length-1)*$);for(const ve of[ge,ee,21])this.makeErlWayfinding(n,u,i+ve,-3.48,I,"own-track");i>0&&this.makeErlWayfinding(n,u,i-r*.43,-5.84,I,"approach")}else for(const J of[-r*.35,21])for(const $ of h?S:[-3.35]){const ee=new lt;ee.position.copy(this.track(i+J,$,h?3.8+U($):3.12)),this.sign(ee,o,0,0,0,3,.9,"#155851","#fff4ce"),T&&(this.sign(ee,o,0,0,-.045,3,.9,"#155851","#fff4ce"),ee.children.at(-1).rotation.y=Math.PI);for(const ge of[-1.12,1.12])ot(ee,l,ge,.8,-.024,.055,.72,.065);ee.rotation.y=this.signHeading(i+J)+(L&&$>R?Math.PI:0),n.add(ee)}if(h){const J=We("#405e65");for(const $ of[-25,25])for(const ee of S){const ge=new lt;ge.position.copy(this.track(i+$,ee,I+U(ee))),ge.rotation.y=this.signHeading(i+$);for(const ve of[-.38,.38])ot(ge,J,ve,.48,0,.69,.1,3.1);ot(ge,J,0,.78,0,.17,.58,3.1);for(const ve of[-1.19,1.19])ot(ge,l,0,.22,ve,.95,.44,.13);n.add(ge)}}this.makeStopSign(n,i,h?(T?1:-1)*(_n+.5):-1.62,h?I:0)}makeStopSign(n,t,i=-1.62,o=0){const r=t+this.playerFrontOffset;if(r<=0)return;const a=new lt;a.position.copy(this.track(r,i,o)),a.rotation.y=this.signHeading(r),ot(a,We("#c0c0a8"),0,.9,0,.09,1.8,.09),this.sign(a,"STOP",0,1.8,0,1.04,.5,"#8a3e2d","#fff4da"),n.add(a)}makeCab(){const n=We("#172329");ot(this.cab,n,0,-1.13,-2.04,4.6,1.36,.14),ot(this.cab,n,0,1.05,-2.05,5,.37,.26);for(const i of[-1,1]){const o=ot(this.cab,n,i*1.74,.19,-1.98,.18,1.7,.27);o.rotation.z=i*.085}const t=new mt({color:"#1c2729"});this.wiper.position.set(.31,-.52,-1.945),this.wiper.rotation.z=Ki,ot(this.wiper,t,0,.31,0,.024,.65,.027),ot(this.wiper,t,0,.7,-.013,.038,.58,.023),this.cab.add(this.desk.root,this.wiper)}setSpeedUnit(n){this.desk.setUnit(n)}get benchmarkConfiguration(){const n=this.renderer.domElement;return{quality:this.quality,camera:this.mode,...this.mode==="passenger"&&this.coach!==null?{coach:this.coach+1,seat:this.seat}:{},viewport:[this.host.clientWidth,this.host.clientHeight],buffer:[n.width,n.height]}}get benchmarkRenderer(){const n=this.renderer.getContext(),t=n.getExtension("WEBGL_debug_renderer_info");return String(n.getParameter(t?.UNMASKED_RENDERER_WEBGL??n.RENDERER))}get benchmarkResources(){const{geometries:n,textures:t}=this.renderer.info.memory;return{chunks:this.chunks.size,geometries:n,textures:t}}setQuality(n){n!==this.quality&&(this.quality=n,this.lastChunk=Number.NaN,this.applyQuality(),this.resize())}applyQuality(){const{range:n,rainDensity:t}=Zo[this.quality];this.camera.far=n,this.atmosphere.setRenderRange(n,t)}resize(){const n=this.fixedBuffer?.width??this.host.clientWidth,t=this.fixedBuffer?.height??this.host.clientHeight;if(!n||!t)return;const i=Math.min(this.fixedBuffer?1:dc(this.quality,devicePixelRatio),this.renderer.capabilities.maxTextureSize/Math.max(n,t));this.renderer.getPixelRatio()!==i&&this.renderer.setPixelRatio(i),this.camera.aspect=n/t;const o=2*Math.atan((this.mode==="overview"?1.43:this.mode==="passenger"?1.91:1.8)/2.02),r=_t.radToDeg(2*Math.atan(Math.tan(o/2)/this.camera.aspect));this.camera.fov=this.photo?.fov??Math.min(r,this.inCab?62:90),this.mode==="overview"&&!this.photo&&(this.overviewWideFov=this.camera.fov),this.camera.updateProjectionMatrix();const a=this.renderer.domElement;(!this.fixedBuffer||a.width!==Math.floor(n*i)||a.height!==Math.floor(t*i))&&this.renderer.setSize(n,t,!1)}enterPhoto(n){const t=n.position+this.playerFrontOffset,i=this.inTunnel(t),o=di(this.route).find(s=>Math.abs(n.position-s.position)<=s.platformLength/2),r=o?this.track(Math.min(t+4,o.position+o.platformLength/2-2),o.platformLayout.kind==="island"?o.platformLayout.trackSpacing*.68:-6.2,4.5):this.track(t+(i?-26:10),i?2.8:14,i?4.65:7.9),a=this.interchange&&Math.abs(n.position-this.interchange.playerStop)<=50?this.interchangeView?.photoView(this.track(this.interchange.playerStop)):void 0;this.photo=a?new Qo(a.eye,a.target):new Qo(r,this.track(t-19,0,1.85)),this.playerTrain.root.visible||(this.doorAmount=n.doors?1:0),this.cab.visible=!1,this.resize()}exitPhoto(){this.photo=null,this.setView(this.mode)}movePhoto(n,t){return this.photo?.move(n,t)??!1}rotatePhoto(n,t){this.photo?.rotate(n,t)}zoomPhoto(n){this.photo&&(this.photo.zoom(n),this.camera.fov=this.photo.fov,this.camera.updateProjectionMatrix())}capturePhoto(n,t){return this.photo?(this.resize(),this.draw(n,t),new Promise((i,o)=>this.renderer.domElement.toBlob(r=>{r?i(r):o(new Error("Could not capture the railway scene"))},"image/png"))):Promise.reject(new Error("Photo mode is inactive"))}toggleView(){const n=this.playerTrain.observation?Ur:Ur.slice(0,-1);return this.setView(n[(n.indexOf(this.mode)+1)%n.length])}setView(n){return this.mode=n==="passenger"&&!this.playerTrain.observation?"cab":n,this.cab.visible=this.mode==="cab",this.resize(),this.mode}nextSeat(){return this.seat=yi[(yi.indexOf(this.seat)+1)%yi.length],this.seat}get currentSeat(){return this.seat}get currentCoach(){return this.coach}setPassengerCoach(n){return this.passengerCoaches.includes(n)&&(this.coach=n),this.coach}get inspectionName(){return this.lastInspection}get inCab(){return this.mode==="cab"}get glassAnimationActive(){return this.inCab&&this.atmosphere.glassAnimationActive}resetWeatherEffects(){this.atmosphere.resetRainMotion()}get insideTrain(){return this.inCab||this.mode==="passenger"}get listeningPosition(){return this.inCab?"cab":this.insideTrain?"passenger":"outside"}inTunnel(n,t=0){return this.structures.some(([i,o,r])=>r==="tunnel"&&n>=i-t&&n<o+t)}cabInTunnel(n){return this.inTunnel(n+this.playerFrontOffset)}overviewEye(n,t){if(t)return[t.position+t.platformLength/2+16,2,5.1];const i=n+this.playerFrontOffset;return this.inTunnel(i)||this.inTunnel(i+23)?[i+16,3,4.6]:[i+23,7.1,8.8]}chaseEye(n){const t=n+this.playerFrontOffset,i=this.inTunnel(t,26),o=this.route.stations.some(r=>Math.abs(r.position-n)<170);return[t-26,3.3,i||o?4.9:7.5]}weatherShelter(n){const t=n+this.playerFrontOffset;if(this.photo)return this.shelter.fromWorld(this.photo.position,t,i=>this.frame(i));if(this.mode==="overview")return this.shelter.at(this.overviewEye(n,Dr(this.route.stations,n)));if(this.mode==="chase")return this.shelter.at(this.chaseEye(n));if(this.mode==="passenger"&&this.coach!==null&&this.playerTrain.observation){const{carLength:i,carPitch:o}=this.playerTrain.layout,[r,a,s]=this.playerTrain.observation.seats[this.seat].eye;return this.shelter.at([t-i/2-this.coach*o-s,r,a+.13])}return this.shelter.at([t,.09,this.mode==="cab"?3.18:2.78])}drawOverview(n){const t=Dr(this.route.stations,n);this.lastInspection=t?.name??null,this.rig.position.copy(this.track(...this.overviewEye(n,t)));const{carLength:i}=this.playerTrain.layout;this.playerTrain.cars[0].localToWorld(this.aim.set(0,1.8,-i/2));const o=t?rh(this.rig.position.distanceTo(this.aim),this.overviewWideFov):this.overviewWideFov;Math.abs(this.camera.fov-o)>.08&&(this.camera.fov=o,this.camera.updateProjectionMatrix()),this.camera.rotation.set(0,0,0),this.rig.lookAt(this.aim.multiplyScalar(-1).addScaledVector(this.rig.position,2))}placeTrain(n,t,i){const o=a=>t.direction===-1?st(this.route,a):i?xi(i,a):0,r=t.front+t.direction*Qi(this.route,n.layout);this.trainPlacement.place(n,r,t.direction,a=>this.track(a,o(a),(t.direction===-1?gt(this.route,a):0)+.13))}draw(n,t,i){const{position:o,speed:r}=n,a=i?performance.now():0,s=o+this.playerFrontOffset,u=n.traffic?.siding??null;this.siding!==u&&(this.siding=u,this.lastChunk=Number.NaN,this.clearChunks());const d=Math.round(t.wet*32)/32;if(d!==this.wetness){this.wetness=d;for(const h of this.chunks.values())for(const R of this.chunkSurfaces.get(h)??[])xr(R,d)}const _=this.updateChunks(o);if(this.interchange){const h=Math.abs(o-this.interchange.playerStop);if(!this.interchangeView&&h<420)this.interchangeView=new Wp(this.interchange,this.corridor),this.scene.add(this.interchangeView.root);else if(this.interchangeView&&h>600){const{root:R}=this.interchangeView;this.scene.remove(R),this.disposeMeshes(R),this.interchangeView=void 0}}const g=i?performance.now():0;this.interchangeView?.draw(o,t.localTime),this.switchBlades&&u&&this.switchBlades.position.copy(this.track(u.from+2.8,n.traffic?.turnout==="diverging"?-.19:-.04,.125));for(const h of this.trafficModels.values())for(const R of h)R.root.visible=!1;for(const h of n.traffic?.trains??[]){if(Math.abs(h.front-o)>1450)continue;const R=h.service??h.id,T=this.trafficModels.get(R)??[];let w=T.find(L=>!L.root.visible);!w&&h.service&&(w=this.models.createServiceTrain?.(h.service),w&&(T.push(w),this.trafficModels.set(R,T),this.scene.add(w.root))),w&&(w.root.visible=!0,this.placeTrain(w,h,h.id==="preceding"?this.siding:null))}if(this.playerTrain.root.visible=!!this.photo||this.mode==="chase"||this.mode==="overview"||this.mode==="passenger",this.playerTrain.root.visible){this.playerTrain.updatePassengerDisplay&&this.playerTrain.updatePassengerDisplay($p(this.route,n)),this.placeTrain(this.playerTrain,{front:o,direction:1},null);const h=performance.now(),R=this.photo?0:Math.min(.12,(h-(this.lastDraw||h))/850);this.doorAmount=_t.clamp(this.doorAmount+(n.doors?R:-R),0,1),n.doors&&(this.doorSide=this.route.stations[n.stationIndex].platformLayout?.kind==="island"?"right":"left"),this.playerTrain.animateDoors(this.doorAmount,this.doorSide),this.lastDraw=h}const f={danger:"#ff313a",caution:"#ffcd50",clear:"#64ff9b"};for(const[h,R]of this.signalHeads){const T=uc(this.route.signals,h,n.signals.restrictive);if(R.aspect!==T){for(const w of["danger","caution","clear"])R.lenses[w].color.set(w===T?f[w]:"#252a29");R.aspect=T}}if(this.photo){const{position:h,pitch:R,yaw:T}=this.photo;this.rig.position.set(h.x,h.y,h.z),this.rig.rotation.set(R,T,0,"YXZ"),this.camera.rotation.set(0,0,0)}else if(this.mode==="overview")this.drawOverview(o);else if(this.mode==="passenger"&&this.playerTrain.observation&&this.coach!==null){this.lastInspection=null;const h=this.playerTrain.observation,R=this.playerTrain.cars[this.coach],{eye:T,target:w}=h.seats[this.seat];this.rig.position.copy(R.localToWorld(this.rig.position.set(...T))),R.localToWorld(this.aim.set(...w)),this.camera.rotation.set(0,0,0),this.rig.lookAt(this.aim.multiplyScalar(-1).addScaledVector(this.rig.position,2))}else if(this.mode==="chase")this.lastInspection=null,this.rig.position.copy(this.track(...this.chaseEye(o))),this.aim.copy(this.track(s+5,0,2.45)),this.camera.rotation.x=0,this.rig.lookAt(this.aim.multiplyScalar(-1).addScaledVector(this.rig.position,2));else{this.lastInspection=null;const h=Math.sin(o*.67)*Math.min(r/27,1)*.014;this.rig.position.copy(this.track(s,.09,(this.mode==="cab"?3.18:2.78)+h)),this.camera.rotation.x=-.027,this.rig.rotation.set(0,this.signHeading(s),Math.sin(o*.054)*Math.min(r/30,1)*.003)}const m=this.weatherShelter(o);this.atmosphere.sky.position.copy(this.rig.position);const p=this.frame(s),l=this.photo||this.mode==="overview"&&this.lastInspection?0:r,c=t.lightning&&(n.phase==="complete"||n.phase==="overrun")?{...t,lightning:0}:t;this.wiper.rotation.z=this.atmosphere.update(c,l,m==="tunnel",!this.photo&&this.mode==="cab",{x:p.nz,z:-p.nx},m!=="open",Op(this.route,o)),this.cab.visible&&this.desk.update(n);const b=this.atmosphere.headlight;b.position.copy(this.track(s+.68,0,1.17)),b.target.position.set(b.position.x+p.nz*55,b.position.y-.8,b.position.z-p.nx*55);const E=i?performance.now():0;this.renderer.render(this.scene,this.camera),i&&(i.submitMs=performance.now()-E,i.sceneMs=E-g,i.streamingMs=g-a,i.chunksBuilt=_,i.drawCalls=this.renderer.info.render.calls,i.triangles=this.renderer.info.render.triangles)}clearChunks(){for(const n of this.chunks.values())this.scene.remove(n),this.disposeMeshes(n);this.chunks.clear(),this.signalHeads.clear(),this.switchBlades=null}dispose(){this.observer.disconnect(),this.disposeMeshes(this.scene),this.signalHeads.clear(),this.renderer.dispose(),this.renderer.domElement.remove()}disposeMeshes(n){const t=new Set,i=new Set;n.traverse(o=>{if(!(!(o instanceof Ke)&&!(o instanceof to))){t.add(o.geometry);for(const r of Array.isArray(o.material)?o.material:[o.material])i.add(r);o instanceof no&&o.dispose()}});for(const o of t)o!==ht&&o!==Ir&&o!==Oi&&o!==Nn&&o.dispose();for(const o of i)o instanceof mt&&o.map?.dispose(),o.dispose()}}export{uh as RailwayView};
