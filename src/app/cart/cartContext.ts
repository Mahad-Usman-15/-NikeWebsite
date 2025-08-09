import type { Product } from "../lib/type";



export const addtocart=(product:Product)=>{
const cart:Product[]=JSON.parse(localStorage.getItem('cart')||'[]')
const existingproductindex=cart.findIndex(item=>item._id===product._id)


// Condition to check whether the cart has products or not
if(existingproductindex >=0){
cart[existingproductindex].inventory+=1;
}
else {
    cart.push({...product,inventory:1})
}   

localStorage.setItem('cart',JSON.stringify(cart));
}




export const removeCart=(productid:number)=>{
let cart:Product[]=JSON.parse(localStorage.getItem('cart')||'[]')
cart=cart.filter((item)=>item._id!==productid)
localStorage.setItem('cart', JSON.stringify(cart));


}


export const updateQuantity = (productid: number, quantity: number) => {
    const cart: Product[] = JSON.parse(localStorage.getItem('cart') || '[]');
    const productIndex = cart.findIndex(item => item._id === productid);

    if (productIndex > -1) {
        cart[productIndex].inventory = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
    }
};
export const useCart=()=>{
    
}

export const getCartItems=()=>{
return JSON.parse(localStorage.getItem('cart')||'[]')


}

