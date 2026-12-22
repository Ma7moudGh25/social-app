import { Button, Label, TextInput } from 'flowbite-react'

import { zodResolver } from '@hookform/resolvers/zod/dist/zod.js';
import React from 'react';
import { useForm } from 'react-hook-form';
import { Loginschema, type LoginDataType } from '../../Home/LoginSchema';
import { Loginapi } from './Loginapi';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../AuthContextValue';

export default function LoginCom() {
  const navigate = useNavigate();
 
  const context = React.useContext(AuthContext);  
  if (!context) 
    throw new Error('AuthContext is not available');
  
  const { setLogin, setUser} = context;
 
  
 const {register,handleSubmit,formState:{errors}} = useForm<LoginDataType>(
    {
    resolver:zodResolver(Loginschema),
      defaultValues:{
        email:'',
        password:'',
      
      }
    }

  );
  
  async function onSubmit(data:LoginDataType)
    {
     
        try{
      const response = await Loginapi(data);
      if(response.status === 200){
        localStorage.setItem('PersonToken', response.data.data.token);
        setLogin(response.data.data.token);
        localStorage.setItem('userData',response.data.data.name);
        setUser(response.data.data.name);
        navigate('/feed');
      } else {
        console.error('Login failed:', response.data);
      }
     }
     catch(error:unknown){
      console.error('Error during login:', error);
     }
     
     
    }
  return (
    <main className="mx-auto flex min-h-screen w-full items-center justify-center px-4 py-8">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-500">Log in to continue to your account.</p>
      </header>
      <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col gap-4">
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
       <Button className="bg-indigo-600 text-white hover:bg-indigo-700" type="submit">Log in</Button>
       <p className="text-center text-sm text-slate-600">New here? <Link to="/register" className="font-semibold text-indigo-600 hover:underline">Create an account</Link></p>
      </form>
      </section>
    </main>
  )

   
}

