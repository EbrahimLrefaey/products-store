import ReactDOM from 'react-dom/client';
import App from './App';
import AllAbout from './About/AllAbout';
import {createBrowserRouter,RouterProvider,} from "react-router";
import Download from './Home/Download';
import AllPrivacy from './Privacy/AllPrivacy';
import AllProduct from './Product/AllProducts';
import AllSingleProduct from './SingleProduct/AllSingleProduct';
import { AllData } from './Data/AllData';
import AllCart from './Cart/AllCart';


let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },

  {
    path: "About",
    element: <AllAbout />,
  },

   {
    path: "Download",
    element: <Download />,
  },
   {
    path: "Download",
    element: <Download />,
  },
   {
    path: "Privacy",
    element: <AllPrivacy/>,
  },
   {
    path: "Products",
    element: <AllProduct/>,
  },
   {
    path: "single-product/:id",
    element: <AllSingleProduct/>,
  },
   {
    path: "cart",
    element: <AllCart/>,
  },

]);


ReactDOM.createRoot(document.getElementById('root')).render(

  <AllData>

    <RouterProvider router={router} />,
  </AllData>

);


