import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

import PageTransition from '../common/PageTransition';

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow pt-20">
                {/* Note: ideally AnimatePresence should be at Route level, but a simple mount transition works well for now and is safer/faster */}
                <PageTransition>
                    {children}
                </PageTransition>
            </main>
            <Footer />
            {/* Floating WhatsApp Button */}

        </div>
    );
};

export default Layout;
