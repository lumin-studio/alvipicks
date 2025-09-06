import HeroSection from './_sections/Hero';
import Services from './_sections/Services';
import WhyUs from './_sections/WhyUs';
import Processes from './_sections/Processes';
import Testimonials from './_sections/Testimonials';
import { ContactForm } from './_sections/Contact';

export default function Home() {
    return (
        <>
            <HeroSection />
            <WhyUs />
            <Services />
            <Processes />
            <Testimonials />
            <ContactForm />
        </>
    );
}
