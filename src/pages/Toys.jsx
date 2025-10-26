import React, { Suspense } from 'react';
import Toy from './Toy';

const Toys = ({data}) => {

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mx-auto'>
            <Suspense fallback={<span>loading...</span>}>
                {
                    data.map(singleToy=><Toy key={singleToy.toyId} singleToy={singleToy}></Toy>)
                }
            </Suspense>
        </div>
    );
};

export default Toys;