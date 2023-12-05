import React, { useState } from "react";
import Box from "@mui/material/Box";
import Hidden from "@mui/material/Hidden";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import star from "../../assets/images/star.svg";
import HomeIcon from "@mui/icons-material/Home";
import ProjectIcon from "@mui/icons-material/Science";
import InfoIcon from "@mui/icons-material/Info";
import { ListItemIcon } from "@mui/material";

const TopBar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isHomeRoute =
    location.pathname === "" ||
    location.pathname === "/" ||
    location.pathname === "/home";
  const isAboutRoute = location.pathname === "/about";
  const isProjectsRoute = location.pathname === "/project";
  const isContactRoute = location.pathname === "/contact";

  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleDrawerOpen = () => {
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
  };

  return (
    <>
      <Hidden smDown>
        <Box
          className={`main-header-container header-font ${
            isContactRoute
              ? "contact-header-container"
              : isAboutRoute
              ? "about-header-container"
              : isProjectsRoute
              ? "project-header-container"
              : ""
          }`}
        >
          <Box className="main-header-row">
            <Box className="header-logo heading-public-text">ASTRIK</Box>
            <Box className="header-center-container">
              <NavLink to={"/home"} activeClassName="active-link">
                <Box
                  className={`heading-sans-text ${
                    isHomeRoute ? "active-link" : ""
                  }`}
                >
                  HOME
                </Box>
              </NavLink>
              <NavLink to={"/project"} activeClassName="active-link">
                <Box
                  className={`heading-sans-text ${
                    isProjectsRoute ? "active-link" : ""
                  }`}
                >
                  PROJECTS
                </Box>
              </NavLink>
              <NavLink to={"/about"} activeClassName="active-link">
                <Box
                  className={`heading-sans-text ${
                    isAboutRoute ? "active-link" : ""
                  }`}
                >
                  ABOUT US
                </Box>
              </NavLink>
            </Box>
            <Box
              className="header-right-container"
              onClick={() => navigate("/contact")}
            >
              Get in Touch !
            </Box>
          </Box>
        </Box>
      </Hidden>
      <Hidden smUp>
        <Box
          className={`main-header-container responsive-header ${
            isContactRoute
              ? "contact-header-container"
              : isAboutRoute
              ? "about-header-container"
              : isProjectsRoute
              ? "project-header-container"
              : ""
          }`}
        >
          <Box className="header-logo">
            <img className="home-img" src={star} alt="" />
          </Box>
          <Box className="header-logo">ASTRIK</Box>
          <IconButton id="account-menu-list" onClick={handleDrawerOpen}>
            <MenuIcon />
          </IconButton>

          <Drawer
            className="drawer-main-sec"
            anchor="left"
            open={drawerOpen}
            onClose={handleDrawerClose}
          >
            <List>
              <ListItem onClick={handleDrawerClose}>
                <NavLink to={"/home"} activeClassName="active-link">
                  <ListItemIcon>
                    <HomeIcon className="drawer-icon" />
                  </ListItemIcon>
                  <ListItemText
                    className={`heading-sans-text ${
                      isHomeRoute ? "active-link" : ""
                    }`}
                    primary="HOME"
                  />
                </NavLink>
              </ListItem>
              <ListItem onClick={handleDrawerClose}>
                <NavLink to={"/project"} activeClassName="active-link">
                  <ListItemIcon>
                    <ProjectIcon className="drawer-icon" />
                  </ListItemIcon>
                  <ListItemText
                    className={`heading-sans-text ${
                      isProjectsRoute ? "active-link" : ""
                    }`}
                    primary="PROJECTS"
                  />
                </NavLink>
              </ListItem>
              <ListItem onClick={handleDrawerClose}>
                <NavLink to={"/about"} activeClassName="active-link">
                  <ListItemIcon>
                    <InfoIcon className="drawer-icon" />
                  </ListItemIcon>
                  <ListItemText
                    className={`heading-sans-text ${
                      isAboutRoute ? "active-link" : ""
                    }`}
                    primary="ABOUT US"
                  />
                </NavLink>
              </ListItem>
            </List>
          </Drawer>
        </Box>
      </Hidden>
    </>
  );
};

export default TopBar;

// import React, { useState } from "react";
// import Box from "@mui/material/Box";
// import Hidden from "@mui/material/Hidden";
// import IconButton from "@mui/material/IconButton";
// import MenuIcon from "@mui/icons-material/Menu";
// import Drawer from "@mui/material/Drawer";
// import List from "@mui/material/List";
// import ListItem from "@mui/material/ListItem";
// import ListItemText from "@mui/material/ListItemText";
// import { Link } from "react-router-dom";

// const TopBar = () => {
//   const [drawerOpen, setDrawerOpen] = useState(false);

//   const handleDrawerOpen = () => {
//     setDrawerOpen(true);
//   };

//   const handleDrawerClose = () => {
//     setDrawerOpen(false);
//   };

//   return (
//     <>
//       <Hidden smDown>
//         <Box className="main-header-container header-font">
//           <Box>ASTRIK</Box>
//           <Box className="header-center-container">
//             <Link to={"/"}>
//               <Box>HOME</Box>
//             </Link>
//             <Link to={"/project"}>
//               <Box>PROJECTS</Box>
//             </Link>
//             <Link to={"/project"}>
//               <Box>ABOUT US</Box>
//             </Link>
//           </Box>
//           <Box className="header-right-container">Get in Touch !</Box>
//         </Box>
//       </Hidden>
//       <Hidden smUp>
//         <Box>
//           <IconButton id="account-menu-list" onClick={handleDrawerOpen}>
//             <MenuIcon />
//           </IconButton>

//           <Drawer anchor="left" open={drawerOpen} onClose={handleDrawerClose}>
//             <List>
//               <ListItem onClick={handleDrawerClose}>
//                 <ListItemText primary="HOME" />
//               </ListItem>
//               <ListItem onClick={handleDrawerClose}>
//                 <ListItemText primary="PROJECTS" />
//               </ListItem>
//               <ListItem onClick={handleDrawerClose}>
//                 <ListItemText primary="ABOUT US" />
//               </ListItem>
//             </List>
//           </Drawer>
//         </Box>
//       </Hidden>
//     </>
//   );
// };

// export default TopBar;
