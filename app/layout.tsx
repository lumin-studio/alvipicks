import type { Metadata } from 'next';
import { Lato } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const lato = Lato({
    variable: '--font-lato',
    subsets: ['latin'],
    weight: ['300', '400', '700', '900'],
});

export const metadata: Metadata = {
    title: 'Alvipicks',
    description: 'Alvipicks',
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
                {children}
            </body>
        </html>
    );
}
