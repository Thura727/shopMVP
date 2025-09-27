'use client';

import { useState } from 'react';
import { FaShoppingCart, FaMinus, FaPlus } from 'react-icons/fa';
import { useCart } from '@/lib/hooks/useCart';

export default function AddToCartButton({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { addItem } = useCart();

  // Increase quantity
  const increaseQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  // Decrease quantity
  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // Handle quantity input change
  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= 1 && value <= product.stock) {
      setQuantity(value);
    }
  };

  // Add to cart
  const handleAddToCart = () => {
    if (product.stock === 0) return;

    setIsAdding(true);

    // Simulate API delay
    setTimeout(() => {
      addItem(product, quantity);
      setIsAdding(false);
      setShowSuccess(true);

      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }, 500);
  };

  // If product is out of stock
  if (product.stock === 0) {
    return (
      <button
        disabled
        className="w-full bg-gray-300 text-gray-500 py-3 px-6 rounded-md font-medium cursor-not-allowed"
      >
        Out of Stock
      </button>
    );
  }

  return (
    <div>
      <div className="flex items-center mb-4">
        <div className="flex items-center border border-gray-300 rounded-md">
          <button
            type="button"
            onClick={decreaseQuantity}
            disabled={quantity <= 1}
            className={`p-2 ${quantity <= 1 ? 'text-gray-400' : 'text-gray-600 hover:bg-gray-100'}`}
            aria-label="Decrease quantity"
          >
            <FaMinus className="h-4 w-4" />
          </button>

          <input
            type="text"
            value={quantity}
            onChange={handleQuantityChange}
            className="w-12 text-center   border-0 focus:ring-0 focus: "
            aria-label="Quantity"
          />

          <button
            type="button"
            onClick={increaseQuantity}
            disabled={quantity >= product.stock}
            className={`p-2 ${quantity >= product.stock ? 'text-gray-400' : 'text-gray-600 hover:bg-gray-100'}`}
            aria-label="Increase quantity"
          >
            <FaPlus className="h-4 w-4" />
          </button>
        </div>

        <span className="ml-3 text-sm text-gray-500">
          {product.stock} available
        </span>
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={isAdding}
        className={`w-full flex items-center justify-center py-3 px-6 border border-transparent rounded-md shadow-sm text-base font-medium   bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${isAdding ? 'opacity-75 cursor-not-allowed' : ''}`}
      >
        {isAdding ? (
          <span className="flex items-center">
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4  " xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Adding...
          </span>
        ) : (
          <span className="flex items-center">
            <FaShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </span>
        )}
      </button>

      {/* Success message */}
      {showSuccess && (
        <div className="mt-3 p-2 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-600 text-center">
            Added to cart successfully!
          </p>
        </div>
      )}
    </div>
  );
}
