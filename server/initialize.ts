import { createStorefrontSeed } from '../shared/commerce';
import { openDatabase } from './database';

const store = openDatabase(process.env.HBN_DB, createStorefrontSeed);
const { products, skus, profiles, activities } = store.read();
console.table({
  products: products.length,
  skus: skus.length,
  profiles: profiles.length,
  events: activities.length,
});
store.close();
