import { createBrowserRouter } from "react-router-dom"; 
import Layout from "./layout";
import Home from "./features/pages/Home";
import Shop from "./features/pages/Shop";
import Register from "./features/pages/Register";
import Login from "./features/templates/LoginTemplates";
import Cart from "./features/pages/Cart";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "job-detail",
        element: <Shop />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "cart",   
        element: <Cart />,
      },
    ],
  },
]);
