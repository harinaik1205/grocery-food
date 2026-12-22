import { RouteProp } from '@react-navigation/native';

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

export type ApiOrderItem = {
  _id?: string;
  id?: string;
  count?: number;
  item?: {
    _id?: string;
    name?: string;
    image?: string;
    price?: number;
    discountPrice?: number;
    quantity?: string;
    category?: string;
  };
};

export type OrderDetails = {
  _id?: string;
  orderId?: string;
  status?: string;
  totalPrice?: number;
  paymentMethod?: string;
  createdAt?: string;
  customer?: { address?: string };
  branch?: { name?: string; address?: string };
  pickupLocation?: { address?: string };
  items?: ApiOrderItem[];
  deliveryFee?: number;
  deliveryWaived?: boolean;
  handlingFee?: number;
  offerSavings?: number;
};

export type OrderItemView = {
  id: string;
  name: string;
  qty: number;
  emoji: string;
  bg: string;
};

export type OrderView = {
  id: string;
  paymentMethod: string;
  address: string;
  items: OrderItemView[];
  itemTotal: number;
  deliveryFee: number;
  deliveryWaived: boolean;
  handlingFee: number;
  totalPaid: number;
  totalSaved: number;
};

export type Product = {
  _id: string;
  name: string;
  image: string;
  quantity: string;
  price: number;
  /** Higher than `price` in the API response, so it is shown struck through. */
  discountPrice?: number;
};

export type OrderItem = {
  _id: string;
  item: Product;
  count: number;
};

/** Only the fields this screen reads. */
export type Order = {
  orderId: string;
  totalPrice: number;
  items: OrderItem[];
  customer: { address: string };
  branch: { name: string; address: string };
};

export type OrderSuccessRoute = RouteProp<
  { OrderSuccess: { order?: Order } },
  'OrderSuccess'
>;

export type OrderDetailsResponse = {
  _id: string;
  orderId: string;
  // Only "available" appears in the sample. Add your backend's other statuses here.
  status: 'available' | 'confirmed' | 'arriving' | 'delivered' | 'cancelled';
  customer: {
    _id: string;
    role: 'Customer';
    isActivated: boolean;
    phone: number;
    address: string;
    liveLocation: {
      latitude: number;
      longitude: number;
    };
    fcmToken: string;
    __v: number;
  };
  branch: {
    _id: string;
    name: string;
    address: string;
    location: {
      latitude: number;
      longitude: number;
    };
    deliveryPartners: string[];
    __v: number;
  };
  items: {
    _id: string;
    id: string;
    item: {
      _id: string;
      name: string;
      image: string;
      price: number;
      discountPrice: number;
      quantity: string;
      category: string;
      __v: number;
    };
    count: number;
  }[];
  deliveryLocation: {
    latitude: number;
    longitude: number;
  };
  pickupLocation: {
    latitude: number;
    longitude: number;
    address: string;
  };
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
};
