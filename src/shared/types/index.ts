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

  category: {
    _id: string;
    name: string;
    image: string;
  };
}

export type Coordinates = {
  latitude: number;
  longitude: number;
};
