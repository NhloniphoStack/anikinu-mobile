import { View, Text, Pressable } from "react-native";
import {router} from 'expo-router'
import { SafeAreaView } from "react-native-safe-area-context";

export default function ErrorScreen(){
    return (
        <View className="items-center  bg-black flex-1   justify-center">
            <View className="w-[60px] text-center items-center justify-center  rounded-full bg-[#464646] h-[60px]">
                    <Text className="text-white font-extrabold text-[2rem] text-center">!</Text>
                </View>
                <Text className="text-[2rem]  font-poppins text-white">Something went wrong</Text>
                <Text className="text-[#ababab] mb-4 text-center">
                        we couldn't load load this right now. Check your connection

                </Text>
                <Pressable onPress={() => router.replace('/(tabs)')} className="bg-[crimson] text-white p-2 py-4 px-8 rounded-[20px]">
                    
                    <Text className="text-white font-bold">Go back Home</Text>
                </Pressable>
        </View>
    )
}