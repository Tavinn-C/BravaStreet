import Pose2 from '../assets/Pose2.png'
import FoldText from '../components/effects/FoldText'
import { FOLD_TEXT_PROPS } from '../config/effects'

// Tela 3 — "No Rules / Justy, style"
// Mesma estrutura de antes, mas agora tudo é fluido:
//   - O tamanho da fonte é definido em um lugar só (no container) e as frases
//     herdam. Ele cresce com a largura (vw) e é limitado pela altura (svh),
//     então não fica minúsculo no celular nem pequeno em telas grandes.
//   - O espaço entre as frases no desktop é em vw (antes era fixo em 340px).
//   - A modelo usa svh em todos os tamanhos (vh quebra com a barra do navegador
//     no celular).
// Abaixo de lg: as frases ficam acima da cabeça, na mesma diagonal
// ("Justy, style" mais alto à direita, "No Rules" mais baixo à esquerda).
export default function Tela3() {
  return (
    <section className='relative h-svh min-h-[32rem] overflow-hidden bg-brava-dark'>
      <div className='z-10 flex h-full w-full flex-col-reverse items-start justify-end gap-2 px-6 pt-[14svh] font-anton leading-none text-[length:min(16vw,9svh)] md:px-12 md:text-[length:min(11vw,9svh)] lg:flex-row lg:items-center lg:justify-center lg:gap-[18vw] lg:px-0 lg:pt-0 lg:text-[length:clamp(3.5rem,3.8vw,9rem)]'>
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
        className='absolute bottom-0 left-1/2 h-[62svh] w-auto max-w-none -translate-x-1/2 translate-y-[8%] object-contain object-bottom md:h-[70svh] lg:h-[85svh]'
      />
    </section>
  )
}