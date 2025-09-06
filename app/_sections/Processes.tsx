'use client';

import { motion, type Variants } from 'framer-motion';
import Image from 'next/image';

const containerVariants: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.6,
            ease: 'easeOut',
            staggerChildren: 0.3,
            delayChildren: 0.2,
        },
    },
};

const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 50,
        scale: 0.9,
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

interface ProcessItemProps {
    readonly title: string;
    readonly description: string;
    readonly image: string;
}

function ProcessItem({ title, description, image }: ProcessItemProps) {
    return (
        <motion.div className='flex flex-col items-center gap-4 text-center' variants={itemVariants}>
            <Image
                src={image}
                alt=''
                className='w-[80px] md:w-[120px] h-[80px] md:h-[120px]'
                width={120}
                height={120}
            />
            <div>
                <h4 className='text-2xl font-bold text-primary'>{title}</h4>
                <p className='text-base md:text-lg mt-4'>{description}</p>
            </div>
        </motion.div>
    );
}

export default function Processes() {
    return (
        <section id='processes' className='flex flex-col gap-[60px] py-4'>
            <h2 className='text-3xl md:text-5xl text-gray-900 font-bold text-center'>How does Alvipicks work?</h2>
            <motion.div
                className='grid grid-cols-1 md:grid-cols-3 gap-[100px] items-center'
                variants={containerVariants}
                initial='hidden'
                whileInView='visible'
                viewport={{ once: true, amount: 0.2 }}>
                <ProcessItem
                    title='Identification'
                    description="First we'll identify the item(s) and their weight."
                    image={'/icons/identification.png'}
                />
                <ProcessItem
                    title='Quotation'
                    description="You'll then get a quote on the service."
                    image={'/icons/quotation.png'}
                />
                <ProcessItem
                    title='Fulfilment'
                    description='We then procure the items(s) and fulfil the service.'
                    image={'/icons/fulfilment.png'}
                />
            </motion.div>
        </section>
    );
}
