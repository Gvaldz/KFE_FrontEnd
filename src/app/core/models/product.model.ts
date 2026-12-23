export interface Product {
  ID: number;
  Name: string;
  Description: string;
  Price: number;
  CategoryID: number;
  ImageURL: string;
  CreatedAt?: string;
}

export const CATEGORY_NAMES: Record<number, string> = {
  1: 'Bebidas',
  2: 'Comida',
  3: 'Postres',
};
