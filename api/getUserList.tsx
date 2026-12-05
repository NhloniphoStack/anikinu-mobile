import { authClient } from "../lib/auth-client"
import type { MyListAnime } from "../components/mylist-card"


const localhost = 'https://anikinu-mobile-api.onrender.com'

const url = localhost


export async function getUserList(): Promise<MyListAnime[] | undefined>{
    const cookie = await authClient.getCookie()
    try{
        const res = await fetch(`${url}/api/me/list`, {
            method: 'GET',
            credentials: 'omit',
            headers: {
                'Content-Type': 'application/json',
                Cookie: cookie
            }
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