export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: "bread" | "cakes" | "cookies" | "pastries";
  in_stock: boolean;
  created_at: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  user_id: string;
  total_price: number;
  status: "pending" | "completed" | "cancelled";
  created_at: string;
}