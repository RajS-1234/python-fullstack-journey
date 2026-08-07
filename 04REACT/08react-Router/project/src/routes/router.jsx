import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import MainLayouts from "../layouts/MainLayouts";
import Home from "../component/Home/Home";


const router = createBrowserRouter(
               createRoutesFromElements(
                     
                       <Route path="/" element={<MainLayouts/>}>
                            <Route path="/" element={<Home/>} />
                              
                       </Route>       
                              
               )
)

export default router;