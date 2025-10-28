import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import {jwtDecode} from "jwt-decode"; // ✅ use default import
import { RoleContext } from "./RoleContext";
import { FiBell } from "react-icons/fi";

function Navbar() {
  const [user, setUser] = useState({});
  const [open, setOpen] = useState(false);
  const { activeRole, switchRole } = useContext(RoleContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const dropdownRef = useRef(null);

 
  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (token) {
  //     try {
  //       const decoded = jwtDecode(token);
  //       setUser({
  //         memberId: decoded.member_id,
  //         roles: decoded.roles || [],
  //       });

  //       // Ensure activeRole is valid
  //       const storedRole = localStorage.getItem("role");
  //       if (!storedRole || !decoded.roles.includes(storedRole)) {
  //         const defaultRole = decoded.roles?.[0] || "";
  //         switchRole(defaultRole);
  //       }
  //     } catch (err) {
  //       console.error("Invalid token", err);
  //     }
  //   }
  // }, []);
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, setOpen]);


useEffect(() => {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const decoded = jwtDecode(token);
      console.log("Decoded roles:", decoded.roles);
      setUser({
        memberId: decoded.member_id,
        roles: decoded.roles || [], 
      });

      // Use stored role if valid
      const storedRole = localStorage.getItem("role");
      console.log("Stored role:", storedRole);
      if (storedRole && decoded.roles.includes(storedRole)) {
        switchRole(storedRole); // ✅ keep selected role
      } else {
        const defaultRole = decoded.roles?.[0] || "";
        switchRole(defaultRole);
        localStorage.setItem("role", defaultRole);
      }
    } catch (err) {
      console.error("Invalid token", err);
    }
  }
}, []);


  const defaultRouteByRole = {
  admin: "/admin/dashboard",
  member: "/admin/dashmember",
  sundaysclscretary:"/admin/dashsundayschool",
  pastorprimary: "/admin/pastordashboard",
  couplesecretary:"/admin/couplelist",
  treasurer:"/admin/treasurerdash",
  accountant:"/admin/accountantdash",
  secretary:"/admin/secretarydash",
  sundaysclaccountant:"/admin/dashsundayschool",
  endeavoursclscretary: "/admin/dashendschool",
  endeavourclaccountant:"/admin/dashendschool",
  youthsecretary:"/admin/youthlist",
  youthaccountant:"/admin/youthlist",
  mensecretary:"/admin/menfellowmembers",
  menaccountant:"/admin/menfellowmembers",
  womensecretary:"/admin/womenfellowmembers",
  womenaccountant:"/admin/womenfellowmembers",
  coupleaccountant:"/admin/couplelist",
  endeavourteacher:"/admin/endeavourteacherdashboard",
  churchofficeworker:"/admin/churchofficeworkerdash",
  sundaysclteacher: "/admin/sundayschoolteacherdashboard",
  choirsecretary:"/admin/choirlist",
  choiraccountant:"/admin/choirlist",
  cemeterymanager:"/admin/addcemeteryplots",
};



  const handleRoleChange = (role) => {
    
  switchRole(role);
  console.log("Switching role to:", role);
  localStorage.setItem("role", role);
  console.log("Navigate to:", defaultRouteByRole[role]);
  navigate(defaultRouteByRole[role] || "/"); 
  
  setOpen(false);
};


  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-white border shadow-sm">
      <div className="flex items-center justify-between w-[98%] p-3">
        {/* Left side brand */}
        <Link to="/admin/dashboard">
          <h1 className="text-2xl font-semibold text-lavender--600">
            PRODUCT BY SPANGLES
          </h1>
        </Link>

        {/* Right side user info */}
        <div className="relative flex items-center space-x-3">
          {/* Profile button */}
          <FiBell className="w-6 h-6 text-gray-700 cursor-pointer transition-colors duration-200 hover:text-lavender--600" />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex items-center space-x-2 focus:outline-none"
          >
            <FaUserCircle className="w-9 h-9 text-lavender--600" />
            <div className="hidden sm:flex flex-col items-start text-left">
              <span className="text-sm font-medium text-gray-900">
                {user?.memberId || "Guest"}
              </span>
              <span className="text-xs text-gray-500">
                {activeRole || "No Role"}
              </span>
            </div>
          </button>

          {/* Dropdown */}
          {open && (
            <div ref={dropdownRef} className="absolute right-0 top-12 w-56 bg-white rounded-lg shadow-lg border z-50 max-h-[400px] overflow-y-auto">
              {/* Top user info */}
              <div className="px-4 py-3 border-b">
                <span className="block text-sm font-medium text-gray-900">
                  {user?.memberId || "Guest"}
                </span>
                <span className="block text-xs text-gray-500">
                  {activeRole || "No Role"}
                </span>
              </div>

              {/* Role switcher */}
              <div className="py-2">
                {user?.roles?.map((role, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleRoleChange(role)}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                      activeRole === role
                        ? "text-lavender--600 font-semibold"
                        : "text-gray-700"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>

              {/* Logout */}
              <div className="border-t">
                <button
                  onClick={() => setShowLogoutModal(true)}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                >
                  Logout 
                </button>
              </div>
            </div>
          )}
        </div>
        {showLogoutModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full">
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50"></div>
    <div className="relative w-full max-w-md max-h-full p-4 z-50">
      <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
        <button
          type="button"
          onClick={() => setShowLogoutModal(false)}
          className="absolute top-3 end-2.5 text-[#DB7B7B] bg-transparent hover:bg-gray-200 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
        >
          <svg
            className="w-3 h-3"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
            />
          </svg>
        </button>

        <div className="p-4 text-center md:p-5">
          <svg
            className="w-12 h-12 mx-auto mb-4 text-[#DB7B7B] dark:text-gray-200"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 20 20"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 11V6m0 8h.01M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>

          <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
            Are you sure you want to Log Out?
          </h3>

          <button
            onClick={() => setShowLogoutModal(false)}
            className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:text-red-600 hover:border-red-600 hover:bg-red-50"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              localStorage.clear();
              navigate("/login");
            }}
            className="text-white ms-3 bg-lavender--600 hover:bg-lavender--800 font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5"
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  </div>
)}

      </div>
    </nav>
  );
}

export default Navbar;
