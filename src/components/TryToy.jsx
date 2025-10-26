import React, { use } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';

const TryToy = () => {
    const {user} = use(AuthContext)

    const handleTryToy=(e) =>{
        e.preventDefault();

    toast("✅ You have successfully requested to try this toy!");

    }
    return (
        <div>
            <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6">
  <h3 className="text-xl font-bold mb-4">Try Now This Toy</h3>
  <form onSubmit={handleTryToy} className="space-y-4">
    <div>
      <label className="block text-gray-700 font-semibold mb-1">Name</label>
      <input 
        type="text" 
        name="name" 
        defaultValue={user?.displayName || ""} 
        placeholder="Enter your name"
        className="input input-bordered w-full"
        required
      />
    </div>
    <div>
      <label className="block text-gray-700 font-semibold mb-1">Email</label>
      <input 
        type="email" 
        name="email" 
        defaultValue={user?.email || ""} 
        placeholder="Enter your email"
        className="input input-bordered w-full"
        required
      />
    </div>
    <button type="submit" className="btn btn-primary w-full">
      Try Now
    </button>
  </form>
</div>

        </div>
    );
};

export default TryToy;