import Pose2 from '../assets/Pose2.png'


export default function Tela3(){
    return(
        <section className='relative h-screen overflow-hidden bg-[#140406] text-white'>
            <div>
                <div>
                    <h1
                    className='text-white'
                    >
                    No rules
                    </h1>
                    <h1 className='text-white'>
                    justy, style
                    </h1>
                </div>

                <img 
                src={Pose2}
                alt='Pose2'
                className='absolute bottom-0 left-1/2 transform -translate-x-1/2 h-[85vh] w-auto max-w-none translate-y-[8%] object-contain object-bottom'
                />

            </div>
        </section>
    )
}