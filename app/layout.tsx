import type { Metadata } from 'next';
import { Lato } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toaster } from 'sonner';

const lato = Lato({
    variable: '--font-lato',
    subsets: ['latin'],
    weight: ['300', '400', '700', '900'],
});

export const metadata: Metadata = {
    title: 'Alvipicks',
    description:
        'Reliable shipping solutions, comprehensive logistics management, our team is here to help you find the perfect solution.',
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
            </body>
        </html>
    );
}
