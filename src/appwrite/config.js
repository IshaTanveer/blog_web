import { use } from "react";
import conf from "../Conf/Conf";
import { Client, Databases, Storage, Query, ID } from "appwrite";

export class DatabaseSerice{
    client = new Client()
    databases 
    storage 
    constructor(){
        this.client
            .setEndpoint(conf.appwrite_url)
            .setProject(conf.appwrite_project_id)
            this.databases = new  Databases(this.client)
        this.storage = new Storage(this.client)
    }
    async makePost({title, slug, content, image, status, userId}){
        try {
            return await this.databases.createDocument(
                conf.appwrite_database_id,
                conf.appwrite_collection_id,
                slug,   //using slug as document id
                {
                    title,
                    content,
                    image,
                    status,
                    userId
                }
            )
        } catch (error) {
            console.log("Appwrite database scervice :: makePost :: error : ", error)
        }
    }
    async updatePost(slug, {title, content, image, status}){ 
        //gimme a slug so i can see which post we updating, 
        // also no need of userid coz only the user posted it canupdate it, so whatss the point of updating userId
        try {
            return this.databases.updateDocuments(
                conf.appwrite_database_id,
                conf.appwrite_collection_id,
                slug,
                {
                    title,
                    content,
                    image,
                    status
                }
            );
        } catch (error) {
            console.log("Appwrite database scervice :: updatePost :: error : ", error)
        }
    }
    async deletePost(slug){
        try {
            return this.databases.deleteDocuments(
                conf.appwrite_database_id,
                conf.appwrite_collection_id,
                slug
            )
            return true
        } catch (error) {
            console.log("Appwrite database scervice :: deletePost :: error : ", error)
            return false
        }
    }
    async getPost(slug){
        try {
            return this.databases.getDocument(
                conf.appwrite_database_id,
                conf.appwrite_collection_id,
                slug
            )
            return true
        } catch (error) {
            console.log("Appwrite database scervice :: getPost :: error : ", error)
            return false
        }
    }
    async listPosts(queries = [Query.equal('status', 'active')]){ //Query.equal("title", ["Iron Man"])
        try {
            return this.databases.listDocuments(
                conf.appwrite_database_id,
                conf.appwrite_collection_id,
                queries, //you can apply queries only o indexes
            )
            return true
        } catch (error) {
            console.log("Appwrite database scervice :: listPosts :: error : ", error)
            return false
        }
    }

    //-----File Upload Services-----------------------------------------------------------------------------------

    async uploadFile(file){
        try {
            return await this.storage.createFile(
                conf.appwrite_bucket_id,
                ID.unique(), // fileId
                file
            )
            return true
        } catch (error) {
            console.log("Appwrite database scervice :: uploadFile :: error : ", error)
            return false
        }
    }
    async deletFile(fileId){
        try {
            return await this.storage.deleteFile(
                conf.appwrite_bucket_id,
                fileId
            )
            return true
        } catch (error) {
            console.log("Appwrite database service :: deletFile :: error : ", error)
        }
    }
    getFilePreview(fileId){
        return this.storage.getFilePreview(
            conf.appwrite_bucket_id,
            fileId
        )
    }

}


const databaseService = new DatabaseSerice()
export default databaseService