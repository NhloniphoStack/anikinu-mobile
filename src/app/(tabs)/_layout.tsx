import { Tabs } from "expo-router"
import {Home, LayoutGrid, User, List} from 'lucide-react-native'
import { SafeAreaProvider } from "react-native-safe-area-context"
import {StatusBar} from 'expo-status-bar'
import { authClient } from "../../../lib/auth-client"
export default function TabsLayout(){
    const tabsStyle = {
        backgroundColor: "rgba(35, 35, 40, 0.85)",
        position: 'absolute',
        bottom: 40,
        left: 20,
        right: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        height: 65,
        elavation: 8,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 20,
        borderWidth: 1,
        borderTopWidth: 1
       

    }

    const {data: session} = authClient.useSession()


    return (
        <SafeAreaProvider>
            <StatusBar style="light" />
        <Tabs screenOptions={{
            headerShown: false,
            tabBarStyle: tabsStyle,
            tabBarLabelStyle: {
                fontFamily: 'font-roboto'
            },
            tabBarActiveTintColor: '#FA699A',
            tabBarInactiveTintColor: 'gray'
            }}>
            <Tabs.Screen name="index" options={{
                title: 'Home', tabBarIcon: ({color, size}) => <Home size={size} color={color}/>
                }}/>

            <Tabs.Screen name="browse" options={{
                title: 'Browse', tabBarIcon: ({color, size}) => <LayoutGrid size={size} color={color}/>
                }}/>

            <Tabs.Screen name="my_list" options={{
                title: 'My List',
                tabBarIcon: ({color, size}) => <List size={size} color={color} />
            }} />

   
            <Tabs.Screen name="profile" options={{
                title: 'Profile',
                tabBarIcon: ({color, size}) => <User size={size} color={color} />
            }} />


        
        </Tabs>
        </SafeAreaProvider>
    )
}