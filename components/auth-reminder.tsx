
import {View, Text, Pressable} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import {User} from 'lucide-react-native'
import { router } from 'expo-router'

export default function AuthReminder(){

     function handleRedirect(){
        router.push('/(auth)/onboarding')
    }
    return(
        <View style={{width: '100%'}} className='items-center p-6 border border-[#424242] rounded-[25px] w-full bg-[#17171F]  justify-center mt-[140px]'>
            <View className='bg-[#303030] items-center justify-center w-[60px] rounded-full h-[60px]'>
                  <User color="white"/>
            </View>
           
           <Text className='text-center font-poppins font-bold text-[1.9rem]  text-white'>
            Welcome to anikinu
           </Text>

           <Text className='text-[#7d7d7d] mt-3 text-[1.3rem] text-center'>
                Create an account to keep your saved anime on every device
           </Text>

           <View className='mt-10 w-full'>
            <Pressable onPress={handleRedirect} className='bg-[#FA699A] w-full  rounded-[20px] justify-center items-center  h-[67px]'>
                <Text className='text-black text-center text-[1.6rem] font-bold'>Create account</Text>
            </Pressable>

            <Pressable onPress={() => router.push('/(auth)/sign-in')} className='border border-[#8f8e8e] mt-3 w-full  rounded-[20px] justify-center items-center  h-[67px]'>
                <Text className='text-white text-[1.5rem] font-bold'>Login</Text>
            </Pressable>
           </View>
           </View>
    )
}