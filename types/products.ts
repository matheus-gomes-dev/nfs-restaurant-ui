export interface Product {
  id: string;
  _id?: string;
  name: string;
  description: string;
  price: number;
  imgSrc: string;
  category: 'lanches' | 'açaí' | 'bebidas';
}