import Pose2 from '../assets/Pose2.png'
import FoldText from '../components/effects/FoldText'
import { FOLD_TEXT_PROPS } from '../config/effects'

// Tela 3 — "No Rules / Justy, style"
// Regra: do "lg" (1024px) para cima vale exatamente o layout original.
// Abaixo disso as duas frases ficam acima da cabeça, na mesma diagonal
// ("Justy, style" mais alto à direita, "No Rules" mais baixo à esquerda).
export default function Tela3() {
  return (
    <section className='relative h-svh min-h-[32rem] overflow-hidden bg-brava-dark lg:h-screen lg:min-h-0'>
      <div className='z-10 flex h-full w-full flex-col-reverse items-start justify-end gap-2 px-6 pt-[14svh] font-anton md:px-12 md:text-7xl lg:flex-row lg:items-center lg:justify-center lg:gap-85 lg:px-0 lg:pt-0'>
        {/* Fica atrás da imagem no desktop (sem z-index), como no original */}
        <h1 className='self-start text-brava-cream lg:self-auto lg:translate-x-[35%] lg:translate-y-[90%]'>
          <FoldText text='No Rules' {...FOLD_TEXT_PROPS} />
        </h1>

        {/* Fica na frente da imagem (z-10) */}
        <h1 className='z-10 self-end text-brava-cream lg:self-auto lg:translate-x-[-15%] lg:translate-y-[-50%]'>
          <FoldText text='Justy, style' {...FOLD_TEXT_PROPS} />
        </h1>
      </div>

      <img
        src={Pose2}
        alt='Pose2'
        className='absolute bottom-0 left-1/2 h-[62svh] w-auto max-w-none -translate-x-1/2 translate-y-[8%] object-contain object-bottom md:h-[70svh] lg:h-[85vh]'
      />
    </section>
  )
}
