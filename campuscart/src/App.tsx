import { ProductCard } from './components/ProductCard'
import { products } from './data/products'

function App() {
  return (
    <main>
      <h1>CampusCart</h1>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </main>
  )
}

export default App