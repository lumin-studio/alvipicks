import HeroSection from './_sections/Hero';
import Services from './_sections/Services';
import WhyUs from './_sections/WhyUs';
import Processes from './_sections/Processes';

export default function Home() {
    return (
        <>
            <HeroSection />
            <WhyUs />
            <Services />
            <Processes />
        </>
    );
}
