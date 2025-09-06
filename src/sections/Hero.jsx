import { useGSAP } from '@gsap/react'
import React, { useRef, useState } from 'react'
import { gsap } from 'gsap'

const Hero = () => {

    const [currentIndex, setCurrentIndex] = useState(1)
    const [hasClicked, setHasClicked] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [loadedVideos, setLoadedVideos] = useState(0)

    const totalVideos = 3
    const nextVideoRef = useRef(null)

    const changeCurrentIndex = ()=> {
        if (currentIndex === totalVideos) {
            setCurrentIndex(1)
        } else {
            setCurrentIndex((prev)=> prev + 1)
        }
    }

    const handelMiniVdClick = ()=> {
        setHasClicked(true)
        changeCurrentIndex()
    }

    const upComingVideo = (currentIndex % totalVideos) + 1

    const getVideoSrc = (index) => `videos/hero-${index}.mp4`

    const handelVideoLoad = ()=> {
        setLoadedVideos((prev)=> prev + 1)
        if(loadedVideos === totalVideos - 1){
            setIsLoading(false)
        }
    }

   

    useGSAP(()=> {
        if(hasClicked) {
            gsap.set('#next-video', {visibility: 'visible'})
            gsap.to('#next-video', {
                transformOrigin: 'center center',
                scale: 1,
                width: '100%',
                height: '100%',
                duration: 1, 
                ease: 'power1.inOut',
                onStart: ()=> nextVideoRef.current.play()
            })   
        }

        gsap.from('#current-video', {
            transformOrigin: 'center center',
            scale: 0,
            duration: 1.5,
            ease: 'power1.inOut'
        })


    }, {dependencies: [currentIndex], revertOnUpdate: true})

  return (
    <section className='w-screen h-dvh overflow-x-hidden relative'>
        <div className='relative z-10 h-dvh bg-blue-75 w-screen rounded-lg overflow-hidden'>
            <div>
                <div className='mask-clip-path absolute-center z-50 size-64 cursor-pointer overflow-hidden rounded-lg'>
                    <div onClick={handelMiniVdClick} className='origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100'> 
                        <video 
                            // ref={nextVideoRef}
                            src={getVideoSrc(upComingVideo)}
                            id='current-video'
                            loop muted 
                            // autoPlay
                            className='size-64 origin-center scale-150 object-cover object-center'
                            onLoadedData={handelVideoLoad}
                        />
                    </div>
                </div>

                <video
                    ref={nextVideoRef}
                    src={getVideoSrc(currentIndex)}
                    loop muted 
                    id='next-video'
                    className='absolute-center invisible absolute z-20 size-64 object-cover object-center'
                    onLoadedData={handelVideoLoad}
                />

                <video
                    src={getVideoSrc(currentIndex === totalVideos? 1 : currentIndex)}
                    // autoPlay 
                    muted loop
                    className='absolute left-0 top-0 size-full object-cover object-center'
                />
            </div>
        </div>
      
    </section>
  )
}

export default Hero
