import Blusa from '../assets/Blusa.png'
import Grafite from '../assets/Grafite.png'
import ShinyText from './ShinyText';

// Regra usada: do "lg" (1024px) para cima, vale exatamente o layout que você já tinha.
// Abaixo disso (celular e tablet), entram valores próprios, centralizados e proporcionais à tela.

export default function Tela4(){
    return(
        <section className='bg-[#140406] relative h-svh min-h-[40rem] overflow-hidden'>
            <div className='relative z-20'>
                <h1 className='relative font-anton text-center top-[30svh] -rotate-25 text-5xl sm:text-6xl md:text-7xl lg:top-90'>
                    <ShinyText text="Chame nossa" />
                    <br/>
                    <ShinyText text="Equipe" />
                    <ShinyText
                    color="#f3e9df"
                    shineColor="#ffffff"
                    speed={2}
                    shineWidth={40}
                    softness={0.8}
                    trigger="loop"
                    delay={0}
                    angle={120}
                    bands={1}
                    glow={0}
                    direction="left"
                    easing="smooth"
                    yoyo={false}
                    followPointer={false}
                    pauseOnHover={false}
                    disabled={false}
                    />
                </h1>
          <button className='absolute top-[72svh] left-1/2 -translate-x-1/2 mt-8 whitespace-nowrap rounded-full border-2 border-[#8faa62] px-5 py-2 text-[#f3e9df] transition-colors duration-300 hover:bg-[#8faa62] hover:text-black lg:top-130 lg:left-auto lg:translate-x-0 lg:ml-[7vw]'>
            WhatsApp
          </button>
            </div>

        <div className='items-center'>
            <img className='absolute z-10 top-[12svh] left-1/2 w-[85%] -translate-x-1/2 sm:w-[65%] md:w-[50%] lg:-top-30 lg:left-auto lg:w-auto lg:translate-x-0 lg:scale-67'
            src={Blusa}
            alt="Blusa"
            />

            <img className='absolute top-[8svh] left-1/2 w-[140%] max-w-none -translate-x-1/2 sm:w-[110%] md:w-[90%] lg:-top-40 lg:left-5 lg:w-auto lg:max-w-full lg:translate-x-0 lg:scale-75'
            src={Grafite}
            alt=""
            aria-hidden="true"
            />
        </div>
        </section>
    )
}
