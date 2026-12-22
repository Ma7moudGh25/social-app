import * as z from "zod";
export const schema = z.object({
    name:z.string().min(3,{message:'Name must be at least 3 characters long'}),
    username:z.string().min(3,{message:'Username must be at least 3 characters long'}),
    email:z.string().email({message:'Invalid email address'}),
    password:z.string().min(8,{message:'Password must be at least 8 characters long'}).regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, { message: 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character' }),
    rePassword:z.string().min(8,{message:'Password must be at least 8 characters long'}),
    gender:z.enum(['male','female']),
    dateOfBirth:z.string().refine((date) => {
      const today = new Date();
      const birthDate = new Date(date);
      const age = today.getFullYear() - birthDate.getFullYear();
      return age >= 10;
    }, { message: 'You must be at least 10 years old' }),
  }).refine((data) => data.password === data.rePassword, {
    message: 'Passwords do not match',
  });

export type RegisterDataType = z.infer<typeof schema>;
