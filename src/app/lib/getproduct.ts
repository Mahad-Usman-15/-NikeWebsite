import { client } from "@/sanity/lib/client"
import { groq } from "next-sanity"
import type { Product } from "./type";
export async function getProducts(slug: string): Promise<Product | null> {
  return client.fetch(
    groq`*[_type=="product" && slug.current==$slug][0]{
      _id,
      productName,
      price,
      category,
      inventory,
      colors,
      status,
      description,
      "imageUrl": image.asset->url,
      slug
    }`,
    { slug }
  );
}