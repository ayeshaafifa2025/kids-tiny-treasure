import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import userImg from '../assets/user 1.png'

const NavBar = () => {
    const {user,logOut}= use(AuthContext);
    const handleLogOut = () => {
    console.log("user trying to LogOut");
    logOut()
      .then(() => {
        alert("You Logged Out successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };
    return (
        <div className='flex justify-between items-center'>
            <div>
                {/* <img src={navPhoto} className='max-width-[20px] max-height-[20px] rounded-full' alt="" /> */}
                <h2>{user && user.email}
</h2>

</div>
            <div className='nav flex gap-5'>
                <NavLink to={"/"}>Home</NavLink>
                <NavLink to={"/about"}>About</NavLink>
                <NavLink to={"/career"}>Career</NavLink>
            </div>
            <div className='flex gap-2 justify-between items-center'>
                <img src={userImg} alt="" />
      {user ? (
          <button onClick={handleLogOut} className="btn btn-primary px-10 ">
            LogOut
          </button>
        ) : (
          <Link to="/auth/login" className="btn btn-primary px-10 ">
            Login
          </Link>
        )}
            </div>
             
        </div>
    );
};

export default NavBar;