import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import userImg from '../assets/user 1.png'
import Loading from '../pages/Loading';
import { toast } from 'react-toastify';



const NavBar = () => {
    const {user,loading,logOut}= use(AuthContext);
    const handleLogOut = () => {
    // console.log("user trying to LogOut");
    logOut()
      .then(() => {
        toast("You Logged Out successfully");
      })
      .catch((error) => {
        // console.log(error);
      });
  };
    return (

   <nav className='flex flex-col md:flex-row justify-between items-center px-4 py-4 bg-gradient-to-r from-purple-500 to-pink-400 shadow-md'>
   {loading ? (
        <div className='w-full flex justify-center'>
          <Loading></Loading>
          </div>
      ) : (
                <>
         <div className='mb-2 md:mb-0'>
                        <h2 className='text-2xl font-extrabold text-white tracking-wide'>
                            {user ? user.email : "Tiny treasure"}
                        </h2>
                    </div>
                    <div className='nav flex flex-col md:flex-row gap-2 md:gap-5 mb-2 md:mb-0 items-center'>
                        <NavLink className='nav-link' to={"/"}>Home</NavLink>
                        <NavLink className='nav-link' to={'/person/profile'}>My Profile</NavLink>
                    </div>
                    <div className='flex gap-2  items-center'>
                        <img
                            className='w-12 rounded-full'
                            src={user ? user.photoURL : userImg}
                            alt="User"
                            title={user?.displayName || "Guest User"}
                        />
                        {user ? (
                            <button onClick={handleLogOut} className="btn btn-primary px-10">
                                LogOut
                            </button>
                        ) : (
                            <Link to="/auth/login" className="btn btn-primary px-10">
                                Login
                            </Link>
                        )}
                    </div>
                </>
            )}
        </nav>
    );
};

export default NavBar;