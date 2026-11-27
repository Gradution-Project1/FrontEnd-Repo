import z from 'zod'
export const signupschema=z.object({
    fullname:z.string().nonempty('name is required').min(10,'min 10 characters'),
    email:z.string().nonempty('email is required').pipe(z.email('invalid email')),
    password:z.string().nonempty('password is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,'At least 8 characters with uppercase, lowercase, number and special character'),
    Repassword:z.string().nonempty('confirm password is required'),
    terms:z.boolean().refine((value)=>value===true,{message:'must accept terms'})
}).refine((data)=>data.password===data.Repassword,{
    message:"Passwords don't match",
    path:['Repassword']
})