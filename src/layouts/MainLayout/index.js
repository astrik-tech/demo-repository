import React from "react";
import { Outlet } from "react-router-dom";

import { ToastContainer } from "react-toastify";

import TopBar from "./TopBar";

const DashboardLayout = () => {
  return (
    <>
      <div>
        <ToastContainer style={{ padding: "5px" }} limit={1} />
        <TopBar />

        <div className="layout-wrapper">
          <div className="">
            <div className="">
              rtr
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;
