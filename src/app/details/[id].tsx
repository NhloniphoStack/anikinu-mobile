import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {  View, Text, Image, Pressable, ActivityIndicator, FlatList, Alert, ScrollView} from "react-native";
import type { Anime } from "../../../types";
import { SafeAreaView } from "react-native-safe-area-context";
import { getAnimeById } from "../../../api/getAnimeById";
import { useQuery } from "@tanstack/react-query";
import Pill from "../../../components/pill";
import { authClient } from "../../../lib/auth-client";
import {Host, BottomSheet, RNHostView } from "@expo/ui/"
import { ChevronDown } from "lucide-react-native";
import { Check } from "lucide-react-native";
import * as Haptics from 'expo-haptics';
import { BookmarkIcon, Plus } from "lucide-react-native";
import ToastNotification from "../../../components/toast-notification";
import { getListItem } from "../../../api/getListItem";
import ErrorScreen from "../../../components/error";
import { useQueryClient } from "@tanstack/react-query";
import * as WebBrowser from 'expo-web-browser';

export default function AnimeDetails(){
    const {id} = useLocalSearchParams<{id: string}>()
    const {data: session, isPending: isSessionPending} = authClient.useSession()
     const [isPresented, setIsPresented] = useState(false)
     const [seletedOption, setSelectedOption] = useState("")
    const [isSaved, setIsSaved] = useState(false)
    const [isRemovedAlert, setIsRemovedAlert] = useState(false) 
     const [options, setOptions] = useState([{
        value: 'PLANNING',
        label: 'Plan to watch'
     },
     {
        value: 'WATCHING',
        label: 'Watching'
     },
     {
        value: 'COMPLETED',
        label: 'Completed'
     },
     {
        value: 'DROPPED',
        label: 'Dropped'
     },

    ])

    const query = useQueryClient()
    const {data, isPending, isError} = useQuery({
        queryKey: ['anime-details', id],
       queryFn: async() => getAnimeById(id),
       enabled: !!id,
       staleTime: 0,
       gcTime: 0,
       refetchOnMount: 'always'
       
    })

         const myAnimeList = useQuery({
        queryKey: ['anime-list', id],
        queryFn: async() => getListItem(id),
        staleTime: 0,
         gcTime: 0,
         enabled: !!id && !!session && !isSessionPending,
         refetchOnMount: 'always'
    })

   
     useEffect(() => {
  if (myAnimeList?.data) {
    setIsSaved(myAnimeList?.data?.length > 0);
  }
}, [myAnimeList?.data]);


      useEffect(() => {
        if(myAnimeList.data && myAnimeList.data.length > 0){
            setSelectedOption(myAnimeList?.data[0]?.status)
            
        }
      }, [myAnimeList?.data])


    const [isNotification, setIsNotification] = useState(false)
      
     
    if(isPending || (session && myAnimeList?.isPending)){
        return <SafeAreaView className="flex-1 items-center justify-center  bg-black">
            <ActivityIndicator color="#FA699A"  size="large" />
        </SafeAreaView>
    }

     if(isError){
        return <ErrorScreen />
     }

    const active = {
        color: '#f83d7b',
        fontWeight :800
    }

  

   async function handleAdd(){

    const cookies = await authClient.getCookie()
      setIsSaved(true)   

          try{

            const res = await fetch(`http://192.168.1.67:8000/api/me/list`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Cookie: cookies
                },
                credentials: 'omit',
                body: JSON.stringify({
                    animeID: id,
                    status: 'PLANNING'
                })
            })

            setIsNotification(true)

            setTimeout(() => {
                setIsNotification(false)
            }, 4000)

            await query.invalidateQueries({
                queryKey: ['user-anime-list']
            })

          }catch(error){
            setIsSaved(false)
            console.log(error)
          }
    }


   async function handleRemove(){
    const cookies = await authClient.getCookie()
         setIsSaved(false)
         setIsRemovedAlert(true)
           try{

           
                 const res = await fetch(`http://192.168.1.67:8000/api/me/list/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        Cookie: cookies
                    },
                    credentials: 'omit'
                 })

                 

            setTimeout(() => {
                setIsRemovedAlert(false)
            }, 4000)

             await query.invalidateQueries({
                queryKey: ['user-anime-list']
            })

 
           }catch(error){
            setIsSaved(true)
            Alert.alert('Failed to Remove item', 'Something went wrong')
            console.log(error)
           }
   }

    

    function findLabel(value: string){
        const obj = options.find(opt => opt.value === value)
        if(obj?.label === 'Removed from list'){
            return 'Remove'
        }
        return obj?.label
    }
   
   function loadListButton(){
    if(isSaved){
       return (
         <Pressable onPress={handleRemove} className="border bg-[#e42e6b45] w-full rounded-[20px] justify-center gap-2 max-w-[370px] flex-row items-center py-5  border-[#FF6b9d]">
                <Check color="#f83b7a"/>
                <Text className="text-[#f83b7a] font-extrabold text-[1.6rem]">
                    In My List
                </Text>
             </Pressable>
       )
    }else{
            return(
                <Pressable onPress={handleAdd} className="border w-full rounded-[20px] justify-center max-w-[370px] flex-row items-center py-5  border-[#706f6f]">
                <Plus color="white"/>
                <Text className="text-white text-[1.6rem]">
                    Add to my list
                </Text>
             </Pressable>
            )
    }
   }


  async function openBrowser(){

    await WebBrowser.openBrowserAsync('http://anikinu.netlify.app')
    
   }
  
    return (
        <ScrollView showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} className="bg-black">
        <SafeAreaView className="flex-1   bg-black pb-10">
         <View>
            <Image className="w-full h-96 rounded-b-[25px]" 
            source={{
                uri: data?.banner_image ?? data?.cover_image 
                }}/>
          
          
           

            <View className="px-4">
                <Text className="text-white font-semibold mt-3 mb-2  text-[2.1rem]">
                   {data?.title_english ?? data?.title_romaji}
                </Text>
                <View className="flex-row gap-2 ">
                    <Text className="text-[#929090]  text-[1.1rem]">
                        {data?.season_year}  ·
                    </Text>

                    <Text className="text-[#929090] text-[1.1rem]">
                        {data?.episodes ? `${data?.episodes}  episodes ·` : "none"}
                    </Text>

                    <Text className="text-[#929090] text-[1.1rem]">
                        {data?.status}
                    </Text>
                </View>

                <View className="flex-row flex-wrap mt-4 gap-4">
                    {data && data.genres?.map(a => <Pill key={a}  text={a}/>)}
                </View>

                <View>
                    <Text numberOfLines={5} className="text-[#a5a5a5] mb-4 text-[1.2rem] mt-6">
                        {data?.description}
                    </Text>
                </View>
            </View>

             {isNotification &&
              <View className="absolute w-full px-4 bottom-[141px] z-30">
                <ToastNotification isSuccess={true} message="Check your list" title={`Added to your list`}/>
              </View>}

              {isRemovedAlert &&
              <View className="absolute w-full px-4 bottom-[141px] z-30">
                <ToastNotification isSuccess={true} message="Item was removed from list" title={`Removed from your list`}/>
              </View>}

             <View  className="w-full items-center mt-5">
           {session && !myAnimeList.isPending && loadListButton()}
             </View>

            
            <View className="w-full items-center mt-2">

                <Pressable onPress={openBrowser} className="bg-[#FF6b9d] px-20 w-full max-w-[370px]  py-5 rounded-[20px]">
                <Text className="text-center font-semibold"> View on the site</Text>
                
               </Pressable>

            </View>
            
         </View>
         
        
        </SafeAreaView>
        </ScrollView>
    )
}

/*

 <Host>
            <BottomSheet 
           
            snapPoints={['half', 'full']}
            onDismiss={() => setIsPresented(false)}
             isPresented={isPresented} containerColor="#252531">
              <RNHostView >
            
              <View className="w-full py-6 px-2">
                <Text className="text-white text-[1.8rem] font-bold">{isSaved ? 'Change status' : 'Add to your list'}</Text>
                <View className="w-full">
                    <FlatList 
                   
                    contentContainerStyle={{width: '100%', paddingTop: 10}}
                    data={options}
                    renderItem={({item}) => 
                    <Pressable onPress={() => handleSelect(item.value)} className="border-y-[0.5px] flex-row items-center justify-between  w-full border-[#444456]">
                        <Text style={{color: item.value === seletedOption ? '#f83d7b' : "white"}} 
                        className="text-white py-6 font-plus_jakarta text-[1.3rem]">
                            {item.label}
                        </Text>
                       {item.value === seletedOption && <Check color="#f83d7b"/>}
                    </Pressable>}
                    />
                </View>
              </View>
              </RNHostView>
              </BottomSheet>
         </Host>



*/
