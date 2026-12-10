import { useForm } from "react-hook-form";
import { loginService } from "../Services/loginService";
import { toast } from "react-toastify";
import { useContext } from "react";
import { Authcontext } from "../../../../context/Authprovider";
import Cookies from "js-cookie"


export default function useLogin() {
  const {token,settoken}=useContext(Authcontext)
    
const {register,handleSubmit,formState:{isDirty,isSubmitting,errors,isValid}}=useForm({
    defaultValues:{
      email:'',
      password:'',
    },
   
    mode:'onChange'
  })
  const onsubmit=async (values)=>{
    const response=await loginService(values)
    if(response.status){
      console.log('success', response.data);
      
    }else{
      toast.error(response.message)
      Cookies.set('token','token')

    }
    

  }
 
  return {register,handleSubmit,isDirty,isSubmitting,errors,isValid,onsubmit}
}
