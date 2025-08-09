import { defineQuery} from "next-sanity";


    export const allProducts = defineQuery(`
       *[_type == "product"]{
  _id,
  productName,
  price,
  category,
  inventory,
  colors,
  slug,
  status,
  description,
  "imageUrl": image.asset->url
}`)
export const fourproducts=defineQuery(`
  *[_type == "product"][0..5]{
  _id,
  productName,
  price,
  category,
  inventory,
   slug,
  colors,
  status,
  description,
  "imageUrl": image.asset->url
  }
  `)
