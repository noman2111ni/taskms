import axios from "axios";
import React, { useEffect, useState } from "react";

const ProfilePage = () => {
    let images = "public/pic.png"
    const [profile, setProfile] = useState('')

    const fetchProfeileData = async () => {
        try {
            let token = localStorage.getItem("token")
            const res = await axios.get("http://localhost:5000/api/auth/profile", {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            })

            const data = res.data
            console.log(data);
            
            setProfile(data)

        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchProfeileData()
    }, [])


    return (
        <div>
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <h1 className="text-3xl font-bold text-gray-800 mb-6">My Profile</h1>

                {/* Profile Card */}
                <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col md:flex-row items-center md:items-start gap-6">
                    {/* Avatar */}
                    <img
                        src={images}
                        alt="Profile"
                        className="w-32 h-32 rounded-full border-2 border-indigo-500 object-cover"
                    />

                    {/* profile Info */}
                    <div className="flex-1">
                        <h2 className="text-2xl font-semibold text-gray-800">{profile.name}</h2>
                        <p className="text-gray-500 mt-1">{profile.email}</p>
                        <span className=" capitalize inline-block mt-2 px-3 py-1 text-lg font-medium text-indigo-700 bg-indigo-100 rounded-full">
                            {profile.role}
                        </span>

                        {/* Action Buttons */}
                        <div className="mt-4 flex gap-3">
                            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                                Edit Profile
                            </button>
                            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
                                Change Password
                            </button>
                        </div>
                    </div>
                </div>

                {/* Additional Sections (Optional) */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white shadow rounded-xl p-4">
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">Account Info</h3>
                        <p className="text-gray-500">You can manage your personal information here.</p>
                    </div>
                    <div className="bg-white shadow rounded-xl p-4">
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">Security</h3>
                        <p className="text-gray-500">Change your password or enable 2FA for better security.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
