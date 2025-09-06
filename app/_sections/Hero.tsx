'use client';

import { Button } from '@/components/ui/button';
import { motion, type Variants } from 'framer-motion';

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

const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 30,
        scale: 0.95,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: 'spring',
            stiffness: 100,
            damping: 15,
            mass: 1,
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
            className='flex flex-col gap-7 h-screen mt-5 max-h-[600px] md:max-h-[800px] rounded-2xl justify-center items-center bg-hero text-white text-center p-4'
            variants={containerVariants}
            initial='hidden'
            animate='visible'>
            <motion.h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold' variants={itemVariants}>
                Transport, Clearance & Logistics
            </motion.h1>

            <motion.p className='text-[14px] sm:text-xl' variants={itemVariants}>
                Anything you need, Anything you don&apos;t
            </motion.p>

            <motion.div variants={buttonVariants}>
                <motion.div whileHover='hover' whileTap='tap' variants={buttonVariants}>
                    <Button className='text-md' size='lg'>
                        Get Started
                    </Button>
                </motion.div>
            </motion.div>
        </motion.section>
    );
}
