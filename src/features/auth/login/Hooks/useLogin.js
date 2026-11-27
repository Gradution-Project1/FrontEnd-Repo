import { useForm } from "react-hook-form";


export default function useLogin() {
    
const {register,handleSubmit,formState:{isDirty,isSubmitting,errors,isValid}}=useForm({
    defaultValues:{
      email:'',
      password:'',
    },
   
    mode:'onChange'
  })
  const onsubmit=(values)=>{
    console.log(values);
    

  }
 
  return {register,handleSubmit,isDirty,isSubmitting,errors,isValid,onsubmit}
}
