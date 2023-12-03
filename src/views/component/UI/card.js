import React from "react";
import {
  Box,
  CardActionArea,
  CardMedia,
  CardContent,
  Typography,
  Card,
} from "@mui/material";
import work from "../../../assets/images/work-img.png";
import "./card.scss";

const CustomCard = () => {
  return (
    <>
      <Box className="work-card-box">
        <Box className="work-card-gallery">
          <Card className="work-card-main">
            <CardActionArea>
              <CardMedia
                component="img"
                height=""
                image={work}
                alt="green iguana"
              />
              <CardContent>
                <Typography className="work-title">InstaTickets</Typography>
                <Typography className="work-para">
                  Say goodbye to long queues and hello to hassle-free ticket
                  booking for movies, operas, concerts, and more. With a
                  delightful and user-friendly interface, InstaTickets brings
                  joy and excitement to your fingertips. Get ready to dive into
                  a world of entertainment with just a few taps. From
                  blockbuster movies to show-stopping performances, InstaTickets
                  is your go-to companion for all things fun and fabulous!
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
          <Card className="work-card-back">
            <CardActionArea className="work-card-content">
              <CardMedia
                component="img"
                height=""
                image={work}
                alt="green iguana"
              />
              <CardContent>
                <Typography className="work-title">InstaTickets</Typography>
                <Typography className="work-para">
                  Say goodbye to long queues and hello to hassle-free ticket
                  booking for movies, operas, concerts, and more. With a
                  delightful and user-friendly interface, InstaTickets brings
                  joy and excitement to your fingertips. Get ready to dive into
                  a world of entertainment with just a few taps. From
                  blockbuster movies to show-stopping performances, InstaTickets
                  is your go-to companion for all things fun and fabulous!
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Box>
      </Box>
    </>
  );
};

export default CustomCard;
