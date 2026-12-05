
import { View, Pressable, Image, Text } from "react-native"
import { LucideStar } from "lucide-react-native"
import { router } from "expo-router"


export type MyListAnime = {
       user_id: string
 status: string
 anime_id: number
 title_english: string
 title_romaji: string
 cover_image:  string
}

type MyListCardProps = {
    anime: MyListAnime
    size?: number
    height?: number
}
export default function MyListCard({anime, size = 150, height = 200}: MyListCardProps){

    function handleRedirect(){
        router.push(`/details/${anime?.anime_id}`)
    }

    return (
         <View className="w-full max-w-[180px] flex-wrap overflow-hidden">
            <Pressable
             onPress={handleRedirect}
            >
              <Image style={{width: size, height: height}}  source={{uri: anime.cover_image}}  className='rounded-[20px]'/>
              <Text numberOfLines={2} className="text-white flex-wrap font-bold text-[1.1rem]">{anime.title_english ?? anime.title_romaji}</Text>
            </Pressable>
          
        </View>
    )
}

/*
00:18:06.067 
 [
 {
 user_id: 'BLcrBLMAS1ndn400FVO1QBEsvlqY6eiA',
 status: 'PLANNING',
 anime_id: 2389,
 title_english: 'Firefly Wedding',
 title_romaji: 'Hotaru no Yomeiri',
 cover_image: 
 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx205909-DM0fAzNQulod.jpg'
 },
 {
 user_id: 'BLcrBLMAS1ndn400FVO1QBEsvlqY6eiA',
 status: 'PLANNING',
 anime_id: 1633,
 title_english: 'STEEL BALL RUN JoJo\'s Bizarre Adventure 2nd - 3rd STAGE',
 title_romaji: 'JoJo no Kimyou na Bouken: Steel Ball Run - 2nd & 3rd STAGE',
 cover_image: 
 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx210482-P1VNKbqdJ6Zj.jpg'
 }
 ]
00:18:04.300 | +2 sec 
 undefined 

 */