import Link from 'next/link';
import type { Viewport, Metadata } from 'next';

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
};

export const metadata: Metadata = {
    metadataBase: new URL('https://alvipicks.com/404'),
    title: '404 - Page Not Found | Alvipicks',
    description: 'The page you are looking for does not exist.',
};

export default function Custom404() {
    return (
        <div className='flex flex-col items-center justify-center h-screen gap-3'>
            <h1 className='text-4xl font-bold'>404 - Page Not Found</h1>
            <p className='text-lg'>The page you are looking for does not exist.</p>
            <Link href='/' className='text-blue-500'>
                Go back to the home page
            </Link>
        </div>
    );
}
