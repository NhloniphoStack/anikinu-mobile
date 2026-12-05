import { Text, View, StyleSheet, Pressable, TextInput, ScrollView, ActivityIndicator } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect } from "react";
import { router } from "expo-router";
import Logo from "../../../components/logo";
import { SafeAreaView } from "react-native-safe-area-context";
import CategoryRow from "../../../components/category-row";
import type { Anime } from "../../../types"
import { getTrendingAnime } from "../../../api/getTrendingAnime";
import { getTopRatedAnime } from "../../../api/getTopRatedAnime";
import {useState} from 'react'
import { useQuery } from "@tanstack/react-query";
import Pill from "../../../components/pill";
import HomeSections from "../../../components/home-sections";
import SearchResults from "../../../components/search-results";
import getAnimeBySearch from "../../../api/getAnimeBySearch";
import ErrorScreen from "../../../components/error";
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.setOptions({
  duration: 1000,
  fade: true,
})

export default function Index() {
  
  const genres = ['Action', 'Fantasy', 'Romance','Drama', 'Comedy', 'Mystery']
    
   const [isSearch, setIsSearch] = useState<boolean>(false)
   const [searchQuery, setSearchQuery] = useState("")
   const [debouncedQuery, setDebouncedQeury] = useState("")

   const trendingAnime =  useQuery({
    queryKey: ['trending'],
    queryFn: getTrendingAnime,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000
   })


   const topRatedAnime = useQuery({
    queryKey: ['top-rated'],
    queryFn: getTopRatedAnime,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000
   })

   const searchData = useQuery({
      queryKey: ['search', debouncedQuery],
      queryFn: async() => getAnimeBySearch(debouncedQuery),
      enabled: !!debouncedQuery
        })


   useEffect(() => {
     const clear = async() => await AsyncStorage.clear()
     
    
    const checkOnBoard = async() => {
      const onBoard = await AsyncStorage.getItem("onBoard")
     const isOnBoard = onBoard ? JSON.parse(onBoard) : null
       
      
      if(!isOnBoard){
          router.replace('/onboarding')
      }
      
    }

       checkOnBoard()

   }, [])


   useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQeury(searchQuery.trim())
    } ,400)

    return () => clearTimeout(timer)
   }, [searchQuery])

   
   
    if(trendingAnime.isError || topRatedAnime.isError){
         return <ErrorScreen />
    }


   if(trendingAnime.isPending || topRatedAnime.isPending){
    return(
      <SafeAreaView className="flex-1 items-center justify-center bg-black px-6">
        <ActivityIndicator color="#FA699A"  size="large" />
      </SafeAreaView>
    )
   }
  

    

   
  

    function handleSearch(text: string){
    setSearchQuery(text)
  
      
   }

   
  
 
  return (
      <SafeAreaView  className="flex-1 bg-black  px-6">
      <ScrollView showsVerticalScrollIndicator={false}>
               <Text className={`text-[2.2rem] font-bold text-[#FA699A]`}>ani<Text className="text-white">kinu</Text></Text>
               
               
               
               <View className="mb-32">
                <TextInput
                value={searchQuery}
                onChangeText={handleSearch}
                placeholderTextColor="white"
                 className="bg-[#2f2e2e] text-[1.6rem] mt-3 pl-4 h-[4.4rem] text-white rounded-[1.4rem] " placeholder="Search anime"/>
                 
              
               {searchQuery.trim().length === 0 ? <HomeSections genres={genres} 
               trendingAnime={trendingAnime.data}
                topRatedAnime={topRatedAnime.data}/> :
                <SearchResults anime={searchData.data}/>
              
              }

              

               </View>

               
        </ScrollView>
      </SafeAreaView>
  );
}




