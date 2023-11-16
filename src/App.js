import React, { Fragment, createContext } from "react";
import { useRoutes } from "react-router-dom";
import { adminRoutes } from "./routes";

const Context = createContext();

const App = () => {
  const routing = useRoutes(adminRoutes);

  return <Fragment>{routing}</Fragment>;
};

export default App;
export { Context as IntlContext };
