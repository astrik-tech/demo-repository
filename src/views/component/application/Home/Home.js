import React, { useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import logo from "../../../../assets/images/logo.svg";
import webDev from "../../../../assets/images/web_dev.png";
import appDev from "../../../../assets/images/app_dev.png";
import cloudServiceLogo from "../../../../assets/images/cloud_service_logo.png";
import aiMlProduct from "../../../../assets/images/ai_ml_product.png";
import webDevService from "../../../../assets/images/web_dev_service.svg";
import cloudService from "../../../../assets/images/cloud_service.svg";
import aiMiService from "../../../../assets/images/ai_ml_service.svg";
import work from "../../../../assets/images/work-img.png";
import AnimationBox from "../../../component/UI/animationBox";
import star from "../../../../assets/images/star.svg";
import "./home.scss";

const HomePage = () => {
  const [isHovered, setIsHovered] = useState(true);
  const [hoveredId, setHoveredId] = useState(1);
  const whatToDoList = [
    {
      id: 1,
      image: webDev,
      subText: `Unleashing the magic of code to shape immersive digital experiences, one pixel at a time.`,
      title: "Web Development",
      icon: webDevService,
      gridColumn: "span 4",
    },
    {
      id: 2,
      image: appDev,
      subText: `Architecting innovative app solutions that redefine user experiences and drive business success.`,
      title: "App Development",
      icon: webDevService,
      gridColumn: "span 4",
    },
    {
      id: 3,
      image: webDev,
      subText: `Unleashing the magic of code to shape immersive digital experiences, one pixel at a time.`,
      title: "Web Development",
      icon: webDevService,
      gridColumn: "span 4",
    },
    {
      id: 7,
      gridColumn: "span 2",
    },
    {
      id: 4,
      image: aiMlProduct,
      subText: `Architecting innovative app solutions that redefine user experiences and drive business success.`,
      title: "AI/ML Products",
      icon: aiMiService,
      gridColumn: "span 4",
    },
    {
      id: 5,
      image: cloudServiceLogo,
      subText: `Unlocking the digital sky's power to securely store, scale, and elevate your business to new horizons.`,
      title: "Cloud Services",
      icon: cloudService,
      gridColumn: "span 4",
    },
    {
      id: 6,
      gridColumn: "span 2",
    },
  ];

  const ourProcess = [
    {
      id: 1,
      title: "Explore & Understand",
    },
    {
      id: 2,
      title: "Create & Develop",
    },
    {
      id: 3,
      title: "Refine & Reflect",
    },
    {
      id: 4,
      title: "Launch & Support",
    },
    {
      id: 5,
      title: "Thrive & Adapt",
    },
  ];

  const handleToggleView = (id) => {
    setHoveredId(id);
    setIsHovered(true);
  };

  return (
    <>
      <Box className="main-wrapper-home">
        <Box className="home-img-container">
          <Box className="logo-content">
            <Typography variant="h6" className="logo-content-text">
              Welcome to
            </Typography>
            <Typography variant="h2" className="logo-content-text-astrik">
              ASTRIK
            </Typography>
          </Box>
          <Box className="logo-main-conainer">
            <Typography variant="h6" className="logo-content-subtext">
              We define
            </Typography>
            <img className="home-img" src={logo} alt="" />
            <Typography variant="h6" className="logo-content-subtext">
              the future.
            </Typography>
          </Box>
          <Box className="responsive-logo-main-conainer">
            <img className="home-img" src={logo} alt="" />
            <Typography variant="h6" className="logo-content-subtext">
              We define the future.
            </Typography>
          </Box>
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
          <Box className="content-center">
            <p className="text-font-sans t-center">Got an Idea? Jump in!</p>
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
          <Box className="our-process-box-container">
            {ourProcess?.map((item) => {
              return (
                <Box className="process-box">
                  <p className="box-text">{item?.id}</p>
                  <p className="box-para box-text">{item?.title}</p>
                </Box>
              );
            })}
          </Box>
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
          <Box className="faq-grid">
            {whatToDoList?.map((item) => {
              return (
                <Box gridColumn={item?.gridColumn}>
                  {item?.title && (
                    <AnimationBox>
                      <Box
                        className={`faq-content-box`}
                        style={{
                          height:
                            isHovered && item?.id === hoveredId ? "auto" : "",
                        }}
                        onClick={() => handleToggleView(item?.id)}
                      >
                        <Box className="box-logo-container">
                          <img
                            className={`box-logo`}
                            style={{
                              display:
                                isHovered && item?.id === hoveredId
                                  ? "block"
                                  : "",
                            }}
                            src={item?.image}
                            alt=""
                          />
                        </Box>
                        <p className="box-text">{item?.subText}</p>
                      </Box>
                      <Box
                        className="web-title-box"
                        onClick={() => handleToggleView(item?.id)}
                      >
                        <p className="box-title">{item?.title}</p>
                        <span>
                          <img
                            className="service-logo"
                            src={item?.icon}
                            alt=""
                          />
                        </span>
                      </Box>
                    </AnimationBox>
                  )}
                </Box>
              );
            })}
          </Box>
          <Box className="our-work-container">
            <Typography className="heading-work-text t-center">
              Our Work
            </Typography>
            <p className="text-font t-center">
              A few handpicked projects for your pleasure
            </p>
            <Box className="work-img-container">
              <img className="work-img" src={work} alt="" />
              <Box className="work-title-sec">
                <p className="work-title">InstaTickets</p>
                <p className="work-para">
                  Say goodbye to long queues and hello to hassle-free ticket
                  booking for movies, operas, concerts, and more. With a
                  delightful and user-friendly interface, InstaTickets brings
                  joy and excitement to your fingertips. Get ready to dive into
                  a world of entertainment with just a few taps. From
                  blockbuster movies to show-stopping performances, InstaTickets
                  is your go-to companion for all things fun and fabulous!
                </p>
              </Box>
            </Box>
            <Box className="lets-work-together">Let’s work Together</Box>
            <Box className="mt-200">
              <Box className="people-think-container content-center">
                <Typography className="people-think-title">
                  What people think about us?
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      {/* <Box className="footer-main-container">
        <Grid container spacing={11} columns={15}>
          <Grid item xs={6} sm={6} md={6} lg={3}>
            <Box>
              <img className="home-img" src={star} alt="" />
              <span>Astrik</span>
              <p className="footer-para">
                No. 2, Park St. Avenue, New York, USA
              </p>
              <p className="footer-para">astrik1234@gmail.com</p>
            </Box>
          </Grid>
          <Grid item xs={6} sm={6} md={6} lg={3}>
            <Box>
              <p>Main</p>
              <p>Home</p>
              <p>About Us</p>
              <p>Support</p>
            </Box>
          </Grid>
          <Grid item xs={6} sm={6} md={6} lg={3}>
            <Box>
              <p>Contact Us</p>
              <p>Email</p>
              <p>Contact</p>
            </Box>
          </Grid>
          <Grid item xs={6} sm={6} md={6} lg={3}>
            <Box>
              <p>Subscribe to our newsletter!</p>
            </Box>
          </Grid>
        </Grid>
      </Box> */}
    </>
  );
};

export default HomePage;
