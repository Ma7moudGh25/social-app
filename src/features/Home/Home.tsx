import { Label,TextInput,Button } from "flowbite-react"
// import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from '@hookform/resolvers/zod';
import { schema } from "./Schema";
import { type RegisterDataType } from "./Schema";

import { Registerapi } from "../auth/Register/Registerapi";


export default function Home() {
 const navigate = useNavigate();
 
  
  
 const {register,handleSubmit,formState:{errors}} = useForm<RegisterDataType>(
    {
    resolver:zodResolver(schema),
      defaultValues:{
        name:'',
        username:'',
        email:'',
        password:'',
        rePassword:'',
        gender:'male',
        dateOfBirth:''
      }
    }

  );
  
  // const [auth, setAuth] = useState({});
 async function onSubmit(data:RegisterDataType)
  {
   
      try{
    const response = await Registerapi(data);
    if(response.status === 201){
      console.log('Registration successful:', response.data);
      navigate('/login');
    } else {
      console.error('Registration failed:', response.data);
    }
   }
   catch(error:unknown){
    console.error('Error during registration:', error);
   }
   
   
  }
  
  return (
    <main className="mx-auto flex min-h-screen w-full items-center justify-center px-4 py-8">
      <section className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Create your account</h1>
        <p className="mt-2 text-sm text-slate-500">Join the conversation and share what’s happening.</p>
      </header>
      <form onSubmit = {handleSubmit(onSubmit)} className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
      <div>
        <div className="block">
          <Label className="!text-black" htmlFor="name">Name:</Label>
        </div>
        <TextInput theme={{field:{input:{colors:{gray:'!bg-slate-50 !text-gray-700'}}}}} id="name" {...register('name')} type="text" shadow />
        <div className="text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
          <span className="font-medium">{errors.name?.message}</span> 
        </div>
      </div>
        <div>
        <div className="block">
          <Label className="!text-black" htmlFor="username">Username:</Label>
        </div>
        <TextInput theme={{field:{input:{colors:{gray:'!bg-slate-50 !text-gray-700'}}}}} id="username" {...register('username')} type="text" shadow />
        <div className="text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
          <span className="font-medium">{errors.username?.message}</span> 
        </div>
      </div>
       <div>
        <div className="block">
          <Label className="!text-black" htmlFor="email">Your email</Label>
        </div>
        <TextInput theme={{field:{input:{colors:{gray:'!bg-slate-50 !text-gray-700'}}}}} id="email" {...register('email')} type="email" shadow />
        <div className="text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
  <span className="font-medium">{errors.email?.message}</span> 
</div>
      </div>
      <div>
        <div className="block">
          <Label className="!text-black" htmlFor="password">Your password</Label>
        </div>
        <TextInput theme={{field:{input:{colors:{gray:'!bg-slate-50 !text-gray-700'}}}}} id="password" {...register('password')} type="password" shadow />
         <div className="text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
  <span className="font-medium">{errors.password?.message}</span> 
</div>
      </div>
      <div>
        <div className="block">
          <Label className="!text-black" htmlFor="repeat-password">Repeat password</Label>
        </div>
        <TextInput theme={{field:{input:{colors:{gray:'!bg-slate-50 !text-gray-700'}}}}} id="repeat-password" {...register('rePassword')} type="password" shadow />
        <div className="text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
  <span className="font-medium">{errors.rePassword?.message}</span> 
</div>
      </div>
      <div>
        <div className="block">
          <Label className="!text-black" htmlFor="date-of-birth">Date of Birth</Label>
        </div>
        <TextInput theme={{field:{input:{colors:{gray:'!bg-slate-50 !text-gray-700'}}}}} id="date-of-birth" {...register('dateOfBirth')} type="date" shadow />
         <div className="text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
  <span className="font-medium">{errors.dateOfBirth?.message}</span> 
</div>
      </div>
      <div>
       <select className="text-gray-700 bg-white" id="gender" {...register('gender')}>
        <option value="male">Male</option>
        <option value="female">Female</option>
       </select>
        
      </div>
      <Button className="bg-indigo-600 text-white hover:bg-indigo-700 sm:col-span-2" type="submit">Register new account</Button>
      <p className="text-center text-sm text-slate-600 sm:col-span-2">Already have an account? <Link to="/login" className="font-semibold text-indigo-600 hover:underline">Log in</Link></p>
    </form>
    </section>
    </main>
  )
}

