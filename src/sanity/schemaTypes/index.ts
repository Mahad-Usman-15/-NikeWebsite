import { type SchemaTypeDefinition } from 'sanity'
import { productSchema } from './product' // Adjust if it's in a different folder
import {orderschema}from "./order"
export const schema: { types: SchemaTypeDefinition[] } = {
  types: [productSchema,orderschema],
}
