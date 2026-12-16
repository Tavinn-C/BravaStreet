import Vista from '../assets/Vista.png'
import Sua from '../assets/Sua.png'
import Brava from '../assets/Brava.png'
import DepthText from '../components/effects/DepthText'
import { DEPTH_TEXT_PROPS } from '../config/effects'

// Tela 1 — "VISTA / SUA / ATITUDE"
// Celular: empilha (VISTA, imagem, ATITUDE). Desktop (md+): 3 colunas lado a lado.
export default function Tela1() {
  return (
    <section className='relative min-h-screen overflow-hidden bg-brava-red font-anton uppercase text-white'>
      <div className='mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 items-center gap-4 px-[5vw] py-16 md:grid-cols-3'>
        <h1 className='text-center text-[clamp(3rem,9vw,8rem)] leading-none text-brava-cream md:text-left'>
          <DepthText text='Vista' {...DEPTH_TEXT_PROPS} />
        </h1>

        {/* Imagem + "SUA" juntos: o SUA acompanha a imagem em qualquer tela */}
        <div className='relative flex justify-center'>
          <img
            src={Vista}
            alt='Vista'
            className='relative z-10 h-auto max-h-[65vh] w-auto max-w-full object-contain md:max-h-[85vh]'
          />
          <img
            src={Sua}
            alt='Sua'
            className='absolute bottom-[0%] right-[15%] z-0 w-[55%] max-w-[320px] -rotate-[15deg]'
          />
        </div>

        <h1 className='text-center text-[clamp(3rem,9vw,8rem)] leading-none text-brava-cream md:text-right'>
          <DepthText text='Atitude' {...DEPTH_TEXT_PROPS} />
        </h1>
      </div>

      {/* Logo fixo no canto superior direito */}
      <img
        src={Brava}
        alt='Brava'
        className='absolute right-4 top-4 h-12 w-12 md:right-8 md:top-8 md:h-20 md:w-20'
      />
    </section>
  )
}
