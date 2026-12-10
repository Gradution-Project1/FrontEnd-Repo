import { createBrowserRouter, RouterProvider } from "react-router"
import Loginscreen from './features/auth/login/screens/Loginscreen'
import Signupscreen from './features/auth/signup/screens/Signupscreen'
import Homescreen from "./features/Home/screens/Homescreen"
import EmailVerifyScreen from './features/auth/email-verify/screens/VerifyEmailScreen'
import ParentalConsentScreen from './features/auth/Parental Consent/screens/ParentalConsentScreen'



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
    },
    {
      path: '/email-verify',
      element: <EmailVerifyScreen />
    },
    {
      path: '/parental-consent',
      element: <ParentalConsentScreen  />
    }

  ])

  return <>
  <RouterProvider router={router}/>
  
  
  </>
}

export default App
