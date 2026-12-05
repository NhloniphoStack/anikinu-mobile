import { Platform } from "react-native"
import type { Anime } from "../types";


const androidurl = `http://10.0.2.2:8000`



const localhost = 'https://anikinu-mobile-api.onrender.com'

const url = localhost



export async function getTopRatedAnime(): Promise<Anime[] | undefined>{
    try{
        const res = await fetch(`${url}/api/anime/top-rated`)
        if(!res.ok){
            throw new Error('Failed to Fetch top rated')
            return;
        }
        
        const data = await res.json()
        return data
    }catch(error){
         throw error
    }
}