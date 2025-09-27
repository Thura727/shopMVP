'use client';

import { Suspense, useEffect, useState } from 'react';
import ProductList from '@/components/products/ProductList';
import CategoryCard from '@/components/home/CategoryCard';
import { LoadingProducts, LoadingCategories } from '@/components/home/LoadingComponents';
import { productsAPI, categoriesAPI } from '@/lib/api';

import Link from 'next/link';

// Client component for featured products
function FeaturedProductsWrapper() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productsAPI.getAll({ limit: 4 });
        console.log('Featured Products API Response:', response.data);
        // Extract products from the paginated response
        const products = response.data.products || [];
        setProducts(products);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <LoadingProducts />;
  return <ProductList products={products} />;
}

// Client component for categories
function CategoriesWrapper() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoriesAPI.getAll();
        setCategories(response.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) return <LoadingCategories />;
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {categories.map((category) => (
        <CategoryCard key={category.id} category={category} />
      ))}
    </div>
  );
}

export function FeaturedProductsSection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Featured Products
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            Check out our latest and most popular products
          </p>
        </div>

        <div className="mt-12">
          <FeaturedProductsWrapper />
        </div>

        <div className="mt-8 text-center">
          <Link href="/products" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm   bg-indigo-600 hover:bg-indigo-700">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CategoriesSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Shop by Category
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            Browse our wide range of product categories
          </p>
        </div>

        <div className="mt-12">
          <CategoriesWrapper />
        </div>
      </div>
    </section>
  );
}
