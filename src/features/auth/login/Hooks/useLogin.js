import { useForm } from "react-hook-form";
import { loginService } from "../Services/loginService";
import { toast } from "react-toastify";
import { useContext } from "react";
import { Authcontext } from "../../../../context/Authprovider";
import Cookies from "js-cookie"
import { zodResolver } from "@hookform/resolvers/zod";
import { loginschema } from "../schema/Loginschema";
import { useNavigate} from "react-router";


export default function useLogin(setrafiqestate) {
  const {token,settoken}=useContext(Authcontext)
  const navigate=useNavigate()
    
const {register,handleSubmit,formState:{isDirty,isSubmitting,errors,isValid}}=useForm({
    defaultValues:{
      email:'',
      password:'',
    },
    resolver:zodResolver(loginschema),
   
    mode:'onChange'
  })
  const onsubmit=async (values)=>{
    const response=await loginService(values)
    if(response.status){
      console.log('success', response.data);
      settoken(response.data.accessToken)
      localStorage.setItem('accessToken', response.data.accessToken);
      toast.success('signed in successfully')
      setrafiqestate('happy')
      setTimeout(() => {
        navigate('/')
      }, 3000);
      
      
    }else{
      toast.error(response.message)
      

    }
    

  }
 
  return {register,handleSubmit,isDirty,isSubmitting,errors,isValid,onsubmit}
}
