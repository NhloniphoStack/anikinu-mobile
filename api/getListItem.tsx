import { authClient } from "../lib/auth-client";



const url = 'https://anikinu-mobile-api.onrender.com'


import type { Anime } from "../types";

export async function getListItem(id: string): Promise<Anime[] | undefined>{
    const cookies = await authClient.getCookie()
    try{
        const res = await fetch(`${url}/api/me/list/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Cookie: cookies
            },
            credentials: 'omit'
        })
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