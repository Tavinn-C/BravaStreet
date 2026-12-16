import Pose3 from '../assets/Pose3.png'
import Circulo from '../assets/Circulo.png'
import RippleDistortion from '../components/effects/RippleDistortion'
import DepthText from '../components/effects/DepthText'
import { DEPTH_TEXT_PROPS } from '../config/effects'

// Tela 5 — "O COMUM NUNCA UMA OPÇÃO" + modelo com círculo de efeito
// Regra: do "lg" (1024px) para cima vale exatamente o layout original.
// Abaixo disso as palavras viram uma grade 2x2 no topo (mesma disposição do desktop)
// e a modelo + círculo ficam ancorados na parte de baixo da tela.
export default function Tela5() {
  return (
    <section className='relative min-h-svh overflow-hidden bg-brava-red lg:min-h-screen'>
      <div className='mx-auto grid min-h-svh w-full max-w-[1600px] grid-rows-[auto_1fr] px-4 sm:px-6 md:px-10 lg:min-h-screen lg:grid-rows-none lg:px-16 xl:px-24'>
        {/* ---------- TEXTOS ---------- */}
        <div className='pt-[8svh] text-center text-brava-cream lg:px-20 lg:pt-0'>
          {/* Linha de cima (verde) — fica atrás da modelo */}
          <div className='relative z-10 grid grid-cols-2 gap-x-4 text-brava-green lg:top-10 lg:block'>
            <h1 className='relative justify-self-start lg:justify-self-auto font-anton md:text-7xl lg:-left-80 lg:top-45 lg:p-20'>
              <DepthText text='O COMUM' {...DEPTH_TEXT_PROPS} />
            </h1>
            <h1 className='relative justify-self-end lg:justify-self-auto font-anton md:text-7xl lg:-top-18 lg:left-80 lg:p-20'>
              <DepthText text='OPÇÃO' {...DEPTH_TEXT_PROPS} />
            </h1>
          </div>

          {/* Linha de baixo (creme) — fica na frente da modelo */}
          <div className='relative z-20 mt-4 grid grid-cols-2 gap-x-4 font-anton md:mt-6 md:text-7xl lg:left-25 lg:mt-0 lg:block'>
            <h1 className='flex justify-self-start lg:justify-self-auto font-anton md:text-7xl'>
              <DepthText text='NUNCA' {...DEPTH_TEXT_PROPS} />
            </h1>
            <h1 className='relative justify-self-end lg:justify-self-auto lg:-top-25 lg:left-40'>
              <DepthText text='UMA' {...DEPTH_TEXT_PROPS} />
            </h1>
          </div>
        </div>

        {/* ---------- MODELO + CÍRCULO ---------- */}
        <div className='relative'>
          {/* Modelo: fica colada no fundo da tela e serve de referência para o círculo */}
          <div className='absolute bottom-0 left-1/2 z-10 -translate-x-1/2 translate-y-[20%]'>
            <img
              src={Pose3}
              alt='Modelo vestindo a coleção'
              className='block h-[58svh] w-auto max-w-none object-contain object-bottom md:h-[65svh] lg:h-[85vh]'
            />
          </div>

          {/* Círculo com o efeito de ondulação atrás da modelo */}
          <div className='absolute bottom-[20svh] left-1/2 aspect-square w-[88vw] max-w-[30rem] -translate-x-[55%] overflow-hidden rounded-full md:bottom-[24svh] lg:-top-110 lg:bottom-auto lg:left-50 lg:w-180 lg:max-w-none lg:translate-x-0'>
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
        </div>
      </div>
    </section>
  )
}
