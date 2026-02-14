import App from "../App";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Login";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>
         {/* <Route element={<App />}>
          <Route path="/" element={<App />} />
        </Route>  */}
        <Route path="/" element={<App/>}/>
      </Routes>
    </BrowserRouter>
  );
};

export default Router;

// Here the login page must be, after the login the user is redirects for the
