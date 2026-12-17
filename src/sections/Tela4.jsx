import Blusa from '../assets/Blusa.png'
import Grafite from '../assets/Grafite.png'
import ShinyText from '../components/effects/ShinyText'

// Tela 4 — "Chame nossa Equipe" + botão do WhatsApp
// Tudo ancorado no centro da tela em qualquer tamanho.
// Duas variáveis CSS controlam a escala de tudo:
//   --w = largura da blusa     --g = largura do grafite
// O texto usa --w como base (11% da largura da blusa), então ele sempre
// acompanha o tamanho da peça, em celular, tablet, desktop ou ultrawide.
// Cada valor é limitado por min(vw, svh) para nunca passar da altura da tela.
export default function Tela4() {
  return (
    <section
      className={
        'relative h-svh min-h-[34rem] overflow-hidden bg-brava-dark ' +
        '[--w:min(115vw,75svh)] [--g:min(170vw,95svh)] ' +
        'sm:[--w:min(80vw,80svh)] sm:[--g:min(120vw,100svh)] ' +
        'md:[--w:min(65vw,85svh)] md:[--g:min(100vw,105svh)] ' +
        'lg:[--w:min(62vw,100svh)] lg:[--g:min(75vw,125svh)] ' +
        '2xl:[--w:min(55vw,105svh)] 2xl:[--g:min(68vw,130svh)]'
      }
    >
      {/* ---------- IMAGENS ---------- */}
      {/* Grafite decorativo atrás da blusa */}
      <img
        src={Grafite}
        alt=''
        aria-hidden='true'
        className='absolute left-1/2 top-1/2 w-[var(--g)] max-w-none -translate-x-1/2 -translate-y-1/2'
      />

      <img
        src={Blusa}
        alt='Blusa'
        className='absolute left-1/2 top-1/2 z-10 w-[var(--w)] max-w-none -translate-x-1/2 -translate-y-1/2'
      />

      {/* ---------- TEXTO ---------- */}
      <h1 className='absolute left-1/2 top-1/2 z-20 w-max -translate-x-1/2 -translate-y-1/2 -rotate-25 text-center font-anton text-[length:calc(var(--w)*0.11)] leading-[1.05]'>
        <ShinyText text='Chame nossa' />
        <br />
        <ShinyText text='Equipe' />
      </h1>

      {/* ---------- BOTÃO ---------- */}
      <a
        href='https://wa.me/5531973403968'
        target='_blank'
        rel='noopener noreferrer'
        className='absolute bottom-[max(6svh,1.5rem)] left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-brava-green px-8 py-3 text-base text-brava-cream transition-colors duration-300 hover:bg-brava-green hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brava-cream sm:px-10 sm:text-lg'
      >
        WhatsApp
      </a>
    </section>
  )
}