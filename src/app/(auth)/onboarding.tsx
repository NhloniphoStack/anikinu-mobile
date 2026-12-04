import { SafeAreaView } from "react-native-safe-area-context";

import {Text, View, Pressable, Image} from 'react-native'
import { Link, router } from 'expo-router'
const image1 = require('../../../assets/images/kawai2.png')

export default function AuthOnBoarding(){

    function handleRedirect(){
       router.push('/(auth)/sign-up')
    }
   
   
    return (
        <SafeAreaView className="flex-1 justify-center items-center bg-black">
            <Image className="w-[350px] h-[300px]"  source={image1} />
             <Text className="text-white text-[2.4rem] font-poppins font-extrabold">Get started</Text>
             <Text className={
                `text-[#9d9d9d] 
                text-[1.1rem]
                text-center 
                max-w-[370px]
                `
                }>
                Create a free account to
                 save anime and keep your list on every device
            </Text>

            <View className="w-full max-w-[380px] mt-4">
                <Pressable onPress={handleRedirect} className='bg-[#FA699A] w-full  rounded-[20px] justify-center items-center  h-[67px]'>
                <Text className='text-black text-center text-[1.6rem] font-bold'>Sign up with email</Text>
                </Pressable>
            </View>

            <Text className="text-[#9d9d9d] text-[1.3rem] mt-8">
                Already have an account?
                <Link  href="/(auth)/sign-in">
                <Text className="text-[#FA699A] font-bold">Log in</Text>
                </Link>

                
            </Text>

            <Text className="text-[#9d9d9d] text-[0.9rem] mt-8">
                    By continuing, you agree to the Terms and Privacy Policy.
                </Text>
        </SafeAreaView>
    )
}
