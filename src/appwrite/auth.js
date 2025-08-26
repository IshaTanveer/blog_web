import conf from "../Conf/Conf";
import { Client, Account, ID } from "appwrite";


export class AuthService {
    client = new Client()
    account
    constructor(){
        this.client
            .setEndpoint(conf.appwrite_url) 
            .setProject(conf.appwrite_project_id); 
        this.account = new Account(this.client);
    }
    async createAcount({email, password, name}){
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name)
            if (userAccount) {
                //call another metthod, q k hum chahte hn seedha login hi ho jaye 
                return this.loginUser({email, password})
            } else {
                return userAccount
            }
        } catch (error) {
            throw error
        }
    }
    async loginUser({email, password}){
        try {
            return await this.account.createEmailPasswordSession(email, password)
        } catch (error) {
            throw error
        }
    }
    async getCurrentUser({}){
        try {
            return await this.account.get()
        } catch (error) {
            console.log("Appwrite scervice :: getCurrentUser :: error : ", error)
        }
        return null
    }
    async logoutUser({}){
        try {
            return await this.account.deleteSessions()
        } catch (error) {
            console.log("Appwrite scervice :: logoutUser :: error : ", error)
        }
    }
} 


//let export the objec because every files gonna need to create object to acces class's function anyway
const authService = new AuthService()
export default authService