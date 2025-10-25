import React from 'react';
import { NavLink } from 'react-router';
// import navPhoto from '../assets/logo.jpg'

const NavBar = () => {
    return (
        <div className='flex justify-between items-center'>
            <div>
                {/* <img src={navPhoto} className='max-width-[20px] max-height-[20px] rounded-full' alt="" /> */}
                <h2>Tiny Treasure <br />-Discover joyful toys for kids
</h2>

</div>
            <div className='nav flex gap-5'>
                <NavLink to={"/"}>Home</NavLink>
                <NavLink to={"/about"}>About</NavLink>
                <NavLink to={"/career"}>Career</NavLink>
            </div>
            <div className='btn btn-secondary'>Sign in</div>
        </div>
    );
};

export default NavBar;