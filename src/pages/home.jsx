import React from 'react';
import Banner from './home/Banner';
import PetCategories from './home/PetCategories';
import CallToAction from './home/CallToAction';
import AboutUs from './home/AboutUs';
import WhyAdopt from './home/WhyAdopt';          // new import
import PrepareForPet from './home/PrepareForPet'; // new import

const home = () => {
    return (
        <div>
            <Banner />
            <PetCategories />
            <CallToAction />
            <AboutUs />
            <WhyAdopt />          {/* new section */}
            <PrepareForPet />     {/* new section */}
        </div>
    );
};

export default home;
