import MainPage from '@/components/MainPage'
import { Product } from '@/types/products'
import { cookies } from 'next/headers'
import _pick from 'lodash/pick'
import _groupBy from 'lodash/groupBy'
 
export default async function Page() {
  const cookieStore = await cookies()
  const customerName = cookieStore.get('customerName')
  const productsResponse = await fetch(`https://nfs-api.onrender.com/products`)
  const productsData = await productsResponse.json()
  const productsList: Product[] = productsData
    .map((product: Product) => ({ ...product, id: product?._id }))
    .map((product: Product) => _pick(product, ['id', 'name', 'description', 'price', 'imgSrc', 'category']))
  const products = _groupBy(productsList, 'category')
  return <MainPage customerName={customerName ? customerName.value : null} products={products} />
}