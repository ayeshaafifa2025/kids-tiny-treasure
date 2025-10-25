import React, { useEffect } from 'react';
import { useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import ToyDetailsCard from './ToyDetailsCard';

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
        <div>
            <ToyDetailsCard findToy={findToy} ></ToyDetailsCard>
            
        </div>
    );
};

export default ToyDetails;