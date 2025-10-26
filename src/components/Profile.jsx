

import React, { use, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { updateProfile } from "firebase/auth";
import { toast } from "react-toastify";

const Profile = () => {
  const { user, setUser } = use(AuthContext);
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  // const [message, setMessage]= useState('')

  const handleUpdate = (e) => {
    e.preventDefault();

    // firebase updateProfile() function
    updateProfile(user, {
      displayName: name,
      photoURL: photoURL,
    })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photoURL }); // context update
        toast.success("✅ Profile updated successfully!");
      })
      .catch((error) => {
        console.log(error);
        toast.error("❌ Failed to update profile");
      });
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl font-bold mb-4">My Profile</h1>

          {user ? (
            <div className="card bg-base-100 p-6 shadow-xl w-full max-w-md">
              <img
                className="w-10 h-10 rounded-full mx-auto mb-4"
                src={user.photoURL}
                alt="User"
                title={user?.displayName || "Guest User"}
              />
              <h2 className="text-xl font-semibold">Name: {user.displayName}</h2>
              <h2 className="text-md text-gray-600">Email: {user.email}</h2>

              <form onSubmit={handleUpdate} className="mt-6 space-y-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter new name"
                  className="input input-bordered w-full"
                />
                <input
                  type="text"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  placeholder="Enter new photo URL"
                  className="input input-bordered w-full"
                />
                <button type="submit" className="btn btn-neutral w-full">
                  Save Changes
                </button>
              </form>

              {/* {message && (
                <p className="text-center mt-3 text-green-600 font-semibold">
                  {message}
                </p>
              )} */}
            </div>
          ) : (
            <p className="text-center text-xl">No user logged in yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
