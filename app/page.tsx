import MainPage from '@/components/MainPage'
import { cookies } from 'next/headers'
 
export default async function Page() {
  const cookieStore = await cookies()
  const customerName = cookieStore.get('customerName')
  return <MainPage customerName={customerName ? customerName.value : null} />
}