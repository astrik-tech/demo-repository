import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import astrikLogo from "../../../../assets/images/astrik_logo.png";
import AnimationBox from "../../../component/UI/animationBox";
import "./home.scss";

const HomePage = () => {
  return (
    <>
      <Box className="main-wrapper-home">
        <Box className="home-img-container">
          <img className="home-img" src={astrikLogo} alt="" />
        </Box>
        <Box className="info-main-container">
          <Box className="info-container">
            <p className="text-font">
              We build software solutions that empower businesses to thrive. Our
              customer-centric approach and proven technology expertise help us
              deliver high-performance, scalable applications that drive results
              for our clients.
            </p>
          </Box>
          <Box>
            <p className="text-font">Got an Idea? Jump in!</p>
            <Box className="create-something">Let’s Create Something Cool!</Box>
          </Box>
        </Box>
        <Box className="our-process-container">
          <Typography className="heading-our-text t-center">
            Our Process
          </Typography>
          <Box className="process-container">
            <p className="text-font">
              At ASTRIK, we have fine-tuned our approach to deliver exceptional
              results for our clients. Our methodology centers around a deep
              understanding of our clients' needs, paired with a continuous
              drive to innovate. From the initial consultation to deployment, we
              prioritize collaboration, agility, and quality to deliver tailored
              solutions that exceed expectations.
            </p>
          </Box>
          <Grid container spacing={8} columns={16}>
            <Grid item xs={12} sm={6} md={4} lg={3}>
              <Box className="process-box" p={4}>
                <p className="box-text">1</p>
                <p className="box-text">Explore & Understand</p>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3}>
              <Box className="process-box" p={4}>
                <p className="box-text">2</p>
                <p className="box-text">Create & Develop</p>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3}>
              <Box className="process-box" p={4}>
                <p className="box-text">3</p>
                <p className="box-text">Refine & Reflect</p>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3}>
              <Box className="process-box" p={4}>
                <p className="box-text">4</p>
                <p className="box-text">Launch & Support</p>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3}>
              <Box className="process-box" p={4}>
                <p className="box-text">5</p>
                <p className="box-text">Thrive & Adapt</p>
              </Box>
            </Grid>
          </Grid>
        </Box>
        <Box className="what-do-container">
          <Typography className="what-do-text">What do we do?</Typography>
          <p className="text-font" style={{ paddingBottom: "60px" }}>
            "We deliver innovative, impactful solutions for your business needs,
            from tech to design to consulting. Let's collaborate and create
            something incredible together!"
          </p>
        </Box>
        {/* <AnimationBox>sss</AnimationBox>
        <AnimationBox>sss</AnimationBox> */}
      </Box>
    </>
  );
};

export default HomePage;
