import React from 'react';

const Footer = () => {
    return (
        <div>
            <div className='flex justify-between items-center'> 
                <div> Privacy and Policy </div>
                <div> Our terms and conditions </div>
                <div>
                    <p>facebook</p>
                    <p>instagram</p>
                    <p>x</p>
                    <p>youtube</p>
                </div>
            </div>
            <div className='border-t-2 bg-gray-700'>
                @copyright reserved
            </div>
        </div>
    );
};

export default Footer;