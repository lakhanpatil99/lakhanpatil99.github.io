// Particle vertex shader — handles size attenuation and wave animation
uniform float uTime;
uniform float uPixelRatio;
uniform float uSize;

attribute float aScale;
attribute float aRandomness;

varying vec3 vColor;

void main() {
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);

  // Gentle floating animation
  float wave = sin(uTime * 0.5 + modelPosition.x * 0.5 + aRandomness * 6.28) * 0.3;
  modelPosition.y += wave;
  modelPosition.x += cos(uTime * 0.3 + aRandomness * 3.14) * 0.15;

  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;

  gl_Position = projectedPosition;

  // Size attenuation — particles shrink with distance
  gl_PointSize = uSize * aScale * uPixelRatio;
  gl_PointSize *= (1.0 / -viewPosition.z);

  vColor = color;
}
