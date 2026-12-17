import gorro from '../assets/gorro.png'
import pichacao from '../assets/pichacao.png'
import BravaComp from '../assets/BravaComp.png'
import CircularText from '../components/effects/CircularText'
import HoloCard from '../components/effects/HoloCard'
import { HOLO_CARD_PROPS } from '../config/effects'

// Ajuste fino do gorro em relação ao centro da pichação (em px, multiplicado
// por --k, então vale para todas as telas). 0 = exatamente no centro.
// Positivo em X = direita, positivo em Y = para baixo.
const GORRO_X = 0
const GORRO_Y = 0

// Tela 6 — cards holográficos (gorro + pichação) e rodapé com contatos
// A escala dos cards vem de uma única variável (--k) que cresce por breakpoint.
// A pichação usa --k; o gorro usa 0.6 * --k e o deslocamento dele também é
// proporcional a --k, então os dois mantêm sempre a mesma posição relativa.
// O rodapé é flex em todos os tamanhos (coluna no celular, linha de md em
// diante) e fica sempre colado no fim da tela, sem sobrar faixa preta.
export default function Tela6() {
  return (
    <section className='relative flex min-h-svh flex-col overflow-hidden bg-brava-dark'>
      {/* ---------- CARDS ---------- */}
      <div
        className={
          'relative flex-1 min-h-[calc(var(--k)*14rem)] ' +
          '[--k:1.05] sm:[--k:1.5] md:[--k:1.6] lg:[--k:1.8] xl:[--k:2] 2xl:[--k:2.3]'
        }
      >
        {/* Pichação (atrás, maior) */}
        <div
          className='absolute left-1/2 top-1/2 flex w-max'
          style={{ transform: 'translate(-50%, -50%) scale(var(--k))' }}
        >
          <HoloCard image={pichacao} card='pichacao' {...HOLO_CARD_PROPS} />
        </div>

        {/* Gorro (na frente) */}
        <div
          className='absolute z-10 flex w-max'
          style={{
            left: `calc(50% + var(--k) * ${GORRO_X}px)`,
            top: `calc(50% + var(--k) * ${GORRO_Y}px)`,
            transform: 'translate(-50%, -50%) scale(calc(var(--k) * 0.6))',
          }}
        >
          <HoloCard image={gorro} card='gorro' {...HOLO_CARD_PROPS} />
        </div>
      </div>

      {/* ---------- RODAPÉ ---------- */}
      <footer className='flex flex-col items-center gap-4 bg-brava-green px-6 py-6 font-anton text-brava-peach md:flex-row md:gap-6 md:px-10 lg:gap-10 xl:min-h-40 xl:px-16'>
        <img
          src={BravaComp}
          alt='Brava Street Society'
          className='w-60 shrink-0 md:w-48 lg:w-64 xl:w-80 2xl:w-96'
        />

        <ul className='list-none text-center text-lg md:text-left md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl'>
          <li>
            Contato:{' '}
            <a href='tel:+5531973403968' className='hover:underline'>
              (31) 97340-3968
            </a>
          </li>
          <li>
            Instagram:{' '}
            <a
              href='https://instagram.com/iaee_tavinn'
              target='_blank'
              rel='noopener noreferrer'
              className='hover:underline'
            >
              iaee_tavinn
            </a>
          </li>
          <li>
            GitHub:{' '}
            <a
              href='https://github.com/Tavinn-C'
              target='_blank'
              rel='noopener noreferrer'
              className='hover:underline'
            >
              Tavinn-C
            </a>
          </li>
        </ul>

        {/* Caixa de 140px = tamanho visual do texto circular (200px * 0.7) */}
        <div className='relative size-[140px] shrink-0 md:ml-auto'>
          <div className='absolute left-1/2 top-1/2 w-max -translate-x-1/2 -translate-y-1/2 scale-70'>
            <CircularText
              text='Feito por Tavinn-C'
              onHover='speedUp'
              direction='clockwise'
              spinDuration={20}
              size={200}
              fontSize={24}
              draggable
              hoverTilt={20}
              tilt={0}
              fontWeight={900}
              letterSpacing={0}
              startAngle={0}
              repeat={1}
              fill
              ring={false}
            />
          </div>
        </div>
      </footer>
    </section>
  )
}