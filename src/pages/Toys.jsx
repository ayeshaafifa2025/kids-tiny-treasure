import React, { Suspense } from 'react';
import Toy from './Toy';

const Toys = ({data}) => {

    return (
        <div className='w-full'>
            <Suspense fallback={<span>loading...</span>}>
                {
                    data.map(singleToy=><Toy key={singleToy.toyId} singleToy={singleToy}></Toy>)
                }
            </Suspense>
        </div>
    );
};

export default Toys;