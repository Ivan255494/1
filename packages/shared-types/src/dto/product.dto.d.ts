export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
  categoryId: string;
  stock: number;
  image?: string;
  isActive?: boolean;
}
export interface UpdateProductDto {
  name?: string;
  description?: string;
  price?: number;
  categoryId?: string;
  stock?: number;
  image?: string;
  isActive?: boolean;
}
export interface ProductFilterDto {
  categoryId?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  isActive?: boolean;
  page?: number;
  limit?: number;
}
//# sourceMappingURL=product.dto.d.ts.map
