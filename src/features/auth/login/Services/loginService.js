import axios, { AxiosError } from "axios";


export async function loginService(values){
    try {
        const options={
            url:'https://shater.runasp.net/api/auth/login',
            method:"POST",
            headers:{
                'Content-Type':'application/json'
            },
            data:JSON.stringify(values)
        }
        const {data}=await axios.request(options)
        return{
            status:true,
            data
        }
    } catch (error) {
        if(error instanceof AxiosError){
            console.log(error.response.data);
            
            return{
                status:false,
                message:error.response.data.detail
            }
    }else{
        return{
            status:false,
            message:'something went wrong'

        }
    }
}
}