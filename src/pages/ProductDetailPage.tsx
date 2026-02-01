import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { Product } from '../types';
import { mockDataService } from '../services/mockData';
import { useCart } from '../context/CartContext';

export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      if (id) {
        const data = await mockDataService.getProductById(id);
        setProduct(data);
        if (data) {
          setSelectedSize(data.sizes[0].name);
        }
      }
    };
    loadProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, selectedSize, quantity);
  };

  const displayPrice = product.onSale && product.salePrice ? product.salePrice : product.price;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side - Image */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={product.images[selectedImage]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 ${
                    selectedImage === index
                      ? 'border-purple-600'
                      : 'border-gray-200'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side - Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {product.title}
            </h1>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                <span className="text-yellow-400">★</span>
                <span className="ml-1 text-sm">4.9/5</span>
              </div>
              <span className="text-gray-400">|</span>
              <span className="text-sm text-gray-600">100+ Reviews</span>
              <a href="#" className="text-sm text-purple-600 hover:underline">
                rate this product now
              </a>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold">₹{displayPrice}</span>
            {product.onSale && product.salePrice && (
              <>
                <span className="text-xl text-gray-500 line-through">
                  ₹{product.price}
                </span>
                <span className="bg-black text-white px-2 py-1 text-sm font-bold rounded">
                  SALE
                </span>
              </>
            )}
          </div>

          <p className="text-sm text-gray-600">
            *Prices includes Shipping calculated at checkout
          </p>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-sm">
              Buying more? Get more at better value!{' '}
              <button className="text-purple-600 font-semibold hover:underline">
                See Bulk Pricing →
              </button>
            </p>
          </div>

          {/* Size Selection */}
          <div>
            <label className="block text-sm font-semibold mb-2">Size</label>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size.name}
                  onClick={() => setSelectedSize(size.name)}
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition-colors ${
                    selectedSize === size.name
                      ? 'border-purple-600 bg-purple-50 text-purple-600'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {size.name}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-semibold mb-2">Quantity</label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:bg-gray-100"
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 h-10 text-center border-2 border-gray-300 rounded-lg"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          {/* Poster Value Combos */}
          <div className="border-t pt-6">
            <h3 className="font-semibold mb-3">Poster Value Combos</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <input type="radio" name="combo" defaultChecked />
                <span className="text-sm">
                  BUY 40 GET 50 FREE (ADD 40 POSTERS TO CART)
                </span>
              </label>
              <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <input type="radio" name="combo" />
                <span className="text-sm">
                  BUY 10 GET 25 FREE (ADD 10 POSTERS TO CART)
                </span>
              </label>
              <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <input type="radio" name="combo" />
                <span className="text-sm">
                  BUY 5 GET 1 FREE (ADD 5 POSTERS TO CART)
                </span>
              </label>
              <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <input type="radio" name="combo" />
                <span className="text-sm">
                  BUY 3 GET 3 FREE (ADD 3 POSTERS TO CART)
                </span>
                <span className="text-xs text-red-600">
                  *best value! Effective price just ₹23 per poster (or less if quantity)*
                </span>
              </label>
              <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <input type="radio" name="combo" />
                <span className="text-sm">
                  BUY 2 GET 2 FREE (ADD 2 POSTERS TO CART)
                </span>
              </label>
            </div>
          </div>

          {/* Custom Poster CTA */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg p-4 text-center">
            <p className="font-bold mb-2">Want a custom poster?</p>
            <button className="bg-white text-orange-600 px-6 py-2 rounded-lg font-bold hover:bg-gray-100">
              Upload your images here
            </button>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-black text-white py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transition-colors"
          >
            Add to cart
          </button>

          {/* Payment Methods */}
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Genuine Checkout With</p>
            <div className="flex justify-center items-center gap-3">
              <img src="/payment-icons.png" alt="Payment methods" className="h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="mt-12 border-t pt-8">
        <button className="flex items-center justify-between w-full text-left font-semibold text-lg">
          <span>📋 Product Description</span>
          <span>▼</span>
        </button>
        <div className="mt-4 text-gray-700">
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  );
};
