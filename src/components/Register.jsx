import React, { use } from 'react';
import { AuthContext } from '../provider/AuthProvider';

const Register = () => {
    const{createUser} = use(AuthContext);
    const handleRegister=(e)=>{
        e.preventDefault();
        console.log(e.target);
        const form= e.target;
        const email = form.email.value;
        const password = form.password.value;
        console.log(email, password);
        createUser(email,password)
        .then((result) => {
    
    const user = result.user;
    console.log(user);
    
  })
  .catch((error) => {
    // const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage);
    // ..
  });

        

    }
    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Register now!</h1>
      
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleRegister} >
            <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" required name="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" required name="password" className="input" placeholder="Password" />
   
          <button type='submit' className="btn btn-neutral mt-4">Register</button>
        </fieldset>
        </form>
      </div>
    </div>
  </div>
</div>
        </div>
    );
};

export default Register;