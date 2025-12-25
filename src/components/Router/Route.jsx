import { createBrowserRouter } from "react-router";
import Root from "../../layOut/Root";
import Navbar from "../Navbar";
import ResultSheet from "../ResultSheet";
import Homelayout from "../../layOut/Homelayout";




export const router = createBrowserRouter([

  {
    path: "/",
    element: <Root></Root>,
    children : [
      {
        index : true,
        Component : Homelayout
      },
      {
          path : 'create',
         element : <ResultSheet></ResultSheet>
      }
    ]
    
  },
  {
   
  }
]);