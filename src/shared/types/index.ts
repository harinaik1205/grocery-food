export interface ProductItemType {
  id: number;
  name: string;
  image: string;
  price: number;
  discountPrice: number;
  quantity: string;
}

export interface ProductType {
  _id: string;
  name: string;
  image: string;
  price: number;
  discountPrice: number;
  quantity: string;
  count?: number;
  category: {
    _id: string;
    name: string;
    image: string;
  };
}
