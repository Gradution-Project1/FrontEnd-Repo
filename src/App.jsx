import { createBrowserRouter, RouterProvider } from "react-router"
import Loginscreen from './features/auth/login/screens/Loginscreen'
import Signupscreen from './features/auth/signup/screens/Signupscreen'
import Homescreen from "./features/Home/screens/Homescreen"




function App() {
  const router=createBrowserRouter([
    {
      path:'/',
      element:<Homescreen/>
    },
    
    {
      path:'/login',
      element:<Loginscreen/>
    },
    {
      path:'/signup',
      element:<Signupscreen/>
    }

  ])

  return <>
  <RouterProvider router={router}/>
  
  
  </>
}

export default App
