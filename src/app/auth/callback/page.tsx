"use client"
import { supabase } from '@/supabase/Client'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

const Page = () => {
    const router = useRouter()
    useEffect(()=>{
        const handleSessionCheck = async ()=>{
            const {data : sessionData} = await supabase.auth.getSession();
            const user = sessionData.session?.user;
            console.log(user!.id);
            if(!user) return router.push("/login")
            const {data:profile,error} = await supabase.from("user_profiles").select("*").eq("id",user.id).single()
            if(error || !profile?.name || !profile?.grade || !profile?.class || !profile?.number){
                console.log("新規登録 or 空欄あり")
                return router.push("/auth/set_profile")
            }
            router.push("/")
        }
        handleSessionCheck()
    },[router])
  return (
    <div className='m-auto'>
        処理中...
    </div>
  )
}

export default Page