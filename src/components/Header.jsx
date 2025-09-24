// Header.jsx
import axios from "axios";
import { logout } from "../store/Slices/authSilce";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [data, setData] = useState({});

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const getProfile = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/auth/profile",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setData(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    getProfile();
  }, []);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      {/* Left: Title */}
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

      {/* Right: Avatar & Dropdown */}
      <div className="flex items-center gap-4 ">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <img
              src="public/pic.png"
              alt="User Avatar"
              className="w-12 h-12 rounded-full border-2 border-indigo-500 object-cover shadow-sm"
            />
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-60 bg-white shadow-xl border border-gray-200 p-3 mr-6">
            <DropdownMenuLabel className="text-gray-600 font-semibold text-sm capitalize">


              {data.role} Account

            </DropdownMenuLabel>

            <DropdownMenuSeparator className="my-2 border-gray-200" />

            <DropdownMenuItem
              className="hover:bg-indigo-50 rounded-md transition-colors duration-200"
              onClick={() => navigate("/profile")}
            >
              Profile
            </DropdownMenuItem>
            <DropdownMenuSeparator className="my-2 border-gray-200" />

            <DropdownMenuItem
              className="hover:bg-red-50 text-red-600 rounded-md font-semibold transition-colors duration-200"
              onClick={handleLogout}
            >
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

      </div>
    </header>
  );
};

export default Header;
