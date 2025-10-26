import React from 'react';

import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import NavBar from '../components/NavBar';

import Container from '../components/Container';
import Feature from '../components/Feature';
import Offers from '../components/Offers';
import Slider from '../components/Slider';


const HomeLayouts = () => {
    return (
        <Container>

            


            <div>
            <header>
                <nav>
                    <NavBar></NavBar>
                </nav>
            </header>
            <main className='mx-auto my-3' >
                <section className='banner-slider'>
                    <Slider></Slider>

                </section>
                
                <section className=''>
                    <Outlet></Outlet>
                </section>
                <section>
                    <Feature></Feature>

                </section>
                <section>
                    <Offers></Offers>

                </section>

                
                
                
            </main>
        <footer>
        <Footer></Footer>
        </footer>
        </div>

        </Container>
        
    );
};

export default HomeLayouts;