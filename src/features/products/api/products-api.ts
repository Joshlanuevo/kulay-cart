import type { Product } from "@/types/product";

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=20';

// The shape the API sends us - not the shape our app uses.
interface ApiProduct {
    id: number;
    title: string;
    description: string;
    price: number;
}

interface ApiResponse {
    products: ApiProduct[];
}

export async function fetchProducts(): Promise<Product[]> {
    const response = await fetch(PRODUCTS_URL);

    if (!response.ok) {
        throw new Error(`Failed to fetch products (${response.status})`);
    }

    const data = (await response.json()) as ApiResponse;

    // Map the API shape onto our own Product type.
    return data.products.map((item) => ({
        id: String(item.id),
        productName: item.title,
        description: item.description,
        price: item.price,
    }));
}