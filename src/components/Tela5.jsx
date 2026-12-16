    import Pose3 from '../assets/Pose3.png'
    import Circulo from '../assets/Circulo.png'
    import RippleDistortion from './RippleDistortion';
    import DepthText from './DepthText';

    export default function Tela5(){
        return(
            <section className="relative min-h-screen overflow-hidden bg-[#140406]">
                <div className="mx-auto grid min-h-screen max-w-[1600px] w-full px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24">
                <div className="text-[#f3e9df] px-20 text-center">
                <div className="z-10 relative top-10 text-[#8faa62]">
                    <h1 className="relative md:text-7xl font-anton p-20 -left-80 top-45">
                        <DepthText
                        text="O COMUM"
                        layers={34}
                        depth={2.4}
                        depthColor="#7c3aed"
                        gradientDepth={false}
                        hoverPush={0.5}
                        float={false}
                        tilt={7.5}
                        pointerTracking
                        smoothing={0.14}
                        perspective={900}
                        autoOrbit
                        orbitSpeed={0.35}
                        fontSize="clamp(3rem, 12cqi, 7rem)"
                        fontWeight={900}
                        shadow
                        outline={false}
                        intro
                        />
                    </h1>
                    <h1 className="relative left-80 md:text-7xl font-anton p-20 -top-18">
                        <DepthText
                        text="OPÇÃO"
                        layers={34}
                        depth={2.4}
                        depthColor="#7c3aed"
                        gradientDepth={false}
                        hoverPush={0.5}
                        float={false}
                        tilt={7.5}
                        pointerTracking
                        smoothing={0.14}
                        perspective={900}
                        autoOrbit
                        orbitSpeed={0.35}
                        fontSize="clamp(3rem, 12cqi, 7rem)"
                        fontWeight={900}
                        shadow
                        outline={false}
                        intro
                        />
                    </h1>
                </div>


                <div className='z-20 relative md:text-7xl font-anton left-25'>
                    <h1 className="flex font-anton md:text-7xl">
                        <DepthText
                        text="NUNCA"
                        layers={34}
                        depth={2.4}
                        depthColor="#7c3aed"
                        gradientDepth={false}
                        hoverPush={0.5}
                        float={false}
                        tilt={7.5}
                        pointerTracking
                        smoothing={0.14}
                        perspective={900}
                        autoOrbit
                        orbitSpeed={0.35}
                        fontSize="clamp(3rem, 12cqi, 7rem)"
                        fontWeight={900}
                        shadow
                        outline={false}
                        intro
                        />
                    </h1>

                    <h1 className='relative left-40 -top-25'>
                        <DepthText
                        text="UMA"
                        layers={34}
                        depth={2.4}
                        depthColor="#7c3aed"
                        gradientDepth={false}
                        hoverPush={0.5}
                        float={false}
                        tilt={7.5}
                        pointerTracking
                        smoothing={0.14}
                        perspective={900}
                        autoOrbit
                        orbitSpeed={0.35}
                        fontSize="clamp(3rem, 12cqi, 7rem)"
                        fontWeight={900}
                        shadow
                        outline={false}
                        intro
                        />
                    </h1>
                </div>

                    </div>

                    <div className='relative'>
                        {/* Caixa da pessoa: tem o tamanho da imagem e vai servir de âncora para o círculo */}
                        <div className='absolute z-10 bottom-0 left-1/2 -translate-x-1/2 translate-y-[20%]'>
                            <img
                            src={Pose3}
                            alt="Modelo vestindo a coleção"
                            className='block h-[85vh] w-auto max-w-none object-contain object-bottom'
                            />
                        </div>

                        {/* Círculo com o efeito: mesma posição e tamanho de antes */}
                        <div className='absolute w-180 aspect-square rounded-full overflow-hidden left-50 -top-110'>
                        <RippleDistortion
                            src={Circulo}
                            brushSize={150}
                            strength={0.2}
                            swirl={1}
                            rings={4}
                            grayscale
                            spread={5}
                            fade={3}
                            spacing={15}
                            dispersion={0}
                            glint={0.6}
                            tintAmount={0.1}
                            highlightColor="#ffffff"
                            trigger="hover"
                            clickStrength={2}
                            quality="low"
                            enabled
                        />
                        </div>
                    </div>
                </div>
            </section>
        )
    }