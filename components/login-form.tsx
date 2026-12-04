

import { Text, View, TextInput, Alert, Pressable, ActivityIndicator } from "react-native"
import { useState, useTransition } from "react"
import { authClient } from "../lib/auth-client";
import { Link } from "expo-router";
import { router } from "expo-router";

export default function LoginForm(){
     const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isPending, startTransition] = useTransition()
     const [isError, setIsError] = useState(false)
    async function handleSubmit(){
        startTransition(async() => {
            try{
                  
                const {error} = await authClient.signIn.email({
                    email,
                    password
                })

                if(error){
                    console.log(error)
                    Alert.alert('Failed to Log in', error.message)
                    return
                }

                  return router.replace('/profile')

            }catch(error){
                console.log(error)
               Alert.alert('Failed to Log in' , 'Something went wrong')
            }
        })
    }
    return(
        <>
         <Text className='text-[#a2a1a1] text-[1.6rem] pl-2 mb-2 '>Email</Text>
            <TextInput
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholderTextColor={`#6b6b6b`} 
            className='bg-[#3b3a3a] text-[1.6rem] pl-6 text-[white] rounded-[15px] h-[60px] w-full' placeholder='example@gmail.com'/>


            <Text className='text-[#a2a1a1] text-[1.6rem] mt-6 pl-2 mb-2 '>Password</Text>
            <TextInput
             onChangeText={setPassword}
            value={password}
            
            placeholderTextColor={`#6b6b6b`} 
            className='bg-[#3b3a3a] text-[1.6rem]  pl-6 text-[white] rounded-[15px] h-[60px] w-full' placeholder='Your secure password'/>

             <View className="w-full max-w-[380px] mt-6">
                <Pressable onPress={handleSubmit} className='bg-[#FA699A] w-full  rounded-[20px] justify-center items-center  h-[67px]'>
                <Text className='text-black text-center text-[1.6rem] font-bold'>
                    {isPending ? <ActivityIndicator size="large" color="white"/>  : 'Log in'}
                </Text>
                </Pressable>
            </View>


            {isError && <View className="rounded-md text-[0.9rem] mt-2 p-2 text-white bg-[#1D1214] border-[1.4px] border-[#56282D]">
             <Text className=" text-[1.5rem]  items-center text-[#d6555f] gap-1">Missing Fields!</Text>
        
           </View>
             }
            <Text className="text-[#9d9d9d] text-center text-[0.9rem] mt-8">
                    By continuing, you agree to the Terms and Privacy Policy.
            </Text>

            <Text className="text-[#9d9d9d] text-center text-[1.3rem] mt-8">
                New here?
                <Link  href="/(auth)/sign-up">
                <Text className="text-[#FA699A] font-bold">Create account</Text>
                </Link>

                
            </Text>
        </>
    )
}