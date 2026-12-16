import gorro from '../assets/gorro.png'
import pichacao from '../assets/pichacao.png'
import BravaComp from '../assets/BravaComp.png'
import CircularText from '../components/effects/CircularText'
import HoloCard from '../components/effects/HoloCard'
import { HOLO_CARD_PROPS } from '../config/effects'

// Tela 6 — cards holográficos (gorro + pichação) e rodapé com contatos
// Os cards ficam sempre centralizados na área de cima, em qualquer tela;
// só o tamanho muda (celular / tablet / desktop xl). O rodapé se reorganiza
// abaixo do xl: empilhado no celular e em linha no tablet.
export default function Tela6() {
  return (
    <section className='relative flex min-h-svh flex-col overflow-hidden bg-brava-dark xl:block xl:min-h-screen'>
      {/* ---------- CARDS ---------- */}
      <div className='relative min-h-80 flex-1 sm:min-h-[26rem] xl:h-[549px] xl:flex-none'>
        {/* Pichação (atrás, maior) */}
        <div className='absolute left-1/2 top-1/2 flex w-max -translate-x-1/2 -translate-y-1/2 scale-[1.05] sm:scale-150 xl:scale-200'>
          <HoloCard image={pichacao} card='pichacao' {...HOLO_CARD_PROPS} />
        </div>

        {/* Gorro (na frente) */}
        <div className='absolute left-[calc(50%+56px)] top-[calc(50%-6px)] z-10 flex w-max -translate-x-1/2 -translate-y-1/2 scale-[0.63] sm:left-[calc(50%+80px)] sm:top-[calc(50%-9px)] sm:scale-90 xl:left-[calc(50%+106px)] xl:top-[calc(50%-12px)] xl:scale-120'>
          <HoloCard image={gorro} card='gorro' {...HOLO_CARD_PROPS} />
        </div>
      </div>

      {/* ---------- RODAPÉ ---------- */}
      <footer className='relative flex flex-col items-center gap-2 bg-brava-green px-6 py-6 font-anton text-brava-peach md:flex-row md:justify-between md:gap-6 md:px-10 xl:block xl:h-40 xl:p-0'>
        <img
          src={BravaComp}
          alt='Brava Street Society'
          className='w-60 md:w-56 lg:w-72 xl:absolute xl:w-120 xl:scale-75'
        />

        <ul className='relative list-none whitespace-nowrap text-center text-lg md:text-left md:text-xl lg:text-2xl xl:top-2 xl:left-110 xl:p-5'>
          <li>Contato: [(31)97340-3968]</li>
          <li>Instagram: iaee_tavinn</li>
          <li>GitHub: Tavinn-C</li>
        </ul>

        {/* Caixa de 140px = tamanho visual do texto circular (200px * 0.7) */}
        <div className='relative size-[140px] shrink-0 xl:absolute xl:left-[81.25%] xl:top-[76px] xl:-translate-x-1/2 xl:-translate-y-1/2'>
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
