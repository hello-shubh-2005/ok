import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Stats from '../components/Stats';
import HowItWorks from '../components/HowItWorks';
import DashboardPreview from '../components/DashboardPreview';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import ChatbotSection from '../components/ChatbotSection';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-[#f8fafc] dark:bg-[#000c14] text-dark-900 dark:text-white transition-colors duration-500 overflow-x-hidden">
            <Navbar />
            <Hero />
            <Stats />
            <Features />
            <HowItWorks />
            <DashboardPreview />
            <Testimonials />
            <FAQ />
            <ChatbotSection />
            <CTA />
            <Footer />
        </div>
    );
};

export default LandingPage;
