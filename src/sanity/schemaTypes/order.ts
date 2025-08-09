

export const orderschema={
name:"order",
title:"Order",
type:"document",
fields:[
    {
        name:"Firstname",
        title:"First name",
        type:"string"
    },
     {
        name:"Lastname",
        title:"Last name",
        type:"string"
    },
     {
        name:"Address",
        title:"Address",
        type:"string"
    },
     {
        name:"City",
        title:"City",
        type:"string"
    },
     {
        name:"Postalcode",
        title:"Postal code",
        type:"number"
    },
     {
        name:"Phone",
        title:"Phone",
        type:"number"
    },
      {
        name:"cartItems",
        title:"Cart Items",
        type:"array",
        of:[{type:"reference",to:{type:"product"}}]
    },
    {
      name: 'total',
      title: 'Total',
      type: 'number',
    },
    {
        name:"status",
        title:"Status",
        type:"string",
        options:{
            list:[
            {title:"Pending",value:"pending"},
            {title:"Success",value:"success"},
            {title:"Dispatch",value:"dispatched"},

        ],
        layout:"radio"
        },
       initialvalue:"pending"

    }
]
}