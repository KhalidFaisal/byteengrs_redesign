import React from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Services from '../components/sections/Services';
import Portfolio from '../components/sections/Portfolio';
import Clients from '../components/sections/Clients';
import Contact from '../components/sections/Contact';

const Home = () => {
    return (
        <div className="bg-white dark:bg-primary text-gray-900 dark:text-white transition-colors duration-300">
            <Hero />
            <About />
            <Services />
            <Portfolio />
            <Clients />
            <Contact />
        </div>
    );
};

export default Home;
