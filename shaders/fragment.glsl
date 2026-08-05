// Particle fragment shader — circular glow with radial falloff
varying vec3 vColor;

void main() {
  // Create circular particle with soft edges
  vec2 center = gl_PointCoord - vec2(0.5);
  float dist = length(center);

  // Discard pixels outside circle
  if (dist > 0.5) discard;

  // Radial gradient falloff for glow effect
  float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
  alpha = pow(alpha, 1.5);

  // Core brightness boost
  float core = 1.0 - smoothstep(0.0, 0.15, dist);

  vec3 finalColor = vColor + core * 0.5;

  gl_FragColor = vec4(finalColor, alpha * 0.8);
}
