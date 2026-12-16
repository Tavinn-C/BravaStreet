import Pose from '../assets/Pose.png'
import Brava from '../assets/Brava.png'
import { motion } from 'motion/react'
import SplitText from '../components/effects/SplitText'
import { SPLIT_TEXT_PROPS } from '../config/effects'

// As frases de baixo só animam quando entram na tela
const ON_VIEW = { trigger: 'view', threshold: 0.1, rootMargin: '-100px' }

// Tela 2 — "Streetwear feito para quem não passa despercebido"
// Celular: texto em cima e foto embaixo. Desktop (md+): 2 colunas.
export default function Tela2() {
  return (
    <section className='relative min-h-screen overflow-hidden bg-brava-dark'>
      <div className='mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 gap-8 px-[6vw] pb-0 pt-24 md:grid-cols-2 md:gap-4 md:pt-0'>
        {/* ---------- TEXTO ---------- */}
        <div className='flex flex-col items-start justify-center font-anton md:py-16'>
          <h1 className='w-[clamp(18rem,42vw,38rem)] text-[clamp(4.5rem,8.9vw,8rem)] leading-none tracking-[2px] text-brava-cream'>
            <SplitText text='Streetwear' trigger='load' {...SPLIT_TEXT_PROPS} />
          </h1>

          <h2 className='mt-2 ml-[8vw] whitespace-nowrap text-[clamp(1.5rem,4.2vw,3.75rem)] leading-none text-brava-green md:ml-[7vw]'>
            <SplitText text='feito para quem' {...ON_VIEW} {...SPLIT_TEXT_PROPS} />
          </h2>

          <p className='mt-2 ml-[4vw] whitespace-nowrap text-[clamp(1.5rem,4.2vw,3.75rem)] leading-none text-brava-cream md:ml-[3.5vw]'>
            <SplitText text='não passa despercebido' {...ON_VIEW} {...SPLIT_TEXT_PROPS} />
          </p>

          <button className='mt-8 ml-[8vw] rounded-full border-2 border-brava-green px-5 py-2 text-brava-cream transition-colors duration-300 hover:bg-brava-green hover:text-black md:ml-[7vw]'>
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
            className='block h-auto max-h-[75vh] w-auto max-w-full translate-y-[6%] object-contain object-bottom md:max-h-[92vh]'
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
