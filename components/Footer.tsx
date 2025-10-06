import { Facebook, Instagram, Mail, Phone } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import logoImage from '@/public/logo.png';
import Image from 'next/image';

export function Footer() {
    const support = [{ name: 'Privacy Policy', href: '/privacy-policy' }];

    const socialLinks = [
        { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/share/1CXS664WxH/?mibextid=wwXIfr' },
        { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/alvipicks.transport' },
    ];

    return (
        <footer className='bg-slate-800 text-white mt-16'>
            <div className='relative max-w-7xl mx-auto w-full py-4 px-6'>
                {/* Main Footer Content */}
                <div className='py-16'>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                        {/* Company Info */}
                        <div className='lg:col-span-1'>
                            <div className='mb-6'>
                                <Image src={logoImage} alt='Alvipicks Logo' className='h-12 w-auto filter' />
                            </div>
                            <p className='text-gray-300 mb-6 leading-relaxed'>Your trusted move, every mile.</p>

                            {/* Contact Info */}
                            <div className='space-y-3'>
                                <div className='flex items-center space-x-3'>
                                    <Phone className='h-4 w-4 text-primary' />
                                    <a className='text-gray-300' href='tel:019125944'>
                                        01 912 5944
                                    </a>
                                </div>
                                <div className='flex items-center space-x-3'>
                                    <Mail className='h-4 w-4 text-primary' />
                                    <a className='text-gray-300' href='mailto:info@alvipicks.com'>
                                        info@alvipicks.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className='text-lg font-semibold mb-6'>Quick Links</h3>
                            <ul className='space-y-3'>
                                <li>
                                    <a href='/#services' className='text-gray-300 hover:text-primary transition-colors'>
                                        Services
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href='/#processes'
                                        className='text-gray-300 hover:text-primary transition-colors'>
                                        How It Works
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href='/#testimonials'
                                        className='text-gray-300 hover:text-primary transition-colors'>
                                        Testimonials
                                    </a>
                                </li>
                                <li>
                                    <a href='/#contact' className='text-gray-300 hover:text-primary transition-colors'>
                                        Contact Us
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Support */}
                        <div>
                            <h3 className='text-lg font-semibold mb-6'>Support</h3>
                            <ul className='space-y-3'>
                                <li>
                                    <a
                                        href='/privacy-policy'
                                        className='text-gray-300 hover:text-primary transition-colors'>
                                        Privacy Policy
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <Separator className='bg-slate-600' />

                {/* Bottom Footer */}
                <div className='py-8'>
                    <div className='flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0'>
                        {/* Copyright */}
                        <div className='text-gray-300 text-sm'>
                            © 2025 Alvipicks. All rights reserved. | Powered by Excellence in Transport.
                            <a
                                href='https://www.luminstudio.io/'
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label='Website designed and developed by Lumin Studio'
                                className='text-gray-300 hover:text-primary transition-colors flex items-center gap-1'>
                                Web Design by Lumin Studio
                                <svg className='w-3 h-3' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                        strokeWidth={2}
                                        d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
                                    />
                                </svg>
                            </a>
                        </div>

                        {/* Social Links */}
                        <div className='flex space-x-4'>
                            {socialLinks.map((social, index) => {
                                const IconComponent = social.icon;
                                return (
                                    <a key={index} href={social.href}>
                                        <button
                                            className='cursor-pointer w-10 h-10 bg-slate-700 hover:bg-primary rounded-full flex items-center justify-center transition-colors'
                                            aria-label={social.name}>
                                            <IconComponent className='h-4 w-4' />
                                        </button>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
