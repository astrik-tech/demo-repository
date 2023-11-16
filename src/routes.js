import React from "react";
import { Navigate } from "react-router-dom";

// LAYOUT
import MainLayout from "../src/layouts/MainLayout";

import DashboardPage from "./views/pages/application/Dashboard";
import ProjectsPage from "./views/pages/application/Projects";

// USER ROUTES
export const adminRoutes = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Navigate to="/" /> },
      {
        path: "/",
        element: <DashboardPage />,
      },
      {
        path: "/project",
        element: <ProjectsPage />,
      },
      { path: "*", element: <Navigate to="/dashboard" /> },
    ],
  },
];
