import Pose2 from '../assets/Pose2.png'
import FoldText from '../components/FoldText';


export default function Tela3(){
    return(
        <section className='relative h-screen overflow-hidden bg-[#140406]'>
            <div>
                <div className='z-10 flex items-center justify-center gap-85 h-screen w-full font-anton md:text-7xl'>
                    <h1
                    className='text-[#f3e9df] translate-y-[90%] translate-x-[35%]'>
                    <FoldText
                    text="No Rules"
                    foldStyle="paper"
                    splitBy="char"    
                    hinge="top"
                    trigger="mount"
                    foldAngle={92}
                    duration={0.65}
                    stagger={0.045}
                    staggerFrom="start"
                    ease="power3.out"
                    loopDelay={1.4}
                    hoverRefold
                    refoldRadius={140}
                    refoldAngle={45}
                    perspective={700}
                    creaseShading={0.55}
                    fontSize={80}
                    fontWeight={800}
                    />
                    </h1>

                    <h1 className='z-10 text-[#f3e9df] translate-y-[-50%] translate-x-[-15%]'>
                    <FoldText
                    text="Justy, style"
                    foldStyle="paper"
                    splitBy="char"    
                    hinge="top"
                    trigger="mount"
                    foldAngle={92}
                    duration={0.65}
                    stagger={0.045}
                    staggerFrom="start"
                    ease="power3.out"
                    loopDelay={1.4}
                    hoverRefold
                    refoldRadius={140}
                    refoldAngle={45}
                    perspective={700}
                    creaseShading={0.55}
                    fontSize={80}
                    fontWeight={800}
                    />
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