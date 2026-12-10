
import { createBrowserRouter, RouterProvider } from "react-router"
import Loginscreen from './features/auth/login/screens/Loginscreen'
import Signupscreen from './features/auth/signup/screens/Signupscreen'
import Homescreen from "./features/Home/screens/Homescreen"
import EmailVerifyScreen from './features/auth/email-verify/screens/VerifyEmailScreen'
import ParentalConsentScreen from './features/auth/Parental Consent/screens/ParentalConsentScreen'
import { Bounce, ToastContainer } from "react-toastify"
import Authprovider from "./context/Authprovider"

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Homescreen />
    },
    {
      path: '/login',
      element: <Loginscreen />
    },
    {
      path: '/signup',
      element: <Signupscreen />
    },
    {
      path: '/email-verify',
      element: <EmailVerifyScreen />
    },
    {
      path: '/parental-consent',
      element: <ParentalConsentScreen />
    }
  ])

  return (
    <Authprovider>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
      <RouterProvider router={router} />
    </Authprovider>
  )
}

export default App
