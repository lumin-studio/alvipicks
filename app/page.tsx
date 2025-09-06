import HeroSection from './_sections/Hero';
import Services from './_sections/Services';
import WhyUs from './_sections/WhyUs';
import Processes from './_sections/Processes';
import Testimonials from './_sections/Testimonials';

export default function Home() {
    return (
        <>
            <HeroSection />
            <WhyUs />
            <Services />
            <Processes />
            <Testimonials />
        </>
    );
}
