import React, { useState } from "react";
import { Avatar, Box, Grid, Typography } from "@mui/material";
import logo from "../../../../assets/images/logo.svg";
import webDev from "../../../../assets/images/web_dev.png";
import appDev from "../../../../assets/images/app_dev.png";
import cloudServiceLogo from "../../../../assets/images/cloud_service_logo.png";
import aiMlProduct from "../../../../assets/images/ai_ml_product.png";
import webDevService from "../../../../assets/images/web_dev_service.svg";
import cloudService from "../../../../assets/images/cloud_service.svg";
import aiMiService from "../../../../assets/images/ai_ml_service.svg";
import lisaDp from "../../../../assets/images/lisa_dp.svg";
import adithDp from "../../../../assets/images/adith_dp.svg";
import michaelhDp from "../../../../assets/images/michael_dp.svg";
import sarahhDp from "../../../../assets/images/sarah_dp.svg";
import work from "../../../../assets/images/work-img.png";
import AnimationBox from "../../../component/UI/animationBox";
import "./home.scss";
import Footer from "../../UI/footer";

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
            <Box className="mt-200 mb-50">
              <Box className="people-think-container content-center">
                <Typography className="people-think-title">
                  What people think about us?
                </Typography>
                <Grid container spacing={2}>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <Box className="people-think-main-sec">
                      <Box className="people-user-profile-sec">
                        <Box className="people-profile-img-sec">
                          <Box className="people-profile-img">
                            <Avatar src={sarahhDp} alt="" />
                          </Box>
                          <Box className="people-profile-name">
                            <Typography className="profile-name-text">
                              Sarah Johnson
                            </Typography>
                            <Typography className="profile-role-text">
                              Marketing Manager
                            </Typography>
                          </Box>
                        </Box>
                        <Box className="people-profile-info">
                          <Typography className="profile-mail-text">
                            @SarahMarketer
                          </Typography>
                        </Box>
                      </Box>
                      <Box className="people-profile-dec">
                        <Typography className="profile-dec-text">
                          My experience working with XYZ company was top-notch!
                          5 stars all the way. ⭐️⭐️⭐️⭐️⭐️
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <Box className="people-think-main-sec">
                      <Box className="people-user-profile-sec">
                        <Box className="people-profile-img-sec">
                          <Box className="people-profile-img">
                            <Avatar src={adithDp} alt="" />
                          </Box>
                          <Box className="people-profile-name">
                            <Typography className="profile-name-text">
                              Adith Narein T
                            </Typography>
                            <Typography className="profile-role-text">
                              CEO of Awesome Inc
                            </Typography>
                          </Box>
                        </Box>
                        <Box className="people-profile-info">
                          <Typography className="profile-mail-text">
                            @an1305
                          </Typography>
                        </Box>
                      </Box>
                      <Box className="people-profile-dec">
                        <Typography className="profile-dec-text">
                          The team at XYZ was super responsive and delivered a
                          high-quality product that exceeded my expectations.
                          Highly recommend!
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <Box className="people-think-main-sec">
                      <Box className="people-user-profile-sec">
                        <Box className="people-profile-img-sec">
                          <Box className="people-profile-img">
                            <Avatar src={michaelhDp} alt="" />
                          </Box>
                          <Box className="people-profile-name">
                            <Typography className="profile-name-text">
                              Michael Davis
                            </Typography>
                            <Typography className="profile-role-text">
                              Sales Representative
                            </Typography>
                          </Box>
                        </Box>
                        <Box className="people-profile-info">
                          <Typography className="profile-mail-text">
                            @MikeSales
                          </Typography>
                        </Box>
                      </Box>
                      <Box className="people-profile-dec">
                        <Typography className="profile-dec-text">
                          Working with XYZ has been a game-changer for our
                          business. Their expertise and professionalism were
                          unmatched.
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <Box className="people-think-main-sec">
                      <Box className="people-user-profile-sec">
                        <Box className="people-profile-img-sec">
                          <Box className="people-profile-img">
                            <Avatar src={lisaDp} alt="" />
                          </Box>
                          <Box className="people-profile-name">
                            <Typography className="profile-name-text">
                              Lisa Anderson
                            </Typography>
                            <Typography className="profile-role-text">
                              Product Manager
                            </Typography>
                          </Box>
                        </Box>
                        <Box className="people-profile-info">
                          <Typography className="profile-mail-text">
                            @LisaProd
                          </Typography>
                        </Box>
                      </Box>
                      <Box className="people-profile-dec">
                        <Typography className="profile-dec-text">
                          XYZ helped us take our product to the next level.
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <Box className="people-think-main-sec">
                      <Box className="people-user-profile-sec">
                        <Box className="people-profile-img-sec">
                          <Box className="people-profile-img">
                            <Avatar src={lisaDp} alt="" />
                          </Box>
                          <Box className="people-profile-name">
                            <Typography className="profile-name-text">
                              Lisa Anderson
                            </Typography>
                            <Typography className="profile-role-text">
                              Product Manager
                            </Typography>
                          </Box>
                        </Box>
                        <Box className="people-profile-info">
                          <Typography className="profile-mail-text">
                            @LisaProd
                          </Typography>
                        </Box>
                      </Box>
                      <Box className="people-profile-dec">
                        <Typography className="profile-dec-text">
                          XYZ helped us take our product to the next level.
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <Box className="people-think-main-sec">
                      <Box className="people-user-profile-sec">
                        <Box className="people-profile-img-sec">
                          <Box className="people-profile-img">
                            <Avatar src={michaelhDp} alt="" />
                          </Box>
                          <Box className="people-profile-name">
                            <Typography className="profile-name-text">
                              Michael Davis
                            </Typography>
                            <Typography className="profile-role-text">
                              Sales Representative
                            </Typography>
                          </Box>
                        </Box>
                        <Box className="people-profile-info">
                          <Typography className="profile-mail-text">
                            @MikeSales
                          </Typography>
                        </Box>
                      </Box>
                      <Box className="people-profile-dec">
                        <Typography className="profile-dec-text">
                          Working with XYZ has been a game-changer for our
                          business. Their expertise and professionalism were
                          unmatched.
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <Box className="people-think-main-sec">
                      <Box className="people-user-profile-sec">
                        <Box className="people-profile-img-sec">
                          <Box className="people-profile-img">
                            <Avatar src={michaelhDp} alt="" />
                          </Box>
                          <Box className="people-profile-name">
                            <Typography className="profile-name-text">
                              Michael Davis
                            </Typography>
                            <Typography className="profile-role-text">
                              Sales Representative
                            </Typography>
                          </Box>
                        </Box>
                        <Box className="people-profile-info">
                          <Typography className="profile-mail-text">
                            @MikeSales
                          </Typography>
                        </Box>
                      </Box>
                      <Box className="people-profile-dec">
                        <Typography className="profile-dec-text">
                          Working with XYZ has been a game-changer for our
                          business. Their expertise and professionalism were
                          unmatched.
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <Box className="people-think-main-sec">
                      <Box className="people-user-profile-sec">
                        <Box className="people-profile-img-sec">
                          <Box className="people-profile-img">
                            <Avatar src={lisaDp} alt="" />
                          </Box>
                          <Box className="people-profile-name">
                            <Typography className="profile-name-text">
                              Lisa Anderson
                            </Typography>
                            <Typography className="profile-role-text">
                              Product Manager
                            </Typography>
                          </Box>
                        </Box>
                        <Box className="people-profile-info">
                          <Typography className="profile-mail-text">
                            @LisaProd
                          </Typography>
                        </Box>
                      </Box>
                      <Box className="people-profile-dec">
                        <Typography className="profile-dec-text">
                          XYZ helped us take our product to the next level.
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <Footer />
    </>
  );
};

export default HomePage;
