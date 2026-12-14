import Pose from '../assets/Pose.png'
import Brava from '../assets/Brava.png'
import StrokeText from './StrokeText.jsx'
import { motion } from 'motion/react'

export default function Tela2(){
    return(
        <section>
        <div className='bg-[#140406]'>
        <div className='flex items-center justify-center gap-5 text-6xl text-white h-screen'> 
            <StrokeText 
            text='Streetwear' 
            className='translate-x-[190px] translate-y-[-120px] font-anton font-bold'
            strokeColor='#ffffff'
            fillColor='#ffffff'
            strokeWidth={1}
            fontSize={96}
            fontWeight={400}
            fontFamily='Anton'
            letterSpacing={2} 
            />

<div className='flex items-baseline gap-4 whitespace-nowrap'>
  <motion.h2
    initial={{ opacity: 0, x: -40 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    className='text-[#8faa62] font-anton'
  >
    feito para quem
  </motion.h2>

  <motion.p
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.4 }}
    className='translate-y-[50px] translate-x-[-550px] font-anton'
  >
    <br/>
    não passa despercebido
  </motion.p>
</div>

        <div>
<motion.div
  initial={{ opacity: 0, x: 150 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1, ease: 'easeOut' }}
>
  <img src={Pose} alt='Pose' className='translate-y-[200px] translate-x-[-380px] scale-350' />
</motion.div>

            <img 
            src={Brava}
            alt='Brava'
            className='flex w-20 h-20 translate-y-[-350px] translate-x-[40px]'
            />

        </div>
        </div>

        <button className='text-white border-2 border-[#8faa62] rounded-full px-4 py-2 translate-x-[400px] translate-y-[-100px] hover:bg-[#8faa62] hover:text-black transition-colors duration-300'>
            Saiba mais
        </button>
            
            </div>
            
        </section>
    )
}