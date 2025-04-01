export interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
  }
  
  export interface CartState {
    items: CartItem[];
    total: number;
    loading: boolean;
    error: string | null;
  }
  
  export const initialState: CartState = {
    items: [],
    total: 0,
    loading: false,
    error: null,
  };