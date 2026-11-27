import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupschema } from "../schema/signupschema";


export default function useSignup() {
    
const {register,handleSubmit,setValue,watch,formState:{isDirty,isSubmitting,errors,isValid}}=useForm({
    defaultValues:{
      fullname:'',
      email:'',
      password:'',
      Repassword:'',
      terms:false
    },
    resolver:zodResolver(signupschema),
    mode:'onChange'
  })
  const onsubmit=(values)=>{
    console.log(values);
    

  }
  const terms=watch('terms')
  return {register,handleSubmit,setValue,terms,isDirty,isSubmitting,errors,isValid,onsubmit}
}
