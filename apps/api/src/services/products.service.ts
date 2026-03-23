import mongoose from 'mongoose';
import { ProductModel, ProductDocument } from '../models/product.model.js';
import type {
  CreateProductDto,
  UpdateProductDto,
  ProductFilterDto,
  PaginatedResponse,
  Product,
} from '@start33/shared-types';

export class ProductsService {
  static async findAll(filter: ProductFilterDto = {}): Promise<PaginatedResponse<Product>> {
    const { page = 1, limit = 10, categoryId, search, minPrice, maxPrice, isActive } = filter;

    const query: mongoose.FilterQuery<ProductDocument> = {};

    if (categoryId) {
      query.categoryId = categoryId;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      query.price = {};
      if (minPrice !== undefined) query.price.$gte = minPrice;
      if (maxPrice !== undefined) query.price.$lte = maxPrice;
    }

    if (isActive !== undefined) {
      query.isActive = isActive;
    }

    const total = await ProductModel.countDocuments(query);
    const totalPages = Math.ceil(total / limit);
    const skip = (page - 1) * limit;

    const products = await ProductModel.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    return {
      data: products.map((p) => ({ ...p, _id: p._id.toString() })) as Product[],
      total,
      page,
      limit,
      totalPages,
    };
  }

  static async findById(id: string): Promise<Product | null> {
    const product = await ProductModel.findById(id).lean();
    if (!product) return null;
    return { ...product, _id: product._id.toString() } as Product;
  }

  static async findBySlug(slug: string): Promise<Product | null> {
    const product = await ProductModel.findOne({ slug }).lean();
    if (!product) return null;
    return { ...product, _id: product._id.toString() } as Product;
  }

  static async create(data: CreateProductDto): Promise<Product> {
    const product = await ProductModel.create(data);
    return { ...product.toObject(), _id: product._id.toString() } as Product;
  }

  static async update(id: string, data: UpdateProductDto): Promise<Product | null> {
    const product = await ProductModel.findByIdAndUpdate(id, data, { new: true }).lean();
    if (!product) return null;
    return { ...product, _id: product._id.toString() } as Product;
  }

  static async delete(id: string): Promise<boolean> {
    const result = await ProductModel.findByIdAndDelete(id);
    return result !== null;
  }
}
