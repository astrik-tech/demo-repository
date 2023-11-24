import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

const AnimationBox = styled(Box)`
  ${({ theme }) => `
  // padding:25px 0px 25px 25px;
  height:400px;
  width:325px;
  cursor: pointer;
  background-color: rgba(59, 55, 46, 1);
  border-radius: 12px 12px 12px 12px;
  color:#ffffff;
  transition: ${theme.transitions.create(["background-color", "transform"], {
    duration: theme.transitions.duration.standard,
  })};

  @media screen and (min-width: 320px) and (max-width: 425px) {
    height: 290px; 
    width: 275px;   
    margin-bottom : 170px;
  }
 
  // @media (width: 1024px) {
  //   margin-bottom : 100px;
  //   height:auto;
  // }

  @media screen and (min-width: 768px) and (max-width: 1024px) {
    margin-bottom : 100px;
    height:auto;
  }

  &:hover {
    background-color: #3B372E;
    transform: scale(1.2);
  }
  `}
`;

export default AnimationBox;
