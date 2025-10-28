import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("token");
if (!token) return <Navigate to="/" />;

let userRoles = [];
try {
  const payload = JSON.parse(atob(token.split(".")[1]));
  userRoles = payload.roles || [];
} catch (err) {
  return <Navigate to="/" />;
}

const isAllowed = allowedRoles.some(role => userRoles.includes(role));
if (!isAllowed) return <Navigate to="/" />;


  return children;
};

export default PrivateRoute;
