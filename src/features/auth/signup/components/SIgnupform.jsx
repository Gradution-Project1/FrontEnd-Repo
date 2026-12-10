import { faEnvelope, faUser } from "@fortawesome/free-regular-svg-icons";
import { Link } from "react-router";
import Formfield from "../../../../components/shared/Formfield";
import { faLock, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import useSignup from "../Hooks/useSignup";




export default function Signupform() {

  const { register, handleSubmit, setValue, terms, isDirty, isSubmitting, errors, isValid,onsubmit } = useSignup()
  return <>

    <section className="lg:col-span-6 py-5 px-2  flex flex-col justify-start ">
      <header className=" text-center md:self-end ">
        <span className="text-sm text-[#475569] ">Already have an account?<Link to={'/login'} className="text-[#3D6FE8] ">Log in</Link></span>
      </header>
      <section className="grow  flex items-center">
        <form className=" max-w-sm mx-auto w-full " onSubmit={handleSubmit(onsubmit)}>
          <h1 className="font-semibold text-center text-3xl text-[#0E2149]">Start your coding journey!</h1>
          <div className="inputs mt-10 space-y-4">
            <Formfield id={'firstname'} placeholder={'e.g Mahmoud Diab'} label={'First Name'} inputtype={'text'} icon={faUser} element={'input'} register={register} name={'firstName'} errors={errors} />
            <Formfield id={'lastname'} placeholder={'e.g Mahmoud Diab'} label={'Last Name'} inputtype={'text'} icon={faUser} element={'input'} register={register} name={'lastName'} errors={errors} />

            <Formfield id={'email'} placeholder={'e.g Mahmoud@gmail.com'} label={'Email'} inputtype={'text'} icon={faEnvelope} element={'input'} register={register} name={'email'} errors={errors} />

            <Formfield id={'password'} placeholder={'At least 8 characters'} label={'Password'} inputtype={'password'} icon={faLock} element={'input'} register={register} name={'password'} errors={errors} />

            <Formfield id={'confirmpassword'} placeholder={'Re-enter your password'} label={'Confirm Password'} inputtype={'password'} icon={faLock} element={'input'} register={register} name={'confirmPassword'} errors={errors} />

            <Formfield element={'checkbox'} terms={terms} name={'terms'} setValue={setValue} errors={errors} />
            <button disabled={!(isDirty && isValid) || isSubmitting} className="text-white bg-[#3D6FE8] disabled:cursor-not-allowed cursor-pointer disabled:bg-[#e8eefb] disabled:text-[#64748b] transition-all duration-200 focus:outline-[#FCC420] hover:bg-[#3d70e8dd] w-full rounded-xl p-3">{!isSubmitting ? 'Sign Up' : <div><FontAwesomeIcon spin icon={faSpinner} /> <span>Signing Up</span></div>}</button>
            <p className="text-[#475569] text-xs text-center">Already learning with us? <Link to={'/login'} className="text-[#3D6FE8]">Log in to your account</Link></p>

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
