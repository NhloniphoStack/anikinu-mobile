import '../../global.css'
import { Stack } from "expo-router";
import  {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import {useFonts} from 'expo-font' 
export default function RootLayout() {
  const [loaded] = useFonts({
    Roboto: require('../../assets/fonts/Roboto-Regular.ttf'),
    Poppins: require('../../assets/fonts/Poppins-Regular.ttf'),
    Plus_Jakarta: require('../../assets/fonts/PlusJakartaSans-Regular.ttf')
  })

  const queryClient = new QueryClient()

  if(!loaded) return null
  
  return (
    <QueryClientProvider client={queryClient}>
      <Stack  screenOptions={{headerShown: false}}/>
    </QueryClientProvider>
  );

  
}
