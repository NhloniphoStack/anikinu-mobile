import { View, Text, ActivityIndicator, FlatList, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BrowseGrid from "../../../../components/browser-grid";
import { getUserList } from "../../../../api/getUserList";
import { useQuery } from "@tanstack/react-query";
import Card from "../../../../components/card";
import {  List } from "lucide-react-native";
import { router } from "expo-router";
import { Link } from "expo-router";
import { authClient } from "../../../../lib/auth-client";
import MyListCard from "../../../../components/mylist-card";
export default function MyListScreen(){
   const {data: session, isPending} = authClient.useSession()
   

    const myList = useQuery({
        queryKey: ['user-anime-list'],
        queryFn: async() => getUserList(),
        staleTime: 0,
         gcTime: 0,
         refetchOnMount: 'always'
    })



   if(!session){
    return (
        <SafeAreaView className="flex-1 items-center justify-center bg-black px-6 text-white">
            <View className="items-center  justify-center">
                <View className="bg-[#282727]  mb-6 items-center justify-center rounded-full w-[60px] h-[60px]">
                    <List size={30} color={'grey'} />
                </View>
                <Text className="text-white font-bold text-[2rem]">
                   Log in to see your list
                </Text>
                <Text className="text-[#6d6d6d] text-[1.2rem] mt-2 mb-2 text-center">
                    Your list is saved in your account, so it follows you to every device.
                </Text>
            </View>

            <View className="items-center justify-center mt-5">
                <Pressable onPress={() => router.push('/(auth)/sign-in')} className="bg-[#fb5e92]  w-[150px] items-center justify-center rounded-full h-[50px] text-center">
                    <Text className="text-black font-bold text-[1.5rem] text-center">
                        Log in
                    </Text>
                </Pressable>

                <Text className="text-[#6d6d6d] mt-4 text-[18px]">New here? <Link className="text-[#fb5e92]" href="/(auth)/sign-up">
                 <Text className="text-[#fb5e92]">Create Account</Text>
                </Link></Text>
            </View>

        </SafeAreaView>
    )
   }
   
    

     if(myList.isPending){
        return <SafeAreaView className="flex-1 items-center justify-center  bg-black">
            <ActivityIndicator color="#FA699A"  size="large" />
        </SafeAreaView>
    }

    
    return (
        <SafeAreaView className="flex-1 bg-black px-6 text-white">
           <Text className="text-white text-[2.5rem] mt-6 font-bold">My List</Text>
           <Text className="text-[#959595]">{myList?.data?.length} anime</Text>
           <View className="mt-4">

             <FlatList 
           showsHorizontalScrollIndicator={false}
           showsVerticalScrollIndicator={false}
           numColumns={2}
          
           contentContainerStyle={{gap: 10}}
           columnWrapperStyle={{gap: 10}}
           data={myList.data}
           renderItem={({item}) => <MyListCard size={180} anime={item}/>}
           />

          {myList.data?.length === 0 && <>
           <View className="items-center  justify-center">
                <View className="bg-[#282727] mt-[150px] mb-6 items-center justify-center rounded-full w-[60px] h-[60px]">
                    <List size={30} color={'grey'} />
                </View>
                <Text className="text-white font-bold text-[2rem]">
                    Your list is empty
                </Text>
                <Text className="text-[#6d6d6d] text-center">
                    Tap 'Add to My List' on any anime to keep it here
                </Text>
            </View>

            <View className="items-center justify-center mt-5">
                <Pressable onPress={() => router.push('/(tabs)/browse')} className="bg-[#fb5e92] w-full max-w-[200px] items-center justify-center rounded-full h-[50px] text-center">
                    <Text className="text-black  text-[1.5rem] text-center">
                        Browse anime
                    </Text>
                </Pressable>
            </View>
            </>}

           </View>
          
        </SafeAreaView>
    )
}