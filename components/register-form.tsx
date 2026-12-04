import { startTransition, useState } from "react"
import { View, Text, TextInput, Pressable, ActivityIndicator, Alert } from "react-native"
import { Link } from "expo-router";
import { useTransition } from "react";
import { authClient } from "../lib/auth-client";
export default function RegisterForm(){

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isPending, startTransition] = useTransition()
    const [isError, setIsError] = useState(false)
    const [formError, setFormError] = useState<string | undefined>("Something went wrong")
   async function handleSubmit(){

    if(!name || !email || !password){
       setIsError(true)
       return;
    }

    startTransition(async() => {
        await new Promise(resolve => setTimeout(resolve, 5000))
         
        try{

           const {error} = await authClient.signUp.email({
            email,
            password,
            name
           })

           if(error){
            setFormError(error?.message as string)
            return
           }

          return Alert.alert('Success', 'You have Created an account!')

        }catch(error){
            console.log(error)
            Alert.alert("Failed to Create Account", formError)
        }
    })
        
    }

    return (
         <>

         <Text className='text-[#a2a1a1] text-[1.6rem] pl-2 mb-2 '>Name</Text>
            <TextInput
            value={name}
            onChangeText={setName}
            placeholderTextColor={`white`} 
            className='bg-[#3b3a3a] text-[1.6rem] pl-6 text-[white] rounded-[15px] h-[60px] w-full' placeholder='Your name'/>


            <Text className='text-[#a2a1a1] text-[1.6rem] mt-6 pl-2 mb-2 '>Email</Text>
            <TextInput
             onChangeText={setEmail}
            value={email}
            keyboardType="email-address"
            placeholderTextColor={`white`} 
            className='bg-[#3b3a3a] text-[1.6rem] pl-6 text-[white] rounded-[15px] h-[60px] w-full' placeholder='example@gmail.com'/>

            <Text className='text-[#a2a1a1] text-[1.6rem] mt-6 pl-2 mb-2 '>Password</Text>
            <TextInput
            onChangeText={setPassword}
            value={password}
            placeholderTextColor={`white`} 
            className='bg-[#3b3a3a] text-[1.6rem] pl-6 text-[white] rounded-[15px] h-[60px] w-full' placeholder='example@gmail.com'/>
             

            <View className="w-full max-w-[380px] mt-6">
                <Pressable onPress={handleSubmit}  className='bg-[#FA699A] w-full  rounded-[20px] justify-center items-center  h-[67px]'>
                <Text className='text-black text-center text-[1.6rem] font-bold'>
                    {isPending ? <ActivityIndicator size="large" color="white"/>  : 'Create account'}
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
                Already have an account?
                <Link  href="/(auth)/sign-in">
                <Text className="text-[#FA699A] font-bold">Log in</Text>
                </Link>

                
            </Text>
         </>
    )
}


