import axios, { AxiosError } from "axios"

export async function signupservice(values){
   try {
     const options={
        url:'https://shater.runasp.net/api/auth/register',
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        data:JSON.stringify(values)

    }
    const {data}=await axios.request(options)
    return {
        status:true,
        data
    }
   } catch (error) {
    if(error instanceof AxiosError){
        return {
            status:false,
            message:error.response.data.detail
        }
        
    }else{
        return {
            status:false,
            message:'something went wrong'
        }
    }
   }
}