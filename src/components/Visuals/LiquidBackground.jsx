import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const LiquidShader = {
  uniforms: {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    uColorA: { value: new THREE.Color('#0a0a0c') },
    uColorB: { value: new THREE.Color('#1a1a2e') },
    uAccent: { value: new THREE.Color('#00E5FF') }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform vec2 uResolution;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform vec3 uAccent;
    varying vec2 vUv;

    // Simplex 2D noise
    vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
    float snoise(vec2 v){
      const vec4 C = vec4(0.211324865405187, 0.366025403784439,
               -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v -   i + dot(i, C.xx);
      vec2 i1;
      i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod(i, 289.0);
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
      + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
        dot(x12.zw,x12.zw)), 0.0);
      m = m*m ;
      m = m*m ;
      vec3 x = 2.0 * fract(p * C.wwww) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 a0 = x - floor(x + 0.5);
      vec3 g = a0 * vec3(x0.x,x12.xz) + h * vec3(x0.y,x12.yw);
      return 130.0 * dot(m, g);
    }

    void main() {
      vec2 st = gl_FragCoord.xy / uResolution.xy;
      float noise = snoise(st * 3.0 + uTime * 0.2);
      float d = distance(st, uMouse);
      
      float ripple = sin(d * 8.0 - uTime * 1.5 + noise * 2.0) * 0.5 + 0.5;
      
      vec3 color = mix(uColorA, uColorB, st.y + noise * 0.1);
      color = mix(color, uAccent, ripple * 0.15 * (1.1 - d));
      
      gl_FragColor = vec4(color, 1.0);
    }
  `
}

const BackgroundMesh = () => {
  const meshRef = useRef()
  const { size } = useThree()
  
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uResolution: { value: new THREE.Vector2(size.width, size.height) },
    uColorA: { value: new THREE.Color('#0a0a0c') },
    uColorB: { value: new THREE.Color('#0f172a') },
    uAccent: { value: new THREE.Color('#D400FF') }
  }), [size])

  useFrame((state) => {
    const { clock, mouse } = state
    meshRef.current.material.uniforms.uTime.value = clock.getElapsedTime()
    meshRef.current.material.uniforms.uMouse.value.lerp(new THREE.Vector2((mouse.x + 1) / 2, (mouse.y + 1) / 2), 0.1)
  })

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial 
        vertexShader={LiquidShader.vertexShader}
        fragmentShader={LiquidShader.fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  )
}

const LiquidBackground = () => {
  return (
    <div className="liquid-container">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <BackgroundMesh />
      </Canvas>
    </div>
  )
}

export default LiquidBackground
