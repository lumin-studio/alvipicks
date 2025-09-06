'use client';

import Image from 'next/image';
import deliveryTruck from '@/public/images/delivery-truck.svg';
import { motion, type Variants } from 'framer-motion';

const imageVariants: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            duration: 1.2,
            ease: 'easeOut',
        },
    },
};

const textContainerVariants: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.8,
            ease: 'easeOut',
            staggerChildren: 0.15,
            delayChildren: 0.3,
        },
    },
};

const textVariants: Variants = {
    hidden: {
        opacity: 0,
        x: 50,
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            type: 'spring',
            stiffness: 100,
            damping: 15,
            mass: 1,
        },
    },
};

const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        x: 30,
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            type: 'spring',
            stiffness: 120,
            damping: 12,
            mass: 0.8,
        },
    },
};

export default function WhyUs() {
    return (
        <motion.section
            className='flex flex-col md:flex-row w-full items-center justify-between gap-16 py-4'
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, amount: 0.3 }}>
            <motion.div variants={imageVariants} className='w-full md:w-[50%] md:max-w-[600px] h-fit'>
                <Image src={deliveryTruck} className='w-full' alt='' />
            </motion.div>
            <div className='text-center flex flex-col items-center md:items-start gap-10'>
                <motion.h2
                    className='text-3xl md:text-5xl text-gray-900 font-bold text-center lg:text-left'
                    initial='hidden'
                    whileInView='visible'
                    viewport={{ once: true, amount: 0.3 }}
                    variants={textVariants}>
                    Why Choose Alvipicks?
                </motion.h2>
                <motion.div
                    className='flex flex-col gap-8 justify-center w-fit md:w-auto items-center md:items-start'
                    initial='hidden'
                    whileInView='visible'
                    viewport={{ once: true, amount: 0.2 }}
                    variants={textContainerVariants}>
                    <motion.div className='w-full flex items-start md:items-center gap-3' variants={itemVariants}>
                        <Image src='/icons/flash.png' alt='' className='w-[30px] md:w-[36px]' width={36} height={36} />
                        <p>Lightning quick service</p>
                    </motion.div>
                    <motion.div className='w-full flex items-start md:items-center gap-3' variants={itemVariants}>
                        <Image
                            src='/icons/discount.png'
                            alt=''
                            className='w-[30px] md:w-[36px]'
                            width={36}
                            height={36}
                        />
                        <p>Best value - cheap but high quality! </p>
                    </motion.div>
                    <motion.div className='w-full flex items-start md:items-center gap-3' variants={itemVariants}>
                        <Image src='/icons/phone.png' alt='' className='w-[30px] md:w-[36px]' width={36} height={36} />
                        <p>Always available for a call</p>
                    </motion.div>
                    <motion.div className='w-full flex items-start md:items-center gap-3' variants={itemVariants}>
                        <Image
                            src='/icons/guarantee.png'
                            alt=''
                            className='w-[30px] md:w-[36px]'
                            width={36}
                            height={36}
                        />
                        <p>Quality customer service</p>
                    </motion.div>
                </motion.div>
            </div>
        </motion.section>
    );
}
