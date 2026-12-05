import { Platform } from "react-native";
import type { Anime } from "../types";



const androidurl = `http://10.0.2.2:8000`

const localhost = 'https://anikinu-mobile-api.onrender.com'

const url = localhost



export async function getTrendingAnime(): Promise<Anime[] | undefined>{
    try{
        const res = await fetch(`${url}/api/anime/trending`)
        if(!res.ok){
            throw new Error('Failed to Fetch trending')
            return;
        }
        
        const data = await res.json()
        return data
    }catch(error){
         throw error
      
    }
}