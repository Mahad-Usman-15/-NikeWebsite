import { createClient } from "next-sanity";


const client = createClient({
    projectId : "2vgpspyx" , 
    dataset : "production" ,
    useCdn : true , 
    apiVersion : "2025-02-06"
})
type Params={
    params?:{
        id?:string
        name?:string
    }
}
export default async function sanityFetch({query, params = {}}:{query : string , params?:Params}){
    return await client.fetch(query,params)
}