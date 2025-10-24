import React from 'react';
import Header from '../components/Header';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';

const HomeLayouts = () => {
    return (
        <div>
            <header>
                <Header></Header>
              
            </header>
            <main>
                <section></section>
                <Outlet></Outlet>
                <section></section>
                <section></section>
            </main>
        <footer>
        <Footer></Footer>
        </footer>
        </div>
    );
};

export default HomeLayouts;