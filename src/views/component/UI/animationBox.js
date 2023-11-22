import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

const AnimationBox = styled(Box)`
  ${({ theme }) => `
  padding:30px 20px;
  height:200px;
  width:200px;
  cursor: pointer;
  background-color: blue;
  color:#ffffff;
  transition: ${theme.transitions.create(["background-color", "transform"], {
    duration: theme.transitions.duration.standard,
  })};
  &:hover {
    background-color: red;
    transform: scale(1.2);
  }
  `}
`;

export default AnimationBox;
