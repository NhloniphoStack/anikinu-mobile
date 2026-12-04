

import {View, Text, TextInput} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import LoginForm from '../../../components/login-form'
export default function SignIn(){
    return (
        <SafeAreaView className='bg-black flex-1 px-4'>
           <View className='mt-16'>
            <View className='justify-center items-center mt-8 text-center'>
                <Text className='text-[2.3rem] text-center font-extrabold text-white font-poppins'>
                Welcome back
            </Text>
            <Text className='text-[#767474] text-center text-[1.1rem]'>
                Log in to see your saved anime
            </Text>
            </View>
            
             <LoginForm />
            </View> 

          
        </SafeAreaView>
    ) 
}