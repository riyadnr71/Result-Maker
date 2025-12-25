import React from 'react';
import WelcomeHero from '../components/WelcomeHero';
import About from '../components/About';

const Homelayout = () => {
    return (
        <div>
           <WelcomeHero></WelcomeHero>
           <About></About>
        </div>
    );
};

export default Homelayout;