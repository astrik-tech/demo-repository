import React, { useState } from "react";
import Box from "@mui/material/Box";
import Hidden from "@mui/material/Hidden";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { NavLink } from "react-router-dom";
import star from "../../assets/images/star.svg";

const TopBar = () => {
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
        <Box className="main-header-container header-font">
          <Box className="header-logo heading-public-text">ASTRIK</Box>
          <Box className="header-center-container">
            <NavLink to={"/home"} activeClassName="active-link">
              <Box className="heading-sans-text">HOME</Box>
            </NavLink>
            <NavLink to={"/project"} activeClassName="active-link">
              <Box className="heading-sans-text">PROJECTS</Box>
            </NavLink>
            <NavLink to={"/about"} activeClassName="active-link">
              <Box className="heading-sans-text">ABOUT US</Box>
            </NavLink>
          </Box>
          <Box className="header-right-container">Get in Touch !</Box>
        </Box>
      </Hidden>
      <Hidden smUp>
        <Box className="main-header-container responsive-header">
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
                  <ListItemText primary="HOME" />
                </NavLink>
              </ListItem>
              <ListItem onClick={handleDrawerClose}>
                <NavLink to={"/project"} activeClassName="active-link">
                  <ListItemText primary="PROJECTS" />
                </NavLink>
              </ListItem>
              <ListItem onClick={handleDrawerClose}>
                <NavLink to={"/about"} activeClassName="active-link">
                  <ListItemText primary="ABOUT US" />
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
