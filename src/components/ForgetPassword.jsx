import { sendPasswordResetEmail } from 'firebase/auth';
import React, { useEffect } from 'react';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { auth } from '../firebase/firebase.config';
import { Helmet } from 'react-helmet';

const ForgetPassword = () => {
    const location= useLocation();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    useEffect(()=>{
        if(location.state && location.state.email){
            setEmail(location.state.email);
        }

    },[location.state])

    const handleResetPassword = (e)=>{
        e.preventDefault();

    if (!email) {
      toast.error("Please enter your email address!");
      return;
    }

    sendPasswordResetEmail(auth, email)
      .then(() => {
        toast.success("Password reset email sent! Check your Gmail.");
        
        window.location.href = "https://mail.google.com";
      })
      .catch((error) => {
        // console.error(error);
        toast.error(error.message);
      });
    };
    return (
      <div>
          <Helmet>
            <title>Forgot PassWORD pAGE - Tiny Treasure</title>


        </Helmet>

        <div>
             <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl font-bold mb-2">Forgot your password?</h1>
          <p className="text-sm text-gray-600 mb-4">
            Enter your email to reset your password.
          </p>
        </div>

        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleResetPassword}>
              <fieldset className="fieldset">
                
                <label className="label">Email</label>
      <input
      type="email"
           name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  placeholder="Enter your email"
                  required
                />

                
                <button type="submit" className="btn btn-neutral mt-4 w-full">
                  Reset Password
                </button>
                <p className="text-center mt-3">
                  <button
                    type="button"
                    className="link text-secondary"
                    onClick={() => navigate('/auth/login')}
                  >
                    Back to Login
                  </button>
                </p>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
        </div>
        
      </div>
    );
};

export default ForgetPassword;