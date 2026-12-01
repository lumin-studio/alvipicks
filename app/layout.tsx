import type { Metadata, Viewport } from 'next';
import { Lato } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toaster } from 'sonner';
import Image from 'next/image';

const lato = Lato({
    variable: '--font-lato',
    subsets: ['latin'],
    weight: ['300', '400', '700', '900'],
});

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
};

export const metadata: Metadata = {
    metadataBase: new URL('https://www.alvipicks.com'),
    title: 'Alvipicks | Expert in Item Transportation & Logistics',
    description:
        'Leading logistics provider in Ireland. Fast, reliable logistics solutions with local expertise and global reach. Get your quote today.',
    keywords: [
        'logistics',
        'transport',
        'transportation',
        'item transportation',
        'vehicle transportation',
        'logistics services',
        'logistics company',
        'logistics provider',
        'logistics solutions',
        'logistics management',
        'logistics company in dublin',
        'logistics company in ireland',
        'pallet distribution',
        'man with a van',
    ],
    robots: 'index, follow',
    openGraph: {
        title: 'Alvipicks | Expert in Item Transportation & Logistics',
        siteName: 'Alvipicks',
        description:
            'Leading logistics provider in Ireland. Fast, reliable logistics solutions with local expertise and global reach. Get your quote today.',
        images: {
            url: '/opengraph.jpg',
            width: 1200,
            height: 661,
            alt: 'Alvipicks - Expert in Item Transportation & Logistics',
        },
        url: 'https://www.alvipicks.com',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Alvipicks | Expert in Item Transportation & Logistics',
        description:
            'Leading logistics provider in Ireland. Fast, reliable logistics solutions with local expertise and global reach. Get your quote today.',
        images: '/opengraph.jpg',
    },
    icons: {
        icon: [
            { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
            { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        ],
        apple: '/apple-touch-icon.png',
        shortcut: '/favicon.ico',
    },
    alternates: {
        canonical: 'https://www.alvipicks.com',
    },
    appleWebApp: {
        title: 'Alvipicks | Expert in Item Transportation & Logistics',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang='en'>
            <body className={`${lato.variable} antialiased`}>
                <Navbar />
                <main className='max-w-7xl mx-auto w-full flex flex-col gap-10 md:gap-[120px] px-6'>{children}</main>
                <Footer />
                <Toaster position='top-right' richColors />
                <a
                    href='https://wa.me/message/TICAF322NACOA1'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='block fixed bottom-7 right-7 z-50'>
                    <Image src='/icons/whatsapp.svg' alt='whatsapp' width={64} height={64} />
                </a>
            </body>
        </html>
    );
}
