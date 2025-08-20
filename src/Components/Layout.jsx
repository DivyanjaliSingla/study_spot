import React from "react";

import { Outlet } from "react-router-dom";
import Navbar from "./Pages/Navbar";

function Layout() {
  return (
    <>
      <Navbar/>
      <main>
        <Outlet /> 
      </main>
    </>
  );
}

export default Layout;
