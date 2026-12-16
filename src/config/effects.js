// Configurações compartilhadas dos efeitos de texto/imagem.
// Os valores são exatamente os que já eram usados nas telas — só foram
// centralizados aqui para não repetir o mesmo bloco de props várias vezes.

// Títulos 3D (Tela1 e Tela5)
export const DEPTH_TEXT_PROPS = {
  layers: 34,
  depth: 2.4,
  depthColor: '#7c3aed',
  gradientDepth: false,
  hoverPush: 0.5,
  float: false,
  tilt: 7.5,
  pointerTracking: true,
  smoothing: 0.14,
  perspective: 900,
  autoOrbit: true,
  orbitSpeed: 0.35,
  fontSize: 'clamp(3rem, 12cqi, 7rem)',
  fontWeight: 900,
  shadow: true,
  outline: false,
  intro: true,
};

// Letras subindo (Tela2)
export const SPLIT_TEXT_PROPS = {
  tag: 'span',
  className: '!whitespace-nowrap',
  effect: 'rise',
  splitType: 'chars',
  delay: 50,
  duration: 1.25,
  staggerFrom: 'start',
  hoverEffect: 'lift',
  loop: false,
  mask: false,
  textAlign: 'left',
};

// Texto dobrando como papel (Tela3)
// fontSize: 80px a partir de 800px de largura (igual ao original no desktop),
// diminuindo proporcionalmente em telas menores.
export const FOLD_TEXT_PROPS = {
  foldStyle: 'paper',
  splitBy: 'char',
  hinge: 'top',
  trigger: 'mount',
  foldAngle: 92,
  duration: 0.65,
  stagger: 0.045,
  staggerFrom: 'start',
  ease: 'power3.out',
  loopDelay: 1.4,
  hoverRefold: true,
  refoldRadius: 140,
  refoldAngle: 45,
  perspective: 700,
  creaseShading: 0.55,
  fontSize: 'clamp(2.75rem, 10vw, 5rem)',
  fontWeight: 800,
};

// Cards holográficos (Tela6)
export const HOLO_CARD_PROPS = {
  preset: 'bursts',
  foilColor: '#e2e6ec',
  intensity: 0.85,
  scale: 1,
  edgeSparkle: 0.8,
  frame: 4,
  glare: 0.5,
  tiltMax: 14,
  hoverScale: 1.04,
  radius: 14,
  width: 320,
  idle: true,
  shadow: true,
};
