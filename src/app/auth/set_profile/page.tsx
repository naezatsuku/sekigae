"use client"
import { supabase } from '@/supabase/Client';
import { useRouter } from 'next/navigation';
import React, { useEffect, useReducer, useState } from 'react'
import { CiSaveDown1 } from "react-icons/ci";
type Form = {
    name:string,
    grade:number,
    class:number,
    number:number,
}
type Action = 
|{type:"SET_NAME",payload:string}
|{type:"SET_GRADE",payload:string}
|{type:"SET_CLASS",payload:string}
|{type:"SET_NUMBER",payload:string}
|{type:"init",payload:{name:string,grade:number,class:number,number:number}}
const Page = () => {
    const router = useRouter()
    function reducer (state:Form,action:Action){
        const value = Number(action.payload);
        switch(action.type){
            case "SET_CLASS":
                if(isNaN(value)){
                     return state
                }else{
                    return {...state,class:value}
                }
            case "SET_GRADE":
                if(isNaN(value)){
                     return state
                }else{
                    return {...state,grade:value}
                }
            case "SET_NUMBER":
                if(isNaN(value)){
                     return state
                }else{
                    return {...state,number:value}
                }
            case "SET_NAME":
                const n = action.payload.trim();
                return {...state,name:n}
            case "init" : 
                return action.payload;
        }
    }
    const [state,dispatch] = useReducer(reducer,{name:"",grade:0,class:0,number:0})
    const [userId,setUserId] = useState<string>("");
    useEffect(()=>{
        const fetch = async () =>{
            const {data:sessionData} = await supabase.auth.getSession();
            const user = sessionData.session?.user;
            if(!user){
                alert("時間が経ったもしくは未ログインです")
                return router.push("/auth/login")
            }
            const user_id = user.id;
            console.log(user_id)
            setUserId(user_id)
            const {data:profile,error} = await supabase.from("user_profiles").select("name,grade,class,number").eq("id",user_id).single();
            if(!profile || error){
                alert("あなたのアカウントがありませんでした");
                console.error(error.message)
                //router.push("/auth/login")
            }
            const fData = {
                name:profile?.name || "",
                grade:profile?.grade || 0,
                class:profile?.class || 0,
                number:profile?.number || 0
            }
            console.log(fData);
            dispatch({type:"init",payload:fData})
        }
        fetch();
    },[])
    const handleSubmit = async ()=>{
        console.log(state)
        const {error} = await supabase.from("user_profiles").update(state).eq("id",userId)
        if(error){
            console.log(error.message)
            alert("失敗しました.ログインからやり直しです")
            return router.push("/auth/login")
        }
        alert("成功しました")
    }
  return (
    <div className=''>
        <main className='z-10 flex flex-col items-center justify-center min-h-screen  w-full lg:max-w-xl mx-auto'>
            <div className=' shadow-lg backdrop-blur-md w-full lg:w-lg flex flex-col gap-1 border-[0.5px] border-slate-300 rounded-2xl '>
                <div className='w-full bg-sky-300 rounded-t-2xl'>
                    <p className='text-2xl py-3 text-center font-bold'>プロフィールを入力</p>
                </div>
                <div className='px-4 mt-2'>
                    <p className='underline underline-offset-4 decoration-green-700 decoration-4 '>学年クラス番号</p>
                <div className='flex justify-start text-2xl'>
                    <div className='flex justify-start  '>
                        <input type="text" 
                            value={state.grade || 0} 
                            onChange={(e)=>{dispatch({type:"SET_GRADE",payload:e.target.value})}}
                            className='underline decoration-red-500 underline-offset-4 decoration-2 px-2 py-1 focus:outline-0 w-[4rem] text-center'
                            />
                            
                        <div className='text-center py-1'>年</div>
                    </div>
                    <div className='flex justify-start  '>
                        <input type="text" 
                            value={state.class || 0} 
                            onChange={(e)=>{dispatch({type:"SET_CLASS",payload:e.target.value})}}
                            className='underline decoration-red-500 underline-offset-4 decoration-2 px-2 py-1 focus:outline-0 w-[4rem] text-center'
                            />
                            
                        <div className='text-center py-1'>組</div>
                    </div>
                    <div className='flex justify-start  '>
                        <input type="text" 
                            value={state.number || 0} 
                            onChange={(e)=>{dispatch({type:"SET_NUMBER",payload:e.target.value})}}
                            className='underline decoration-red-500 underline-offset-4 decoration-2 px-2 py-1 focus:outline-0 w-[4rem] text-center'
                            />
                            
                        <div className='text-center py-1'>番</div>
                    </div>
                    
                    
                </div>
                </div>
                <p className='px-4 underline underline-offset-4 decoration-green-700 decoration-4 '>名前</p>
                <div className='flex justify-start text-xl mb-3'>
                        <input type="text" 
                            value={state.name || ""} 
                            onChange={(e)=>{dispatch({type:"SET_NAME",payload:e.target.value})}}
                            className='px-2 py-1 focus:outline-0 w-full text-center'
                            placeholder='名前'
                            />
                            
                </div>
                <div className='flex justify-center mb-2'>
                    <button onClick={handleSubmit} className='flex items-center justify-start bg-green-300 rounded-lg shadow-md duration-300 transition hover:scale-105 hover:opacity-90 px-3 py-2 font-semibold'>
                      <CiSaveDown1 className='mr-2 text-black font-bold' />
                      保存する
                    </button>
                    
                </div>
            </div>
        </main>
        
    </div>
  )
}

export default Page