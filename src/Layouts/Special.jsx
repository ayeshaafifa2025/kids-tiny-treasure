import React from 'react';
import NavBar from '../components/NavBar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet';
import Container from '../components/Container';

const Special = () => {
    return (
        <Container>
 <div>
            <Helmet>
                <title>Coupon Page- Tiny Treasure</title>
            </Helmet>
            <NavBar></NavBar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
        </Container>
       
    );
};

export default Special;