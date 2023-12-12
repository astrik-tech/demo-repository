import { Box, Divider, TextField, Typography } from "@mui/material";
import React from "react";
import Footer from "../../UI/footer";
import logo from "../../../../assets/images/contact_logo.png";
import light from "../../../../assets/images/light-img.png";
import "./contact.scss";

const ContactUsPage = () => {
  return (
    <>
      <Box className="main-wrapper-contact">
        <Box className="logo-main-container t-pointer">
          <Box>
            <img className="contact-img" src={logo} alt="" />
          </Box>
          <Typography variant="h6" className="logo-content-title">
            Got an Idea?
            <br /> <span>Let's Make it Happen!</span>
          </Typography>
          <Typography className="logo-content-para">
            Our team of experts is here to turn your vision into reality. Let's
            work together to bring your idea to life.
          </Typography>
        </Box>
        <Box className="t-right">
          <img className="light-img t-pointer" src={light} alt="" />
        </Box>
        <Box className="make-it-happen-container t-pointer">
          <Typography className="make-it-happen-title">
            Let's make it happen!
          </Typography>
          <Typography className="make-it-happen-para">
            "Connect with our team to discuss your project or idea. Simply fill
            out this form, and we'll be in touch soon to explore how we can
            bring your idea to life!"
          </Typography>
          <Divider className="mb-35" style={{ backgroundColor: "white" }} />
          <Box className="make-it-happen-info">
            <Box className="make-it-happen-details">
              <Typography className="field-title-text">Name</Typography>
              <TextField
                className="field-label-text mb-35"
                placeholder="Enter your Name"
              />
              <Typography className="field-title-text">Email ID</Typography>
              <TextField
                className="field-label-text mb-35"
                placeholder="Enter your Email ID"
              />
              <Typography className="field-title-text">Phone Number</Typography>
              <TextField
                className="field-label-text"
                placeholder="Enter your Phone Number"
              />
            </Box>
            <Box className="make-it-subject-dicussion">
              <Typography className="subject-discussion-text">
                Subject of Discussion
              </Typography>
              <TextField
                multiline
                className="field-label-text"
                // inputProps={{
                //   style: {
                //     height: "314px",
                //   },
                // }}
                // maxRows={5}
                rows={13}
                placeholder="Tell us about your idea in a nutshell - just a few sentences to get us excited! What are you hoping to achieve, and how can we help make it happen?"
              />
            </Box>
          </Box>
          <Box className="make-it-happen-box">
            <Box className="make-it-happen">Make it Happen!</Box>
          </Box>
        </Box>
      </Box>
      <Footer />
    </>
  );
};

export default ContactUsPage;
