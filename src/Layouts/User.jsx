import React, { use } from 'react';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import { AuthContext } from '../provider/AuthProvider';
import { Outlet } from 'react-router';
import { Helmet } from 'react-helmet';
import Container from '../components/Container';

const User = () => {
    const {user} = use(AuthContext);
    
    return (
        <>
        <Container>
            <div>
<Helmet>
                <title>Protected User Profile - Tiny Treasure</title>
            </Helmet>
            <NavBar></NavBar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>

        </Container>
        
            
            
        </>
    );
};

export default User;