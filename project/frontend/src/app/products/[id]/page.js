import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToCartButton from '@/components/products/AddToCartButton';
import { productsAPI, shopsAPI } from '@/lib/api';

// Function to get product by ID
async function getProduct(id) {
  try {
    const response = await productsAPI.getById(id);
    return response.data.data; // Laravel API Resource wraps data in 'data' property
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

// Function to get shop by ID
async function getShop(id) {
  try {
    const response = await shopsAPI.getById(id);
    return response.data.data; // Laravel API Resource wraps data in 'data' property
  } catch (error) {
    console.error('Error fetching shop:', error);
    return null;
  }
}

// Loading component
function LoadingProductDetails() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-3/4 mb-6"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-200 rounded-lg h-96"></div>
          <div>
            <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded mb-6"></div>
            <div className="h-10 bg-gray-200 rounded w-1/3 mb-6"></div>
            <div className="h-12 bg-gray-200 rounded mb-6"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Product details component
function ProductDetails({ product, shop }) {
  // Calculate discounted price if discount exists
  const discountedPrice = product.discount 
    ? product.price - (product.price * product.discount / 100) 
    : null;

  // Get the first image from the pics array or use a placeholder
  const productImage = product.pics && Array.isArray(product.pics) && product.pics.length > 0 
    ? product.pics[0] 
    : '/placeholder-product.jpg';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex mb-8" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href="/" className="text-gray-500 hover:text-gray-700">Home</Link>
          </li>
          <li className="flex items-center">
            <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            <Link href="/products" className="ml-2 text-gray-500 hover:text-gray-700">Products</Link>
          </li>
          <li className="flex items-center">
            <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            <span className="ml-2   font-medium">{product.name}</span>
          </li>
        </ol>
      </nav>

      {/* Product details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product image */}
        <div className="relative rounded-lg overflow-hidden bg-gray-100 h-96">
          {productImage && productImage !== '/placeholder-product.jpg' ? (
            <Image 
              src={productImage} 
              alt={product.name}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              <div className="text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="mt-2 text-sm">No image available</p>
              </div>
            </div>
          )}
          {product.discount > 0 && (
            <div className="absolute top-4 right-4 bg-red-500   text-sm font-bold px-3 py-1 rounded-full">
              {product.discount}% OFF
            </div>
          )}
        </div>

        {/* Product info */}
        <div>
          <h1 className="text-3xl font-extrabold">{product.name}</h1>

          {/* Price */}
          <div className="mt-4">
            {discountedPrice ? (
              <div className="flex items-center">
                <span className="text-2xl font-bold  ">${discountedPrice.toFixed(2)}</span>
                <span className="ml-3 text-lg text-gray-500 line-through">${parseFloat(product.price).toFixed(2)}</span>
              </div>
            ) : (
              <span className="text-2xl font-bold  ">${parseFloat(product.price).toFixed(2)}</span>
            )}
          </div>

          {/* Shop info */}
          {shop && (
            <div className="mt-4">
              <Link href={`/shops/${shop.id}`} className="flex items-center text-indigo-600 hover:text-indigo-800">
                <span>Sold by: {shop.name}</span>
              </Link>
            </div>
          )}

          {/* Description */}
          <div className="mt-6">
            <h3 className="text-lg font-medium  ">Description</h3>
            <p className="mt-2  ">{product.description || 'No description available'}</p>
          </div>

          {/* Colors */}
          {product.colors && Array.isArray(product.colors) && product.colors.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium  ">Colors</h3>
              <div className="mt-2 flex items-center space-x-2 flex-wrap">
                {product.colors.map((color, index) => (
                  <span key={`${color}-${index}`} className="px-3 py-1 border border-gray-300 rounded-full text-sm mb-2">
                    {color}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Types */}
          {product.types && Array.isArray(product.types) && product.types.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium  ">Types</h3>
              <div className="mt-2 flex items-center space-x-2 flex-wrap">
                {product.types.map((type, index) => (
                  <span key={`${type}-${index}`} className="px-3 py-1 border border-gray-300 rounded-full text-sm mb-2">
                    {type}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Stock */}
          <div className="mt-6">
            {product.stock <= 5 && product.stock > 0 ? (
              <p className="text-sm text-orange-600">Only {product.stock} left in stock - order soon</p>
            ) : product.stock === 0 ? (
              <p className="text-sm text-red-600">Out of stock</p>
            ) : (
              <p className="text-sm text-green-600">In Stock</p>
            )}
          </div>

          {/* Add to cart button */}
          <div className="mt-8">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  return (
    <Suspense fallback={<LoadingProductDetails />}>
      {/* @ts-expect-error Async Server Component */}
      <ProductDetailsWrapper productId={id} />
    </Suspense>
  );
}

async function ProductDetailsWrapper({ productId }) {
  const product = await getProduct(productId);

  if (!product) {
    notFound();
  }

  // Handle shop data gracefully - don't fail if shop doesn't exist
  let shop = null;
  if (product.shop_id) {
    try {
      shop = await getShop(product.shop_id);
    } catch (error) {
      console.warn('Shop not found for product:', product.id, 'shop_id:', product.shop_id);
      shop = null;
    }
  }

  return <ProductDetails product={product} shop={shop} />;
}
