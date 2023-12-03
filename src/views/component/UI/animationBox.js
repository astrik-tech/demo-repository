import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

const AnimationBox = styled(Box)`
  ${({ theme }) => `
  // padding:25px 0px 25px 25px;
  // max-height:400px;
  max-width:325px;
  width:100%;
  height:100%;
  cursor: pointer;
  background-color: rgba(59, 55, 46, 1);
  border-radius: 12px 12px 12px 12px;
  border : 1px solid rgba(106, 102, 94, 1);
  color:#ffffff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: ${theme.transitions.create(["background-color", "transform"], {
    duration: theme.transitions.duration.standard,
  })};

  // @media screen and (min-width: 320px) and (max-width: 440px) {
  //   // max-height: 290px; 
  //   // max-width: 275px;   
  //   width:100%;
  //   height:100%;
  //   margin-bottom : 170px;
  // }

  // @media screen and (min-width: 768px) and (max-width: 1024px) {
  //   margin-bottom : 100px;
  //   height:auto;
  // }
  @media (max-width:440px) {
    max-width:100%
  }
  &:hover {
    background-color: #3B372E;
    transform: scale(1.1);
    @media (max-width:425px) {
      transform: scale(1.05);
    }
  }
  `}
`;

export default AnimationBox;
