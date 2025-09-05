import { Button } from '@/components/ui/button';

export default function HeroSection() {
    return (
        <section className='flex flex-col gap-7 h-screen mt-5 max-h-[500px] md:max-h-[800px] rounded-2xl justify-center items-center bg-hero text-white text-center p-4'>
            <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold'>Transport, Clearance & Logistics</h1>
            <p className='text-[14px] sm:text-xl'>Anything you need, Anything you don&apos;t</p>
            <Button className='text-md hover:bg-primary hover:scale-110 transition-transform duration-200' size='lg'>
                Get Started
            </Button>
        </section>
    );
}
