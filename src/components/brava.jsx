import Vista from '../assets/vista.png'
import Sua from '../assets/Sua.png'
import Brava from '../assets/Brava.png'
import DepthText from './DepthText';

// Componente precisa começar com letra MAIÚSCULA (antes era "street")
export default function Tela1() {
  return (
    <section className='relative min-h-screen overflow-hidden bg-[#bd1320] text-white font-anton uppercase'>
      {/* Mobile: empilha (VISTA, imagem, ATITUDE). Desktop: 3 colunas lado a lado */}
      <div className='mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 items-center gap-4 px-[5vw] py-16 md:grid-cols-3'>
        <h1 className='text-center leading-none text-[clamp(3rem,9vw,8rem)] md:text-left text-[#f3e9df]'>
          <DepthText
          text="Vista"
          layers={34}
          depth={2.4}
          depthColor="#7c3aed"
          gradientDepth={false}
          hoverPush={0.5}
          float={false}
          tilt={7.5}
          pointerTracking
          smoothing={0.14}
          perspective={900}
          autoOrbit
          orbitSpeed={0.35}
          fontSize="clamp(3rem, 12cqi, 7rem)"
          fontWeight={900}
          shadow
          outline={false}
          intro
          />
        </h1>

        {/* A imagem e o "SUA" ficam juntos, então o SUA acompanha a imagem em qualquer tela */}
        <div className='relative flex justify-center'>
          <img
            src={Vista}
            alt='Vista'
            className='relative z-10 h-auto max-h-[65vh] w-auto max-w-full object-contain md:max-h-[85vh]'
          />
          <img
            src={Sua}
            alt='Sua'
            className='absolute bottom-[0%] right-[15%] z-0 w-[55%] max-w-[320px] -rotate-[15deg] text-[#f3e9df]'
          />
        </div>

        <h1 className='text-center leading-none text-[clamp(3rem,9vw,8rem)] md:text-right text-[#f3e9df]'>
          <DepthText
          text="Atitude"
          layers={34}
          depth={2.4}
          depthColor="#7c3aed"
          gradientDepth={false}
          hoverPush={0.5}
          float={false}
          tilt={7.5}
          pointerTracking
          smoothing={0.14}
          perspective={900}
          autoOrbit
          orbitSpeed={0.35}
          fontSize="clamp(3rem, 12cqi, 7rem)"
          fontWeight={900}
          shadow
          outline={false}
          intro
          />
        </h1>
      </div>

      {/* Logo preso no canto, não depende de translate */}
      <img
        src={Brava}
        alt='Brava'
        className='absolute right-4 top-4 h-12 w-12 md:right-8 md:top-8 md:h-20 md:w-20'
      />
    </section>
  )
}