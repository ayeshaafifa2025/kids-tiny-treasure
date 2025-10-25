import React from 'react';
import Header from '../components/Header';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import NavBar from '../components/NavBar';
import LeftAside from '../components/LeftAside';
import RightAside from '../components/RightAside';
import Container from '../components/Container';

const HomeLayouts = () => {
    return (
        <Container>
            <div>
            <header>
                <nav>
                    <NavBar></NavBar>
                </nav>
                <Header></Header>
              
                
              
            </header>
            <main className='mx-auto my-3 *:border grid grid-cols-1 md:grid-cols-10 lg:grid-cols-15' >
                <aside className='col-span-1 md:col-span-3 lg:col-span-5  text-center sticky top-0  h-fit'>
                    <LeftAside></LeftAside>
                </aside>
                <section className='col-span-1 md:col-span-4 lg:col-span-5 text-center'>
                    <Outlet></Outlet>
                </section>
                
                <aside className='col-span-1 md:col-span-3 lg:col-span-5 text-center sticky top-0 h-fit'><RightAside></RightAside></aside>
                
            </main>
        <footer>
        <Footer></Footer>
        </footer>
        </div>

        </Container>
        
    );
};

export default HomeLayouts;