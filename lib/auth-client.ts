import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";


export const authClient = createAuthClient({
    baseURL: "https://anikinu-mobile-api.onrender.com",
    plugins: [
        expoClient({
            scheme: "anikinumobile",
            storagePrefix: "anikinumobile",
            storage: SecureStore,
        })
    ]
});