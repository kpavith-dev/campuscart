export function getAvailability(stock: number | null): string {
    if (stock === null) return 'Availability unknown'
    if (stock > 0) return 'In stock'
    return 'Out of stock'
}