'use client';

import { Button } from '@/components/ui/button';
import { itemVariants } from '@/lib/constants';
import { motion, type Variants, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.6,
            ease: 'easeOut',
            staggerChildren: 0.2,
            delayChildren: 0.1,
        },
    },
};

const buttonVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 30,
        scale: 0.8,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: 'spring',
            stiffness: 120,
            damping: 12,
            mass: 1,
        },
    },
    hover: {
        scale: 1.05,
        transition: {
            duration: 0.2,
            ease: 'easeInOut',
        },
    },
    tap: {
        scale: 0.98,
    },
};

// Hero images array
const heroImages = [
    { src: '/images/hero1.JPG', alt: 'Transportation Services' },
    { src: '/images/hero2.PNG', alt: 'Logistics Solutions' },
    { src: '/images/hero3.PNG', alt: 'Vehicle Transport' },
];

// Image transition variants for slide left animation
const imageVariants = {
    enter: {
        x: '100%',
        opacity: 0,
    },
    center: {
        x: 0,
        opacity: 1,
        transition: {
            duration: 1,
            ease: [0.4, 0, 0.2, 1] as const,
        },
    },
    exit: {
        x: '-100%',
        opacity: 0,
        transition: {
            duration: 1,
            ease: [0.4, 0, 0.2, 1] as const,
        },
    },
};

export default function HeroSection() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Auto-rotate images every 5 seconds
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1));
        }, 5000);

        return () => clearInterval(interval);
    }, [isPaused]);

    return (
        <motion.section
            className='relative flex flex-col gap-7 h-screen mt-5 max-h-[600px] md:max-h-[800px] rounded-2xl justify-center items-center text-white text-center p-4 overflow-hidden'
            variants={containerVariants}
            initial='hidden'
            animate='visible'
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}>
            {/* Carousel Images */}
            <AnimatePresence mode='popLayout'>
                <motion.div
                    key={currentImageIndex}
                    variants={imageVariants}
                    initial='enter'
                    animate='center'
                    exit='exit'
                    className='absolute inset-0 z-0'>
                    <Image
                        src={heroImages[currentImageIndex].src}
                        alt={heroImages[currentImageIndex].alt}
                        fill
                        priority={currentImageIndex === 0}
                        className={`object-cover rounded-2xl ${currentImageIndex === 1 ? 'object-top' : undefined}`}
                        sizes='100vw'
                        quality={90}
                    />
                </motion.div>
            </AnimatePresence>

            {/* Dark overlay */}
            <div className='absolute inset-0 bg-black/20 rounded-2xl z-10'></div>

            {/* Carousel Indicators */}
            <div className='absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2'>
                {heroImages.map((image, index) => (
                    <button
                        key={`indicator-${image.src}`}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            index === currentImageIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Content */}
            <div className='relative z-20 flex flex-col gap-7 justify-center items-center'>
                <motion.h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold' variants={itemVariants}>
                    Item Transportation, Logistics & Vehicle Transport
                </motion.h1>

                <motion.p className='text-[14px] sm:text-xl' variants={itemVariants}>
                    Your trusted move, every mile
                </motion.p>

                <motion.div variants={buttonVariants} className='w-full md:w-auto'>
                    <motion.div whileHover='hover' whileTap='tap' variants={buttonVariants}>
                        <a href='#contact'>
                            <Button className='text-md md:py-5 md:px-14' size='lg'>
                                Get Started
                            </Button>
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </motion.section>
    );
}
