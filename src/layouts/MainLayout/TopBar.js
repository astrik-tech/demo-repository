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
          <Box>ASTRIK</Box>
          <Box className="header-center-container">
            <NavLink
              to={"/"}
              activeClassName="active-link"
              className="nav-link"
            >
              <Box>HOME</Box>
            </NavLink>
            <NavLink
              to={"/project"}
              activeClassName="active-link"
              className="nav-link"
            >
              <Box>PROJECTS</Box>
            </NavLink>
            <NavLink
              to={"/about"}
              activeClassName="active-link"
              className="nav-link"
            >
              <Box>ABOUT US</Box>
            </NavLink>
          </Box>
          <Box className="header-right-container">Get in Touch !</Box>
        </Box>
      </Hidden>
      <Hidden smUp>
        <Box>
          <IconButton id="account-menu-list" onClick={handleDrawerOpen}>
            <MenuIcon />
          </IconButton>

          <Drawer anchor="left" open={drawerOpen} onClose={handleDrawerClose}>
            <List>
              <ListItem onClick={handleDrawerClose}>
                <NavLink to={"/"} activeClassName="active-link">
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
