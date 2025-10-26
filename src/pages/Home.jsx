import React from 'react';
import { useLoaderData } from 'react-router';
import Toys from './Toys';
import { Helmet } from 'react-helmet';

const Home = () => {
    const data= useLoaderData();
    console.log(data);
    return (
        <>
            <Helmet>
        <title>Home Page - Tiny Treasure</title>
      </Helmet>
            
            <Toys data={data}></Toys>
        </>
    );
};

export default Home;