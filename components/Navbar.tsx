'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const linkClasses = 'text-md hover:text-primary transition-colors';
    const mobileLinkClasses =
        'block text-md font-medium py-3 px-4 hover:text-primary hover:bg-accent/50 transition-all rounded-md';

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            <header className='flex justify-between items-center relative max-w-7xl mx-auto w-full py-4 px-6'>
                <Link href='/'>
                    <Image
                        src='/logo.png'
                        alt='Alvipicks logo'
                        className='w-[80px] md:w-[100px]'
                        width={100}
                        height={100}
                        sizes='(max-width: 768px) 80px, 100px'
                        priority
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className='hidden md:flex gap-6 md:gap-8'>
                    <Link href='/#services' className={linkClasses}>
                        Services
                    </Link>
                    <Link href='/#processes' className={linkClasses}>
                        How It Works
                    </Link>
                    <Link href='/#testimonials' className={linkClasses}>
                        Testimonials
                    </Link>
                </nav>

                {/* Desktop Contact Button */}
                <Link href='/#contact' aria-label='Contact Us'>
                    <Button size='lg' className='hidden md:block text-white'>
                        Contact Us
                    </Button>
                </Link>

                {/* Mobile Menu Button */}
                <button
                    onClick={toggleMobileMenu}
                    className='md:hidden p-2 rounded-md hover:bg-accent/50 transition-colors'
                    aria-label='Toggle mobile menu'>
                    {isMobileMenuOpen ? (
                        <X className='w-6 h-6 text-foreground' />
                    ) : (
                        <Menu className='w-6 h-6 text-foreground' />
                    )}
                </button>
            </header>

            {/* Mobile Menu Overlay */}
            <button
                className={`md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-all duration-300 border-none outline-none ${
                    isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}
                onClick={closeMobileMenu}
                aria-label='Close mobile menu'
                disabled={!isMobileMenuOpen}
            />

            {/* Mobile Menu */}
            <nav
                className={`md:hidden fixed top-0 right-0 h-full w-80 max-w-[80vw] bg-background border-l shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
                    isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                }`}>
                <div className='flex flex-col p-6 space-y-4'>
                    <div className='flex justify-between items-center'>
                        <Link href='/' onClick={closeMobileMenu}>
                            <Image src='/logo.png' alt='Alvipicks logo' width={70} height={70} />
                        </Link>

                        <button
                            onClick={closeMobileMenu}
                            className='self-end p-2 rounded-md hover:bg-accent/50 transition-colors'
                            aria-label='Close mobile menu'>
                            <X className='w-6 h-6 text-foreground' />
                        </button>
                    </div>
                    {/* Close button */}

                    {/* Navigation Links */}
                    <div className='space-y-2 mt-8'>
                        <Link href='/#services' className={mobileLinkClasses} onClick={closeMobileMenu}>
                            Services
                        </Link>
                        <Link href='/#processes' className={mobileLinkClasses} onClick={closeMobileMenu}>
                            How It Works
                        </Link>
                        <Link href='/#testimonials' className={mobileLinkClasses} onClick={closeMobileMenu}>
                            Testimonials
                        </Link>
                    </div>

                    {/* Mobile Contact Button */}
                    <div className='pt-6 border-t border-border'>
                        <Link href='/#contact' aria-label='Contact Us'>
                            <Button className='w-full text-white' onClick={closeMobileMenu}>
                                Contact Us
                            </Button>
                        </Link>
                    </div>
                </div>
            </nav>
        </>
    );
}
