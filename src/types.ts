export type ProductCategory = 'dumplings' | 'samsy' | 'oromo' | 'other';

export interface Product {
  id: string;
  category: ProductCategory;
  nameEn: string;
  nameRu: string;
  descriptionEn: string;
  descriptionRu: string;
  imageCooked: string;
  imageFrozen: string;
  priceRetailFrozen: number;
  priceRetailCooked: number;
  priceWholesaleFrozen: number;
  priceWholesaleCooked: number;
  minWholesaleQty: number; // minimum quantity to qualify for wholesale
  packSizeRetail: string;
  packSizeWholesale: string;
  ingredients: string[];
}

export interface CartItem {
  id: string; // Composite key: product.id + '-' + type + '-' + state
  product: Product;
  quantity: number;
  type: 'retail' | 'wholesale';
  state: 'frozen' | 'cooked';
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
