import {FlatList, Text, View} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import GenreTile from '../../../../components/genre-tile'

export default function Browse(){
    const genres = ['Action', 'Fantasy', 'Romance','Drama', 'Comedy', 'Mystery', 'Ecchi']
    return (
         <SafeAreaView className='flex-1 px-4 bg-black'>
             <Text className='text-[3rem] font-semibold text-white font-plus_jakarta'>Browse</Text>
             <Text className='text-gray-500 text-[1.3rem]'>Pick a genre to explore</Text>

             <View className='mt-4'>
                <FlatList 
                data={genres}
                numColumns={2}
                contentContainerStyle={{gap: 14}}
                columnWrapperStyle={{gap: 14}}
                 renderItem={({item}) => <GenreTile genre={item}/>}  />
             </View>
         </SafeAreaView>
    )
}