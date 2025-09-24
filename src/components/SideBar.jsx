// Sidebar.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, Home, CheckSquare, User, Settings } from "lucide-react";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { name: "Dashboard", to: "/dashboard", icon: <Home className="w-5 h-5" /> },
    { name: "Tasks", to: "/tasks", icon: <CheckSquare className="w-5 h-5" /> },
    { name: "Profile", to: "/profile", icon: <User className="w-5 h-5" /> },
    { name: "Settings", to: "/settings", icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <aside
      className={`h-screen bg-white border-r shadow-lg flex flex-col transition-all duration-300  ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Header & Collapse Button */}
      <div className="flex items-center justify-between p-4 border-b ">
        {!collapsed && (
          <h2 className="text-xl font-bold text-gray-800">Task MS</h2>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded hover:bg-gray-200 transition"
        >
          <Menu className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col mt-4 gap-1 px-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-md font-medium transition-colors duration-200 ${
                isActive
                  ? "bg-indigo-100 text-indigo-700"
                  : "text-gray-700 hover:bg-gray-100"
              } relative`
            }
          >
            {/* Icon */}
            <span>{item.icon}</span>

            {/* Text (hidden when collapsed) */}
            {!collapsed && <span>{item.name}</span>}

            {/* Tooltip when collapsed */}
            {collapsed && (
              <span className="absolute left-full ml-2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                {item.name}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
