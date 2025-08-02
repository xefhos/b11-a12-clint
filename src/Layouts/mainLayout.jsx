import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../Shareed/Navbar';
import Footer from '../Shareed/Footer';

const MainLayout = () => {
    const { pathname } = useLocation();

    // Check if we're on an auth page
    const isAuthPage = pathname === '/auth/login' || pathname === '/auth/register';

    return (
        <div className="min-h-screen bg-[#FBF5DD] text-[#16404D]">
            {!isAuthPage && <Navbar />}

            <main className={isAuthPage ? "flex justify-center items-center min-h-screen" : "min-h-[80vh] px-4 pt-24 pb-8"}>

                <Outlet />
            </main>

            {!isAuthPage && <Footer />}
        </div>
    );
};

export default MainLayout;
