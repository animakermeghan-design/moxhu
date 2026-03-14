export interface Product {
  id?: string;
  name: string;
  brand: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
  stock: number;
  createdAt: any;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id?: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: any;
}
