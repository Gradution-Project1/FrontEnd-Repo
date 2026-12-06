import { GoogleOAuthProvider, useGoogleLogin } from "@react-oauth/google";
import Loginform from "../components/Loginform";
import Loginhero from "../components/Loginhero";


export default function Loginscreen() {
 
  return <>
  <section className="grid lg:grid-cols-8 ">
      <Loginhero/>
      <GoogleOAuthProvider clientId="560640603463-f65gc3hobf2bh01gi22qeovv37s35h8b.apps.googleusercontent.com">
        <Loginform/>
      </GoogleOAuthProvider>
  
    </section>
  
  </>
}
