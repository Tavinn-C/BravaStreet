import Blusa from '../assets/Blusa.png'
import Grafite from '../assets/Grafite.png'
import ShinyText from '../components/effects/ShinyText'

// Tela 4 — "Chame nossa Equipe" + botão do WhatsApp
// Tudo ancorado no centro da tela (horizontal e vertical) em qualquer tamanho:
// grafite atrás, blusa no meio, texto inclinado por cima e o botão embaixo.
// As imagens crescem com a tela, mas nunca passam da altura dela (min(vw, vh)).
export default function Tela4() {
  return (
    <section className='relative h-svh min-h-[40rem] overflow-hidden bg-brava-dark'>
      {/* ---------- IMAGENS ---------- */}
      {/* Grafite decorativo atrás da blusa */}
      <img
        src={Grafite}
        alt=''
        aria-hidden='true'
        className='absolute left-1/2 top-1/2 w-[min(170vw,95svh)] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[min(110vw,100svh)] lg:w-[min(75vw,125svh)]'
      />

      <img
        src={Blusa}
        alt='Blusa'
        className='absolute left-1/2 top-1/2 z-10 w-[min(115vw,75svh)] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[min(65vw,90svh)] lg:w-[min(62vw,105svh)]'
      />

      {/* ---------- TEXTO ---------- */}
      <h1 className='absolute left-1/2 top-1/2 z-20 w-max -translate-x-1/2 -translate-y-1/2 -rotate-25 text-center font-anton text-5xl sm:text-6xl md:text-7xl'>
        <ShinyText text='Chame nossa' />
        <br />
        <ShinyText text='Equipe' />
        <ShinyText
          color='#f3e9df'
          shineColor='#ffffff'
          speed={2}
          shineWidth={40}
          softness={0.8}
          trigger='loop'
          delay={0}
          angle={120}
          bands={1}
          glow={0}
          direction='left'
          easing='smooth'
          yoyo={false}
          followPointer={false}
          pauseOnHover={false}
          disabled={false}
        />
      </h1>

      {/* ---------- BOTÃO ---------- */}
      <button className='absolute bottom-[10svh] left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-brava-green px-5 py-2 text-brava-cream transition-colors duration-300 hover:bg-brava-green hover:text-black'>
        WhatsApp
      </button>
    </section>
  )
}
