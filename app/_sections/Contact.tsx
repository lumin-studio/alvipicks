'use client';

import { useState } from 'react';
import { Phone, Mail, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { motion, type Variants } from 'framer-motion';
import { Spinner } from '@/components/ui/shadcn-io/spinner';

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

const slideUpVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 50,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: 'spring',
            stiffness: 100,
            damping: 15,
            mass: 1,
        },
    },
};

const containerVariants: Variants = {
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

export function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        serviceType: '',
        message: '',
    });

    const [isSending, setIsSending] = useState(false);

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Basic validation
        if (!formData.name || !formData.email || !formData.message || !formData.serviceType) {
            toast.error('Please fill in all required fields');
            return;
        }

        // Phone validation
        if (formData.phone && formData.phone.length < 5) {
            toast.error('Please enter a valid phone number');
            return;
        }

        if (formData.phone && /\D/.test(formData.phone)) {
            toast.error('Phone number should contain digits only');
            return;
        }

        // Reset form
        setFormData({
            name: '',
            email: '',
            phone: '',
            serviceType: '',
            message: '',
        });

        sendEmail();
    };

    const sendEmail = async () => {
        try {
            setIsSending(true);
            const { name, email, phone, serviceType, message } = formData;

            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name,
                    email,
                    phone: phone || 'N/A',
                    serviceType,
                    message,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to send email');
            }

            toast.success("Thank you! We'll get back to you within 24 hours.");
        } catch (error) {
            console.error('Email sending error:', error);
            toast.error('Failed to send email. Please try again or contact us directly.');
        } finally {
            setIsSending(false);
        }
    };

    return (
        <section id='contact' className='py-4'>
            {/* Header */}
            <div className='text-center mb-16'>
                <motion.h2
                    className='text-3xl md:text-5xl font-bold text-gray-900 mb-4'
                    initial='hidden'
                    whileInView='visible'
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeInUpVariants}>
                    Get In Touch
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
                    Ready to optimize your logistics? Contact us for a personalized quote or to learn more about how
                    Alvipicks can streamline your shipping operations.
                </motion.p>
            </div>

            <motion.div
                className='grid lg:grid-cols-2 gap-12'
                variants={containerVariants}
                initial='hidden'
                whileInView='visible'
                viewport={{ once: true, amount: 0.2 }}>
                {/* Contact Information */}
                <motion.div className='space-y-8' variants={slideUpVariants}>
                    <div>
                        <h3 className='text-2xl font-bold text-gray-900 mb-6'>Let's Discuss Your Logistics Needs</h3>
                        <p className='text-gray-600 mb-8'>
                            Whether you're a small business looking for reliable shipping solutions or a large
                            enterprise needing comprehensive logistics management, our team is here to help you find the
                            perfect solution.
                        </p>
                    </div>

                    {/* Contact Details */}
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                        <div className='flex items-start space-x-4'>
                            <div className='w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0'>
                                <Phone className='h-6 w-6 text-green-600' />
                            </div>
                            <div>
                                <h4 className='font-semibold text-gray-900 mb-1'>Phone</h4>
                                <a href='tel:019125944' className='text-gray-600 mb-1'>
                                    01 912 5944
                                </a>
                                <p className='text-sm text-gray-500'>Just one phone call away</p>
                            </div>
                        </div>
                        <div className='flex items-start space-x-4'>
                            <div className='w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0'>
                                <Mail className='h-6 w-6 text-green-600' />
                            </div>
                            <div>
                                <h4 className='font-semibold text-gray-900 mb-1'>Email</h4>
                                <a href='mailto:info@alvipicks.com' className='text-gray-600 mb-1'>
                                    info@alvipicks.com
                                </a>
                                <p className='text-sm text-gray-500'>We reply within 2 hours</p>
                            </div>
                        </div>
                    </div>

                    {/* Benefits */}
                    <div className='bg-green-50 rounded-lg p-6'>
                        <h4 className='font-semibold text-gray-900 mb-4'>Why Contact Us?</h4>
                        <ul className='space-y-2 text-sm text-gray-600'>
                            <li className='flex items-center'>
                                <div className='w-2 h-2 bg-green-600 rounded-full mr-3'></div>
                                Free consultation and personalized quotes
                            </li>
                            <li className='flex items-center'>
                                <div className='w-2 h-2 bg-green-600 rounded-full mr-3'></div>
                                Expert advice on logistics optimization
                            </li>
                            <li className='flex items-center'>
                                <div className='w-2 h-2 bg-green-600 rounded-full mr-3'></div>
                                Custom solutions tailored to your needs
                            </li>
                            <li className='flex items-center'>
                                <div className='w-2 h-2 bg-green-600 rounded-full mr-3'></div>
                                24/7 support and assistance
                            </li>
                        </ul>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div variants={slideUpVariants}>
                    <Card className='shadow-lg border-0'>
                        <CardHeader>
                            <CardTitle className='text-xl text-gray-900'>Request a Quote</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className='space-y-6'>
                                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                                    <div>
                                        <label htmlFor='name' className='text-sm font-medium text-gray-700 mb-2 block'>
                                            Full Name *
                                        </label>
                                        <Input
                                            id='name'
                                            type='text'
                                            value={formData.name}
                                            onChange={(e) => handleInputChange('name', e.target.value)}
                                            placeholder='John Doe'
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor='email' className='text-sm font-medium text-gray-700 mb-2 block'>
                                            Email Address *
                                        </label>
                                        <Input
                                            id='email'
                                            type='email'
                                            value={formData.email}
                                            onChange={(e) => handleInputChange('email', e.target.value)}
                                            placeholder='john@company.com'
                                            required
                                        />
                                    </div>
                                </div>

                                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                                    <div>
                                        <label htmlFor='phone' className='text-sm font-medium text-gray-700 mb-2 block'>
                                            Phone Number
                                        </label>
                                        <Input
                                            id='phone'
                                            type='tel'
                                            value={formData.phone}
                                            onChange={(e) => handleInputChange('phone', e.target.value)}
                                            placeholder='+353 083 012 5944'
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor='serviceType'
                                            className='text-sm font-medium text-gray-700 mb-2 block'>
                                            Service Type *
                                        </label>
                                        <Select
                                            value={formData.serviceType}
                                            onValueChange={(value) => handleInputChange('serviceType', value)}
                                            required>
                                            <SelectTrigger id='serviceType' className='w-full'>
                                                <SelectValue placeholder='Select a service' />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value='item-transportation'>Item Transportation</SelectItem>
                                                <SelectItem value='logistics'>Logistics</SelectItem>
                                                <SelectItem value='vehicle-transportation'>
                                                    Vehicle Transportation
                                                </SelectItem>
                                                <SelectItem value='consultation'>General Consultation</SelectItem>
                                                <SelectItem value='quote'>Request Quote</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor='message' className='text-sm font-medium text-gray-700 mb-2 block'>
                                        Message *
                                    </label>
                                    <Textarea
                                        id='message'
                                        value={formData.message}
                                        onChange={(e) => handleInputChange('message', e.target.value)}
                                        placeholder='Tell us about your logistics needs, shipping volume, and any specific requirements...'
                                        rows={4}
                                        required
                                    />
                                </div>

                                <Button
                                    type='submit'
                                    className='w-full! bg-primary hover:bg-primary/90'
                                    disabled={isSending}>
                                    {isSending ? (
                                        <Spinner size={16} variant='circle' className='text-white h-4 w-4 mr-2' />
                                    ) : (
                                        <Send className='h-4 w-4 mr-2' />
                                    )}
                                    {isSending ? 'Sending...' : 'Send Message'}
                                </Button>

                                <p className='text-xs text-gray-500 text-center'>
                                    By submitting this form, you agree to our privacy policy. We'll contact you within
                                    24 hours.
                                </p>
                            </form>
                        </CardContent>
                    </Card>
                </motion.div>
            </motion.div>
        </section>
    );
}
