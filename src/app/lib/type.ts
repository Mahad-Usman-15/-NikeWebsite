export type Product={
    _id:number
    productName:string
    _type:"product";
    imageUrl:string
    inventory:number
    price:number
    description:string
   colors:string[]
   status:string,
   slug:{
    _type:"slug",
    current:string
   }
}