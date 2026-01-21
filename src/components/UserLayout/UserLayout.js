import React from 'react';
import Footer from '../Footer';
import Navbar from './Navbar';

const UserLayout = ({children}) => {
    return (
        <div>
            <Navbar/>
            {children}
            <Footer></Footer>
        </div>
    );
};

export default UserLayout;