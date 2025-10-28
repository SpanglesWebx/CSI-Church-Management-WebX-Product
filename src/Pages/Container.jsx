import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";
import { RoleProvider } from "../Components/RoleContext";

function Container() {
  return (
    <RoleProvider>
      <Navbar />
      <section className="flex">
        <Sidebar />
        <section className="w-full max-h-[90vh] overflow-y-auto bg-slate-50 p-5">
          <Outlet />
        </section>
      </section>
    </RoleProvider>
  );
}

export default Container;
