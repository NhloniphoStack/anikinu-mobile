import { View, Text } from "react-native"
import { CheckCircle } from "lucide-react-native"


type ToastNotificationProps  ={
    title: string
    message?: string
    isSuccess: boolean
}
export default function ToastNotification({title, message, isSuccess}: ToastNotificationProps){
    return (
        <View className='bg-[#252531] mb-2 flex-row items-center gap-3 border border-[#252531] p-5 rounded-[20px]'>
             {isSuccess && <CheckCircle size={31} color="#FF6B9D"/>}
             <View >
              <Text className='text-white text-[1.3rem]'>{title}</Text>
              <Text className='text-[#797777] text-[1.1rem]'>{message}</Text>
             </View>
        </View>
    )
}