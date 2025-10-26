import React from 'react';
import NavBar from '../components/NavBar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import Container from '../components/Container';
import { Helmet } from 'react-helmet';


const AuthLayout = () => {
    return (
        <Container>

            <Helmet>
                <title>Authentication Page - Tiny Treasure</title>
                
            </Helmet>
             <div>
            <header>
                <NavBar></NavBar>
            </header>
            <main>
                <Outlet></Outlet>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
            
        </div>
        </Container>
        
       
    );
};

export default AuthLayout;