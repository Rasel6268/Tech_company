import Footer from '@/components/Footer';
import Navbar from '@/components/UserLayout/Navbar';

import React from 'react';

const ClientLayout = ({children}) => {
    return (
        <div>
           <Navbar/>
            {children}
            <Footer/>
        </div>
    );
};

export default ClientLayout;