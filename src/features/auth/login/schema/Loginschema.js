import z from 'zod'

export const loginschema=z.object({
    email:z.string().nonempty('email is required').pipe(z.email('invalid email')),
    password:z.string().nonempty('password is required')

})

