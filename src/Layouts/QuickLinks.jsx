import React from 'react';
import NavBar from '../components/NavBar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet';
import Container from '../components/Container';

const QuickLinks = () => {
    return (
        <Container>
              <div>
            <Helmet>
                <title>Info Pages - Tiny Treasure</title>
            </Helmet>
            <NavBar></NavBar>
            <main>
                <Outlet></Outlet>

            </main>
            
            <Footer></Footer>
        </div>

        </Container>
      
    );
};

export default QuickLinks;