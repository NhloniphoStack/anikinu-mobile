import {View, Text, Pressable, Alert, Modal} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import {User} from 'lucide-react-native'
import { router } from 'expo-router'
import AuthReminder from '../../../../components/auth-reminder'
import { authClient } from '../../../../lib/auth-client'
import { ArrowUpRight, CheckCircle } from 'lucide-react-native'
import { useState, useTransition } from 'react'
import * as Haptics from 'expo-haptics';
import ToastNotification from '../../../../components/toast-notification'
import * as WebBrowser from 'expo-web-browser';
export default function ProfileScreen(){

     const {data: session} =  authClient.useSession()

     const [isPending, startTransition] = useTransition()
     const [isNotification, setNotification] = useState(false)
     const [modalVisible, setModalVisible] = useState(false)
     async function handleAlert(){
      Haptics.impactAsync(
        Haptics.ImpactFeedbackStyle.Light
      )
           setModalVisible(prev => !prev)
     }

     async function handleLogOut(){
            setModalVisible(false)
             setNotification(true)
             if(isNotification){
              Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Success
              )
             }
            startTransition(async() => {
            try{
                
               const {error} = await authClient.signOut();

               if(error){
                return Alert.alert("Failed to Log out", "Something went wrong")
               }

             

              setTimeout(() => {
                setNotification(false)
              }, 9000)

            }catch(error){
              setNotification(false)
              Alert.alert("Failed to Log out", "Something went wrong")
              console.log(error)
            }
           })
     }

     if(!session){
      return(
        <SafeAreaView className='flex-1  px-6 bg-black'>
             <AuthReminder />

        </SafeAreaView>
      )
     }

     
  async function openBrowser(){

    await WebBrowser.openBrowserAsync('http://anikinu.netlify.app')
    
   }
   
    return ( 
           <SafeAreaView className='flex-1  px-6 bg-black'>
           <Text className='font-extrabold text-[2.4rem] text-white font-poppins'>Profile</Text>
           {isNotification &&
             <ToastNotification 
             message='Your saved list is safe in your account'
             title={`You've been logged out`}
              isSuccess={true}/>}
          
           {session && 
           <>
            {false && <View className='bg-[#17171F] mb-2 flex-row items-center gap-3 border border-[#252531] p-5 rounded-[20px]'>
             <CheckCircle size={31} color="#FF6B9D"/>
             <View >
              <Text className='text-white text-[1.3rem]'>Welcome, {session?.user.name}</Text>
              <Text className='text-[#797777] text-[1.1rem]'>4 saved anime synced to your account</Text>
             </View>
            </View>}

            
           <View className='flex-row gap-4 mt-8 bg-[#252531] border border-[#252531] p-5 rounded-[20px]'>
          <View className='bg-[#FF6B9D] items-center justify-center rounded-full h-[70px] w-[70px] text-center'>
            <Text className='text-[2.7rem] text-center font-[900] font-poppins'>{session.user.name[0].toUpperCase()}</Text>
          </View>

          <View >
            <Text className='text-white font-poppins font-bold text-[1.8rem]'>
              {session.user.name}
            </Text>

            <Text className='text-[#7f7e7e] text-[1.5rem]'>
              {session.user.email}
            </Text>
          </View>
           </View>
           <Pressable onPress={openBrowser} className='border-y mt-5 justify-between items-center flex-row p-5 rounded-lg border-[#3a3939]'>
                <Text className='text-white text-[1.4rem]'>Visit the site</Text>
                <ArrowUpRight size={20} color="#6c6c6c"/>
           </Pressable>
           
           <Pressable onPress={openBrowser} className='border-b  justify-between items-center flex-row p-5 rounded-lg border-[#3a3939]'>
                <Text className='text-white text-[1.4rem]'>Send feedback</Text>
                 <ArrowUpRight size={20} color="#6c6c6c"/>
           </Pressable>

           <Pressable onPress={handleAlert}  className='border-y  justify-between items-center flex-row p-5 rounded-lg border-[#3a3939]'>
                <Text className='text-[#FF6B9D] font-bold text-[1.4rem]'>Log out</Text>
                 
           </Pressable>
           </>}

           <Modal animationType='fade' visible={modalVisible}   transparent={true}>
            <View className='flex-1 bg-black/60   items-center justify-center '>
                <View className='bg-[#252531] items-center justify-center rounded-[20px] gap-2 m-[20px] p-[25px] elevation-[8px]'>
                  <Text  className='text-[1.6rem] text-white font-extrabold font-poppins'>
                    Log out?
                  </Text>

                  <Text className='text-[#6e6e6e] mt-1 text-[1.2rem]'>
                    Your saved anime stay safe in your account.
                    Log in again anytime to see them
                  </Text>

                  <View className='flex-row w-full mt-4 gap-4'>
                    <Pressable onPress={handleAlert} className='bg-transparent w-full p-4 rounded-[10px] border max-w-[150px] border-[#3a3a3a]'>
                      <Text className='text-center text-white'>Cancel</Text>
                    </Pressable>

                    <Pressable onPress={handleLogOut} className='bg-[#FF6B9D] w-full h-[50px] p-4 rounded-[15px]  max-w-[150px] '>
                      <Text className='text-center text-[1.2rem] font-bold'>Logout</Text>
                    </Pressable>
                  </View>
                </View>
            </View>
           </Modal>
           </SafeAreaView>
    )
}