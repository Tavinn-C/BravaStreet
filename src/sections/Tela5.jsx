import Pose3 from '../assets/Pose3.png'
import Circulo from '../assets/Circulo.png'
import RippleDistortion from '../components/effects/RippleDistortion'
import DepthText from '../components/effects/DepthText'
import { DEPTH_TEXT_PROPS } from '../config/effects'

// Tela 5 — "O COMUM NUNCA UMA OPÇÃO" + modelo com círculo de efeito
// Layout fluido: nada de offsets fixos em rem/px. Tudo é calculado com vw/svh,
// então a composição mantém a mesma proporção em qualquer tela.
//   - Abaixo de lg: as palavras formam uma grade 2x2 colada no topo.
//   - Do lg para cima: a 2ª linha desce até a altura do rosto da modelo e
//     as palavras ficam nas laterais (mesma disposição do desktop original).
// A camada do texto fica em duas linhas com z-index diferentes para a modelo
// passar entre elas: linha verde (z-10) < modelo (z-15) < linha creme (z-20).
export default function Tela5() {
  return (
    <section className='relative h-svh min-h-[36rem] overflow-hidden bg-brava-red'>
      {/* ---------- CÍRCULO COM EFEITO (atrás da modelo) ---------- */}
      <div className='absolute left-1/2 top-[30svh] z-[5] aspect-square w-[min(90vw,72svh)] -translate-x-1/2 overflow-hidden rounded-full lg:top-[26svh] lg:w-[min(46vw,88svh)]'>
        <RippleDistortion
          src={Circulo}
          brushSize={150}
          strength={0.2}
          swirl={1}
          rings={4}
          grayscale
          spread={5}
          fade={3}
          spacing={15}
          dispersion={0}
          glint={0.6}
          tintAmount={0.1}
          highlightColor='#ffffff'
          trigger='hover'
          clickStrength={2}
          quality='low'
          enabled
        />
      </div>

      {/* ---------- MODELO (colada no fundo da tela) ---------- */}
      <img
        src={Pose3}
        alt='Modelo vestindo a coleção'
        className='absolute bottom-0 left-1/2 z-[15] block h-[min(92svh,150vw)] w-auto max-w-none -translate-x-1/2 translate-y-[14%] object-contain object-bottom lg:translate-y-[20%]'
      />

      {/* ---------- TEXTOS ---------- */}
      {/* O tamanho da fonte é definido aqui e herdado pelas palavras.
          Limitado por vw (largura) e svh (altura) para nunca estourar. */}
      <div className='absolute inset-x-0 top-0 mx-auto w-full max-w-[1600px] px-4 pt-[8svh] text-center font-anton leading-none text-[length:min(13vw,11svh)] sm:px-8 md:text-[length:min(11vw,13svh)] lg:px-[18%] lg:pt-[16svh] lg:text-[length:min(9vw,14svh,9rem)]'>
        <h1 className='sr-only'>O comum nunca uma opção</h1>

        {/* Linha de cima (verde): atrás da modelo */}
        <div
          aria-hidden='true'
          className='relative z-10 grid grid-cols-2 gap-x-4 text-brava-green'
        >
          <div className='justify-self-start'>
            <DepthText text='O COMUM' {...DEPTH_TEXT_PROPS} />
          </div>
          <div className='justify-self-end'>
            <DepthText text='OPÇÃO' {...DEPTH_TEXT_PROPS} />
          </div>
        </div>

        {/* Linha de baixo (creme): na frente da modelo */}
        <div
          aria-hidden='true'
          className='relative z-20 mt-2 grid grid-cols-2 gap-x-4 text-brava-cream md:mt-4 lg:mt-[12svh]'
        >
          <div className='justify-self-start'>
            <DepthText text='NUNCA' {...DEPTH_TEXT_PROPS} />
          </div>
          <div className='justify-self-end'>
            <DepthText text='UMA' {...DEPTH_TEXT_PROPS} />
          </div>
        </div>
      </div>
    </section>
  )
}