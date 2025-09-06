'use client';

import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { motion, useInView, useMotionValue, useSpring, useTransform, type Variants } from 'framer-motion';
import { useEffect, useRef } from 'react';

// Animation variants
const fadeInUpVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: 'easeOut',
        },
    },
};

const slideFromLeftVariants: Variants = {
    hidden: {
        opacity: 0,
        x: -50,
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

const statsContainerVariants: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.6,
            staggerChildren: 0.2,
            delayChildren: 0.1,
        },
    },
};

const testimonialContainerVariants: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.6,
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

const testimonialCardVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 40,
        scale: 0.95,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: 'spring',
            stiffness: 120,
            damping: 15,
            mass: 1,
        },
    },
};

// Count up animation hook
function useCountUp(target: number, duration: number = 2000) {
    const count = useMotionValue(0);
    const spring = useSpring(count, {
        stiffness: 50,
        damping: 30,
    });
    const rounded = useTransform(spring, Math.round);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    useEffect(() => {
        if (isInView) {
            count.set(0);
            spring.set(target);
        }
    }, [isInView, target, count, spring]);

    return { ref, value: rounded };
}

interface TestimonialCardProps {
    readonly name: string;
    readonly initials: string;
    readonly content: string;
}

interface StatItemProps {
    readonly label: string;
    readonly value: string;
    readonly index: number;
}

function StatItem({ label, value, index }: StatItemProps) {
    const numericValue = parseInt(value.replace(/\D/g, ''), 10);
    const suffix = value.replace(/\d/g, '');
    const { ref, value: animatedValue } = useCountUp(numericValue, 2000 + index * 200);

    return (
        <motion.div ref={ref} className='text-center' variants={slideFromLeftVariants}>
            <motion.div className='text-3xl font-bold text-green-600 mb-2'>
                <motion.span>{animatedValue}</motion.span>
                {suffix}
            </motion.div>
            <div className='text-sm text-gray-600'>{label}</div>
        </motion.div>
    );
}

function TestimonialCard({ name, initials, content }: TestimonialCardProps) {
    return (
        <motion.div variants={testimonialCardVariants}>
            <Card className='bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300'>
                <CardContent className='p-6'>
                    {/* Quote Icon */}
                    <div className='flex justify-between items-start mb-4'>
                        <Quote className='h-8 w-8 text-green-600 opacity-50' />
                        <div className='flex'>
                            <Star className='h-4 w-4 text-yellow-400 fill-current' />
                            <Star className='h-4 w-4 text-yellow-400 fill-current' />
                            <Star className='h-4 w-4 text-yellow-400 fill-current' />
                            <Star className='h-4 w-4 text-yellow-400 fill-current' />
                            <Star className='h-4 w-4 text-yellow-400 fill-current' />
                        </div>
                    </div>

                    {/* Content */}
                    <p className='text-gray-600 mb-6 leading-relaxed'>"{content}"</p>

                    {/* Author */}
                    <div className='flex items-center space-x-3'>
                        <Avatar className='h-10 w-10'>
                            <AvatarFallback className='bg-green-100 text-green-600 font-medium'>
                                {initials}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <div className='font-semibold text-gray-900'>{name}</div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}

export default function Testimonials() {
    const testimonials = [
        {
            name: 'David Thompson',
            company: 'Local Artisan Crafts',
            role: 'Business Owner',
            rating: 5,
            content:
                'Being a small business, I was worried about shipping costs and reliability. Alvipicks offers competitive rates and treats my packages with the same care as larger clients. Highly recommended!',
            initials: 'DT',
        },
        {
            name: 'Jennifer Park',
            company: 'MediSupply Corp',
            role: 'Logistics Coordinator',
            rating: 5,
            content:
                'Handling medical supplies requires special care and compliance. Alvipicks expertise in specialized handling and their attention to regulatory requirements has been invaluable to our operations.',
            initials: 'JP',
        },
        {
            name: 'Robert Wilson',
            company: 'AutoParts Plus',
            role: 'Distribution Manager',
            rating: 5,
            content:
                'The freight services provided by Alvipicks have streamlined our distribution network. Their route optimization has reduced delivery times by 30% while cutting our shipping costs significantly.',
            initials: 'RW',
        },
    ];

    const stats = [
        { label: 'Customer Satisfaction', value: '98%' },
        { label: 'On-Time Delivery', value: '99%' },
        { label: 'Customer Retention', value: '95%' },
    ];

    return (
        <section id='testimonials' className='py-4'>
            <div className='text-center mb-16'>
                <motion.h2
                    className='text-3xl md:text-5xl font-bold text-gray-900 mb-4'
                    initial='hidden'
                    whileInView='visible'
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeInUpVariants}>
                    What Our Customers Say
                </motion.h2>
                <motion.p
                    className='text-lg text-gray-600 max-w-3xl mx-auto'
                    initial='hidden'
                    whileInView='visible'
                    viewport={{ once: true, amount: 0.3 }}
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: {
                            opacity: 1,
                            y: 0,
                            transition: {
                                duration: 0.8,
                                ease: 'easeOut',
                                delay: 0.2,
                            },
                        },
                    }}>
                    Don't just take our word for it. Here's what our valued customers have to say about their experience
                    with Alvipicks logistics services.
                </motion.p>
            </div>

            {/* Stats */}
            <motion.div
                className='grid grid-cols-2 lg:grid-cols-3 gap-8 mb-16'
                variants={statsContainerVariants}
                initial='hidden'
                whileInView='visible'
                viewport={{ once: true, amount: 0.2 }}>
                {stats.map((stat, index) => (
                    <StatItem key={`${stat.label}-${index}`} {...stat} index={index} />
                ))}
            </motion.div>

            {/* Testimonials Grid */}
            <motion.div
                className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'
                variants={testimonialContainerVariants}
                initial='hidden'
                whileInView='visible'
                viewport={{ once: true, amount: 0.1 }}>
                <TestimonialCard {...testimonials[0]} />
                <TestimonialCard {...testimonials[1]} />
                <TestimonialCard {...testimonials[2]} />
            </motion.div>
        </section>
    );
}
