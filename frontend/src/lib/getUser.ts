import axios from "axios";
import { apiClient } from "./apiClient";

async function getUser(){
    try {
        const res = await apiClient.get("/api/auth/me")
        const userData = res.data.user
        return userData
    } catch (error) {
        
    }
}

export default getUser