import mongoose from 'mongoose';
import { CategoryModel, CategoryDocument } from '../models/category.model.js';
import type { CreateCategoryDto, UpdateCategoryDto, Category } from '@start33/shared-types';

export class CategoriesService {
  static async findAll(): Promise<Category[]> {
    const categories = await CategoryModel.find().sort({ name: 1 }).lean();
    return categories.map((c) => ({ ...c, _id: c._id.toString() })) as Category[];
  }

  static async findById(id: string): Promise<Category | null> {
    const category = await CategoryModel.findById(id).lean();
    if (!category) return null;
    return { ...category, _id: category._id.toString() } as Category;
  }

  static async findBySlug(slug: string): Promise<Category | null> {
    const category = await CategoryModel.findOne({ slug }).lean();
    if (!category) return null;
    return { ...category, _id: category._id.toString() } as Category;
  }

  static async create(data: CreateCategoryDto): Promise<Category> {
    const slug = data.name
      .toLowerCase()
      .replace(/[^a-z0-9а-яё]+/gi, '-')
      .replace(/(^-|-$)/g, '');

    const category = await CategoryModel.create({ ...data, slug });
    return { ...category.toObject(), _id: category._id.toString() } as Category;
  }

  static async update(id: string, data: UpdateCategoryDto): Promise<Category | null> {
    const updateData: mongoose.UpdateQuery<CategoryDocument> = { ...data };

    if (data.name) {
      updateData.slug = data.name
        .toLowerCase()
        .replace(/[^a-z0-9а-яё]+/gi, '-')
        .replace(/(^-|-$)/g, '');
    }

    const category = await CategoryModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    if (!category) return null;
    return { ...category, _id: category._id.toString() } as Category;
  }

  static async delete(id: string): Promise<boolean> {
    const result = await CategoryModel.findByIdAndDelete(id);
    return result !== null;
  }
}
