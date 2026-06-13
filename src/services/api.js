import axios from "axios";

const API =
  "https://cdn.jsdelivr.net/gh/adarshahelvar/NovaCart/products.json";

export async function getProducts() {
  try {
    const response = await axios.get(API);
    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
}