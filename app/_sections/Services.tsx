'use client';

import Image from 'next/image';
import logisticsImage from '@/public/images/logistics.svg';
import transportImage from '@/public/images/transportation.svg';
import towingImage from '@/public/images/towing.svg';
import { motion } from 'framer-motion';
import { itemVariants } from '@/lib/constants';

interface ServiceItemProps {
    title: string;
    description: string;
    image: string;
    isReverse?: boolean;
}

function ServiceItem({ title, description, image, isReverse = false }: ServiceItemProps) {
    return (
        <motion.div
            variants={itemVariants}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, amount: 0.3 }}
            className={`w-full gap-[60px] md:gap-[120px] text-center md:text-left flex flex-col-reverse md:flex-row justify-center md:justify-between items-center ${
                isReverse ? 'flex-col-reverse md:flex-row-reverse' : 'flex-col md:flex-row'
            }`}>
            <div className='w-full md:max-w-[500px]'>
                <h3 className='text-2xl font-bold text-primary'>{title}</h3>
                <p className='text-lg mt-4'>{description}</p>
            </div>
            <Image src={image} alt='' className='w-full md:w-[50%] md:max-w-[500px] h-fit' />
        </motion.div>
    );
}

export default function Services() {
    return (
        <section id='services' className='flex flex-col gap-[60px] py-4'>
            <h2 className='text-3xl md:text-5xl text-gray-900 font-bold text-center'>Services</h2>
            <div className='flex flex-col gap-[100px] items-center'>
                <ServiceItem
                    title='Item Transportation'
                    description='Got furniture you would like to move or maybe you have an item you would like delivered to a friend. Then alvipicks is here to help.'
                    image={transportImage}
                />
                <ServiceItem
                    title='Logistics'
                    description='We provide the logistical services that a business needs to fulfil there supply chain.'
                    image={logisticsImage}
                    isReverse
                />
                <ServiceItem
                    title='Vehicle Transportation'
                    description='AlviPicks safely transports your vehicle from one location to another, providing reliable recovery services for vehicles that are broken down or unable to drive'
                    image={towingImage}
                />
            </div>
        </section>
    );
}
