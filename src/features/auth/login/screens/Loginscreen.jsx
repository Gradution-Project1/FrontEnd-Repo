import { GoogleOAuthProvider, useGoogleLogin } from "@react-oauth/google";
import Loginform from "../components/Loginform";
import Loginhero from "../components/Loginhero";
import { useState } from "react";


export default function Loginscreen() {
  const [showpassword,setshowpassword]=useState(false)
  const [ispasswordfocused,setispasswordfocused]=useState(false)
   const [rafiqstate,setrafiqstate]=useState('idle')
 
  return <>
  <section className="grid lg:grid-cols-8 ">
      <Loginhero rafiqstate={rafiqstate} showpassword={showpassword} ispasswordfocused={ispasswordfocused}/>
      <GoogleOAuthProvider clientId="560640603463-f65gc3hobf2bh01gi22qeovv37s35h8b.apps.googleusercontent.com">
        <Loginform setrafiqstate={setrafiqstate} setispasswordfocused={setispasswordfocused} setshowpassword={setshowpassword}/>
      </GoogleOAuthProvider>
  
    </section>
  
  </>
}
