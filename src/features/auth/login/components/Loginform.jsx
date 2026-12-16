import { faEnvelope, faUser } from "@fortawesome/free-regular-svg-icons";
import { Link } from "react-router";
import Formfield from "../../../../components/shared/Formfield";
import { faCheck, faLock, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import useLogin from "../Hooks/useLogin";
import { useState } from "react";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import { GoogleLogin } from "@react-oauth/google";

//client id =560640603463-f65gc3hobf2bh01gi22qeovv37s35h8b.apps.googleusercontent.com


export default function Loginform({setshowpassword,setispasswordfocused,setrafiqstate}) {
  const [rememberme, setrememberme] = useState(false)

  const { register, handleSubmit, isDirty, isSubmitting, errors, isValid, onsubmit } = useLogin(setrafiqstate)
  return <>

    <section className="lg:col-span-6 py-5 px-2  flex flex-col justify-start ">
      <header className="  md:self-end ">
        <span className="text-sm text-[#475569]">No Account? <Link to={'/signup'} className="text-[#3D6FE8] " > Sign Up</Link></span>
      </header>
      <section className="grow  flex items-center">
        <form className=" max-w-sm mx-auto w-full " onSubmit={handleSubmit(onsubmit)}>
          <h1 className="font-semibold text-center text-3xl text-[#0E2149]">Welcome Back To Shater!</h1>
          <div className="inputs mt-10 space-y-4">
            <Formfield id={'email'} setispasswordfocused={setispasswordfocused} setrafiqstate={setrafiqstate} placeholder={'e.g Mahmoud@gmail.com'} label={'Email'} inputtype={'text'} icon={faEnvelope} element={'input'} register={register} name={'email'} errors={errors} />
            <Formfield id={'password'} setrafiqstate={setrafiqstate} setshowpassword={setshowpassword} setispasswordfocused={setispasswordfocused} placeholder={'At least 8 characters'} label={'Password'} inputtype={'password'} icon={faLock} element={'input'} register={register} name={'password'} errors={errors} />
            <div onClick={() => {
              setrememberme(!rememberme)
            }} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className={`w-4 h-4 ${rememberme ? 'bg-[#0E2149] flex items-center justify-center' : 'bg-white'} rounded-full border border-[#CBD5E1]`}>
                  {rememberme ? <FontAwesomeIcon icon={faCheck} className="text-white text-[11px]" /> : ''}

                </div>
                <p className="text-xs text-[#475569]"> Remember me</p>
              </div>
              <Link className="text-[#2958D4] text-xs">Forgot Password?</Link>
            </div>
            <button disabled={!(isValid&&isDirty)||isSubmitting} className="text-white disabled:bg-[#e8eefb] disabled:text-[#64748b] focus:outline-[#FCC420] bg-[#3D6FE8] cursor-pointer  transition-all duration-200 hover:bg-[#3d70e8dd] w-full rounded-xl p-3">{!isSubmitting ? 'Log In' : <div><FontAwesomeIcon spin icon={faSpinner} /> <span>logging In</span></div>}</button>
            <div className="relative after:absolute after:w-4/12 after:h-1 after:bg-[#E2E8F0] after:right-0 after:top-1/2 after:-translate-y-1/2  before:absolute before:w-4/12 before:h-1 before:bg-[#E2E8F0] before:left-0 before:top-1/2 before:-translate-y-1/2">
              <p className="text-[#475569] text-center">or continue with</p>
            </div>
            <GoogleLogin
            onSuccess={(response)=>{
              console.log(response)
            }}
            onError={()=>{
              console.log("failed");
              
            }}

            />
            <p className="text-[#475569] text-xs text-center">Don't have an account yet?  <Link to={'/signup'} className="text-[#3D6FE8]">Start your coding journey</Link></p>

          </div>


        </form>

      </section>
      <div className="self-start mt-7 text-xs  w-full flex items-center justify-between">
        <p className="text-[#475569]">© 2026 Shater Education</p>
        <p className="text-[#475569]">Privacy Parent Help</p>
      </div>

    </section>

  </>
}
