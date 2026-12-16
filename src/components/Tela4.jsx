import Blusa from '../assets/Blusa.png'
import Grafite from '../assets/Grafite.png'
import ShinyText from './ShinyText';

export default function Tela4(){
    return(
        <section className='bg-[#140406] relative h-screen overflow-hidden'>
            <div className='relative z-20'>
                <h1 className='relative font-anton text-center top-90 -rotate-25 md:text-7xl'>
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
          <button className='relative top-115 mt-8 ml-[8vw] rounded-full border-2 border-[#8faa62] px-5 py-2 text-[#f3e9df] transition-colors duration-300 hover:bg-[#8faa62] hover:text-black md:ml-[7vw]'>
            WhatsApp
          </button>
            </div>

        <div className='items-center'>
            <img className='relative z-10 -top-100 scale-67'
            src={Blusa} 
            />

            <img className='relative -top-400 left-5 scale-75'
            src={Grafite}
            />
        </div>
        </section>
    )
}