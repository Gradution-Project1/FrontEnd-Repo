import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupschema } from "../schema/signupschema";
import { signupservice } from "../services/signupservice";
import { toast } from "react-toastify";
import {  useNavigate } from "react-router";


export default function useSignup() {
  const navigate=useNavigate()
    
const {register,handleSubmit,setValue,setError,watch,formState:{isDirty,isSubmitting,errors,isValid}}=useForm({
    defaultValues:{
      firstName:'',
      lastName:'',
      email:'',
      password:'',
      confirmPassword:'',
      terms:false
    },
    resolver:zodResolver(signupschema),
    mode:'onChange'
  })
  const onsubmit=async(values)=>{
    console.log(values);
    
    const response=await signupservice(values)
    if(response.status){
      toast.success('Signup successful')
      navigate('/email-verify',{state:{email:values.email}})
      
      

    }else{
      if(response.message==='Email is already registered.'){
        setError('email',{message:response.message})
        toast.error(response.message)

      }else{
        toast.error(response.message)
      }

      
    }
    
    
    

  }
  const terms=watch('terms')
  return {register,handleSubmit,setValue,terms,isDirty,isSubmitting,errors,isValid,onsubmit}
}
