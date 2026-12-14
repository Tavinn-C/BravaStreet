import Pose from '../assets/Pose.png'
import Brava from '../assets/Brava.png'
import { motion } from 'motion/react'
import StrokeText from './StrokeText.jsx'

export default function Tela2() {
  return (
    <section className='relative min-h-screen overflow-hidden bg-[#140406] text-white'>
      <div className='mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 gap-8 px-[6vw] pb-0 pt-24 md:grid-cols-2 md:gap-4 md:pt-0'>
        {/* ---------- TEXTO ---------- */}
        <div className='flex flex-col items-start justify-center font-anton md:py-16'>
          {/* Título com contorno desenhado (StrokeText) */}
          <h1 className='w-[clamp(18rem,42vw,38rem)]'>
            <StrokeText
              text='Streetwear'
              strokeColor='#ffffff'
              fillColor='#ffffff'
              strokeWidth={1.4}
              fontSize={128}
              fontWeight={400}
              fontFamily='Anton'
              letterSpacing={2}
              drawDuration={1.6}
              trigger='mount'
              hoverRedraw
            />
          </h1>

          <motion.h2
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className='mt-2 ml-[8vw] whitespace-nowrap text-[clamp(1.5rem,4.2vw,3.75rem)] leading-none text-[#8faa62] md:ml-[7vw]'
          >
            feito para quem
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className='mt-2 ml-[4vw] whitespace-nowrap text-[clamp(1.5rem,4.2vw,3.75rem)] leading-none md:ml-[3.5vw]'
          >
            não passa despercebido
          </motion.p>

          <button className='mt-8 ml-[8vw] rounded-full border-2 border-[#8faa62] px-5 py-2 text-white transition-colors duration-300 hover:bg-[#8faa62] hover:text-black md:ml-[7vw]'>
            Saiba mais
          </button>
        </div>

        {/* ---------- IMAGEM ---------- */}
        <motion.div
          initial={{ opacity: 0, x: 150 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className='flex items-end justify-center self-end md:justify-end'
        >
          <img
            src={Pose}
            alt='Pose'
            className='block h-auto max-h-[75vh] w-auto max-w-full object-contain object-bottom md:max-h-[92vh]'
          />
        </motion.div>
      </div>

      {/* Logo no canto superior direito */}
      <motion.img
        src={Brava}
        alt='Brava'
        initial={{ opacity: 0, rotate: -20 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className='absolute right-4 top-4 h-12 w-12 md:right-8 md:top-8 md:h-20 md:w-20'
      />
    </section>
  )
}