'use client';

import { Button } from '@/components/ui/button';
import { itemVariants } from '@/lib/constants';
import { motion, type Variants } from 'framer-motion';
import Image from 'next/image';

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

export default function HeroSection() {
    return (
        <motion.section
            className='relative flex flex-col gap-7 h-screen mt-5 max-h-[600px] md:max-h-[800px] rounded-2xl justify-center items-center text-white text-center p-4 overflow-hidden'
            variants={containerVariants}
            initial='hidden'
            animate='visible'>
            {/* Background Image */}
            <Image
                src='/images/hero-bg.jpg'
                alt='Hero background'
                fill
                priority
                className='object-cover rounded-2xl z-0'
                sizes='100vw'
                quality={90}
            />
            {/* Dark overlay */}
            <div className='absolute inset-0 bg-black/20 rounded-2xl z-10'></div>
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
