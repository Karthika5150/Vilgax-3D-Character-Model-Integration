'use client'
import React, { useEffect } from 'react'
import gsap from 'gsap';
import { useRef } from 'react';
import Img1 from '../../../public/assets/bean.jpg';
import Image from 'next/image';


export default function page() {
    const BeansRef = useRef(null);
    const boxRef = useRef(null);

    useEffect(() => {

        console.log('test');

        BeansRef.current.forEach((bean, index) => {
            gsap.fromTo(bean, {
                x: -100,
                y: 100 + index * 20,
                rotation: 0,
            },
                {
                    x: window.innerWidth + 100,
                    y: 400 + index * 10,
                    rotation: 720,
                    duration: 8,
                    repeat: -1,
                    ease: 'none',
                    delay: index * 0.1,
                }
            )
        })
    }, []);


    useEffect(() => {
        gsap.to(boxRef.current, {
            x: 500, duration: 1, repeat: -1, yoyo: true
        })
    }, []);

    return (
        <div className='relative h-screen w-full overflow-hidden pointer-events-none bg-black'>
            {Array.from({ length: 15 }).map((_, index) => (
                <Image key={index} ref={(el) => (BeansRef.current[index] = el)} src={Img1} alt='bean' className='absolute size-15' />
            ))}
            {/* <h1 className='text-white text-4cl bg-red-500/50 '>hello</h1> */}

            <div ref={boxRef} className='size-25 bg-blue-400'></div>
        </div>
    )
}
