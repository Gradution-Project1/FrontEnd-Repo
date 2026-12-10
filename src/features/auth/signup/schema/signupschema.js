import z from 'zod'
export const signupschema=z.object({
    firstName:z.string().nonempty('First name is required').min(10,'min 10 characters'),
    lastName:z.string().nonempty('Last name is required').min(10,'min 10 characters'),
    email:z.string().nonempty('email is required').pipe(z.email('invalid email')),
    password:z.string().nonempty('password is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,'At least 8 characters with uppercase, lowercase, number and special character'),
    confirmPassword:z.string().nonempty('confirm password is required'),
    terms:z.boolean().refine((value)=>value===true,{message:'must accept terms'})
}).refine((data)=>data.password===data.confirmPassword,{
    message:"Passwords don't match",
    path:['confirmPassword']
})