import React, { useEffect } from 'react';
import { useState } from 'react';
import { Outlet, useLoaderData, useParams } from 'react-router';
import ToyDetailsCard from './ToyDetailsCard';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import TryToy from '../components/TryToy';
import { Helmet } from 'react-helmet';
import Container from '../components/Container';

const ToyDetails = () => {
    const data= useLoaderData();
    const{toyId} = useParams();
    const [findToy , setFindToy] = useState({});
    // console.log(data, toyId);
    useEffect(()=>{
        const toyDetails = data.find((toy)=> toy.toyId== toyId);
        setFindToy(toyDetails);


    },[data, toyId])
    return (
        <Container>
            <div>

            <header>
                <NavBar></NavBar>
            </header>
            <Helmet>
                <title>Toy Details Page-Tiny Treasure</title>
            </Helmet>
            <main>
                
                     <ToyDetailsCard findToy={findToy} ></ToyDetailsCard>
                     <TryToy></TryToy>

                
            </main>
           
            <footer>
                <Footer></Footer>
            </footer>
            
        </div>

        </Container>
        
    );
};

export default ToyDetails;