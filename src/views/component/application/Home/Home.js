import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import astrikLogo from "../../../../assets/images/astrik_logo.png";
import webDev from "../../../../assets/images/web_dev.png";
import appDev from "../../../../assets/images/app_dev.png";
import cloudServiceLogo from "../../../../assets/images/cloud_service_logo.png";
import aiMlProduct from "../../../../assets/images/ai_ml_product.png";
import webDevService from "../../../../assets/images/web_dev_service.svg";
import cloudService from "../../../../assets/images/cloud_service.svg";
import aiMiService from "../../../../assets/images/ai_ml_service.svg";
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
            <p className="text-font-public">
              We build software solutions that empower businesses to thrive. Our
              customer-centric approach and proven technology expertise help us
              deliver high-performance, scalable applications that drive results
              for our clients.
            </p>
          </Box>
          <Box>
            <p className="text-font-sans">Got an Idea? Jump in!</p>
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

          {/* <Box className="process-box-main">
            <Box className="process-box">
              <p className="box-text">1</p>
              <p className="box-para box-text">Explore & Understand</p>
            </Box>
            <Box className="process-box">
              <p className="box-text">2</p>
              <p className="box-para box-text">Create & Develop</p>
            </Box>
            <Box className="process-box">
              <p className="box-text">3</p>
              <p className="box-para box-text">Refine & Reflect</p>
            </Box>
            <Box className="process-box">
              <p className="box-text">4</p>
              <p className="box-para box-text">Launch & Support</p>
            </Box>
            <Box className="process-box">
              <p className="box-text">5</p>
              <p className="box-para box-text">Thrive & Adapt</p>
            </Box>
          </Box> */}

          <Grid container spacing={8} columns={16}>
            <Grid item xs={12} sm={6} md={4} lg={3}>
              <Box className="process-box" p={4}>
                <p className="box-text">1</p>
                <p className="box-para box-text">Explore & Understand</p>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3}>
              <Box className="process-box" p={4}>
                <p className="box-text">2</p>
                <p className="box-para box-text">Create & Develop</p>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3}>
              <Box className="process-box" p={4}>
                <p className="box-text">3</p>
                <p className="box-para box-text">Refine & Reflect</p>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3}>
              <Box className="process-box" p={4}>
                <p className="box-text">4</p>
                <p className="box-para box-text">Launch & Support</p>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3}>
              <Box className="process-box" p={4}>
                <p className="box-text">5</p>
                <p className="box-para box-text">Thrive & Adapt</p>
              </Box>
            </Grid>
          </Grid>
        </Box>
        <Box className="what-do-container">
          <Box className="what-do-title-container">
            <Typography className="what-do-text">What do we do?</Typography>
            <Typography className="learn-text">
              Learn <span className="more-text">more.</span>
            </Typography>
          </Box>
          <p className="text-font" style={{ paddingBottom: "60px" }}>
            "We deliver innovative, impactful solutions for your business needs,
            from tech to design to consulting. Let's collaborate and create
            something incredible together!"
          </p>
        </Box>
        <Box className="what-do-boxs">
          <Box className="first-column-box">
            <AnimationBox>
              <img className="box-logo" src={webDev} alt="" />
              <p className="box-text">
                "Unleashing the magic of code to shape immersive digital
                experiences, one pixel at a time."
              </p>
              <Box className="web-title-box">
                <p className="box-title">Web Development</p>
                <span>
                  <img className="service-logo" src={webDevService} alt="" />
                </span>
              </Box>
            </AnimationBox>

            <AnimationBox>
              <img className="box-logo" src={appDev} alt="" />
              <p className="box-text">
                "Architecting innovative app solutions that redefine user
                experiences and drive business success."
              </p>
              <Box className="web-title-box">
                <p className="box-title">App Development</p>
                <span>
                  <img className="service-logo" src={webDevService} alt="" />
                </span>
              </Box>
            </AnimationBox>

            <AnimationBox>
              <img className="box-logo" src={webDev} alt="" />
              <p className="box-text">
                "Unleashing the magic of code to shape immersive digital
                experiences, one pixel at a time."
              </p>
              <Box className="web-title-box">
                <p className="box-title">Web Development</p>
                <span>
                  <img className="service-logo" src={webDevService} alt="" />
                </span>
              </Box>
            </AnimationBox>
          </Box>
          <Box className="second-column-box">
            <AnimationBox>
              <img className="box-logo" src={aiMlProduct} alt="" />
              <p className="box-text">
                "Architecting innovative app solutions that redefine user
                experiences and drive business success."
              </p>
              <Box className="web-title-box">
                <p className="box-title">AI/ML Products</p>
                <span>
                  <img className="service-logo" src={aiMiService} alt="" />
                </span>
              </Box>
            </AnimationBox>

            <AnimationBox>
              <img className="box-logo" src={cloudServiceLogo} alt="" />
              <p className="box-text">
                "Unlocking the digital sky's power to securely store, scale, and
                elevate your business to new horizons."
              </p>
              <Box className="web-title-box">
                <p className="box-title">Cloud Services</p>
                <span>
                  <img className="service-logo" src={cloudService} alt="" />
                </span>
              </Box>
            </AnimationBox>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default HomePage;
