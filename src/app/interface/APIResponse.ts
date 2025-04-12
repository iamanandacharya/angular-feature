export interface APIResponse {
    products: Product[]
}

export interface Product {
    title: string,
    description: string,
    price: number,
    thumbnail: string,
    category: string
}

export interface TransformedProduct {
    title: string,
    description: string,
    price: number,
    thumbnail: string,
    category: string
}