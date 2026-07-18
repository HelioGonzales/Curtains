export type ProductCategory = 'roller' | 'blackout' | 'traditional' | 'motorized';

export interface ProductSpecs {
  material: string;
  opacity: string;
  control: string;
  useCase: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  category: ProductCategory;
  specs: ProductSpecs;
}
