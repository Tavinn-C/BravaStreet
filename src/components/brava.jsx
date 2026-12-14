import Vista from '../assets/vista.png'
import Sua from '../assets/Sua.png'
import Brava from '../assets/Brava.png'

export default function street(){
    return(
        <section className='h-screen overflow-hidden'>
            <div className='flex justify-between gap-5 text-8xl font-anton uppercase bg-[#bd1320] text-white '>
                <h1 className='translate-x-[300px] translate-y-[300px]'>
                VISTA
                </h1>
                
                <h1 className='translate-x-[650px] translate-y-[300px]'>
                ATITUDE
                </h1>

                <img 
                src={Vista} 
                alt='Vista'
                className='relative z-10 items-center translate-x-[-25%] translate-y-[-5%] scale-90'
                />
                <img 
                src={Sua}
                alt='Sua'
                className='flex w-35 h-35 translate-y-[569px] translate-x-[-425px] rotate-[-15deg]'
                />

                <img 
                src={Brava}
                alt='Brava'
                className='flex w-20 h-20 translate-y-[40px] translate-x-[-50px]'
                />
            </div>


        </section>
    )
}