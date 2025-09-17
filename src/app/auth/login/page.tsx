"use client"
import React, { useReducer } from 'react'
import { MdEmail } from "react-icons/md";
import { CiLock } from "react-icons/ci";
import { kiwi_Maru } from '@/app/font';
import Image from 'next/image';
import { supabase } from '@/supabase/Client';
import { redirect, useRouter } from 'next/navigation';

type Form = {
    email:string,
    passward:string,
    message:string
}

type Action = 
 {type:"SET_EMAIL",payload:string}
|{type:"SET_PASSWARD",payload:string}
|{type:"SET_MESSAGE",payload:string}
const Page = () => {
    const router = useRouter();
    function reducer(state:Form,action:Action){
        switch(action.type){
            case "SET_EMAIL":
                return {...state,email:action.payload}
            case "SET_PASSWARD":
                return {...state,passward:action.payload}
            case "SET_MESSAGE":
                return {...state,message:action.payload}
        }
    }
    const handleLogin = async () =>{
        if(state.email == "" || state.passward == ""){
            return 
        }
        if(state.passward.length <=5) return dispatch({type:"SET_MESSAGE",payload:"パスワードは6文字以上"})
        const {error} = await supabase.auth.signInWithPassword({
            email:state.email,
            password:state.passward,
        })
        if(error){
            dispatch({type:"SET_MESSAGE",payload:error.message})
        }else{
            dispatch({type:"SET_MESSAGE",payload:"ログインに成功"})
            router.push("/auth/callback")
        }
    }
    const handleSignUp = async () =>{
        if(state.email == "" || state.passward == ""){
            return 
        }
        if(state.passward.length <=5) return dispatch({type:"SET_MESSAGE",payload:"パスワードは6文字以上"})
        const {error} = await supabase.auth.signUp({
            email:state.email,
            password:state.passward
        })
        if(error){
            dispatch({type:"SET_MESSAGE",payload:error.message})
        }else{
            dispatch({type:"SET_MESSAGE",payload:"新規登録に成功"})
        }
    }
    const [state,dispatch] = useReducer(reducer,{email:"",passward:"",message:""})
  return (
    <div className='relative'>
        <div className='fixed -z-10 top-0 left-0 w-screen h-screen '>
            <Image src={"/bg-1.png"} fill alt='背景' className='object-cover'/>
        </div>
        <div className='fixed -z-0 top-0 left-0 w-screen h-screen bg-white/10'>
        </div>
        <main className='z-10 flex flex-col items-center justify-center min-h-screen  w-full lg:max-w-xl mx-auto'>
        <div className='shadow-lg backdrop-blur-md w-full lg:w-lg flex flex-col gap-1 border-[0.5px] border-slate-300 rounded-2xl px-4'>
            <h1 className='text-5xl mt-2 text-center font-bold text-gray-800 text-shadow-lg'>LOGIN</h1>
            <div className={`flex justify-start items-center border-2 border-slate-300 h-16 ${kiwi_Maru.className}`}>
                <div className='px-2 border-r-2 border-slate-300'>
                    <MdEmail className='opacity-70  text-5xl  '/>
                </div>
                <input type="email" 
                value={state.email} onChange={(e)=>dispatch({type:"SET_EMAIL",payload:e.target.value})}
                className='focus:outline-0 text-xl px-2' placeholder='email'/>
            </div>
            <div className={`flex justify-start items-center border-2 border-slate-300 h-16 ${kiwi_Maru.className}`}>
                <div className='px-2 border-r-2 border-slate-300'>
                    <CiLock className='opacity-70  text-5xl  '/>
                </div>
                <input type="text" 
                value={state.passward} onChange={(e)=>dispatch({type:"SET_PASSWARD",payload:e.target.value})}
                className='focus:outline-0 text-xl px-2' placeholder='passward'/>
            </div>
            <div className='flex gap-2 justify-center items-center my-2'>
                <button 
                onClick={handleLogin}
                className={`px-3 py-2 text-2xl border-[0.5px] border-white rounded-lg text-center hover:opacity-90
                    ${kiwi_Maru.className}
                bg-[#E74C3C] text-white  duration-300 transition-all hover:scale-105
                `}
                >
                    ログイン
                </button>
                <button 
                onClick={handleSignUp}
                className={`px-3 py-2 text-2xl border-[0.5px] border-white rounded-lg text-center hover:opacity-90
                bg-sky-700 text-white  duration-300 transition-all hover:scale-105 ${kiwi_Maru.className}
                `}
                >
                    新規登録
                </button>
            </div>
            <p className={`flex justify-center mb-2 text-lg ${kiwi_Maru.className} text-black`}>
                {
                    state.message == "" ? "　" :state.message
                }
            </p>
            
            
        </div>
        </main>
        
    </div>
  )
}

export default Page