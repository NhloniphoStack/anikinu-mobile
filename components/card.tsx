import {View, Pressable, Text} from 'react-native'
import type { Anime } from '../types'
import { Image } from 'react-native'
import { Link, router } from 'expo-router'
import { LucideStar } from 'lucide-react-native'
type CardProps = {
    anime?: Anime
    size?: number
    height?: number
}

export default function Card({anime, size = 150, height = 200}: CardProps){

    if(!anime ){

        return(
        <View style={{width: size, height: height}} className=" rounded-[20px] bg-gray-500">

        </View>

    )

    }

    function handleRedirect(){
        router.push(`/details/${anime?.id}`)
    }

    return (
        <View >
            <Pressable
             onPress={handleRedirect}
            >
              <Image style={{width: size, height: height}}  source={{uri: anime.cover_image}}  className='rounded-[20px]'/>
              <View className='bg-[#2b2b2bcc] absolute left-2 top-3 justify-start pl-[10px] gap-1 flex-row min-w-[70px] items-center rounded-full text-center'>
                <LucideStar fill="white" strokeWidth={0} color='white' size={20}/>
                <Text className='text-white text-center  text-[1.2rem]'>{anime.average_score ? (anime?.average_score / 100 * 10).toFixed(1) : 0}</Text>
              </View>
            </Pressable>
          
        </View>
    )
    
}