import type { Product } from '../types/product'

type ProductCardProps = {
    product: Product
}

function getAvailability(stock: number | null): string {
    if (stock === null) return 'Availability unknown'
    if (stock > 0) return 'In stock'
    return 'Out of stock'
}

export function ProductCard({ product }: ProductCardProps) {
    return (
        <article>
            <h2>{product.name}</h2>
            <p>LKR {product.priceLkr}</p>
            <p>{getAvailability(product.stock)}</p>
        </article>
    )
}