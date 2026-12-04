import {View, Text, TextInput} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import RegisterForm from '../../../components/register-form'
export default function SignUp(){
    return (
        <SafeAreaView className='bg-black  flex-1 px-4'>
            <View className='justify-center items-center mt-8 text-center'>
                <Text className='text-[2.3rem] text-center font-extrabold text-white font-poppins'>
                Create your account
            </Text>
            <Text className='text-[#767474] text-center text-[1.1rem]'>
                Save anime and keep your list on
                every device
            </Text>
            </View>
           <View className='mt-6'>

              <RegisterForm />
            </View> 

            


        </SafeAreaView>
    ) 
}