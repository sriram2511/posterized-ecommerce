import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Product } from '../types';
import { mockDataService } from '../services/mockData';
import { useCart } from '../context/CartContext';

export const ProductsPage = () => {
  const { collection } = useParams<{ collection?: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const response = await mockDataService.getProducts({
          collection: collection || undefined,
          limit: 50,
        });
        setProducts(response.products);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [collection]);

  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`);
  };

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    addItem(product, product.sizes[0].name, 1);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">
        {collection
          ? `${collection.charAt(0).toUpperCase() + collection.slice(1).replace('-', ' ')} Collection`
          : 'All Products'}
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => handleProductClick(product.id)}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
          >
            <div className="relative aspect-square bg-gray-100">
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              {product.onSale && (
                <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-xs font-bold rounded">
                  SALE
                </span>
              )}
            </div>
            <div className="p-3">
              <h3 className="text-sm font-semibold mb-1 line-clamp-2">
                {product.title}
              </h3>
              <div className="flex items-center gap-2 mb-2">
                {product.onSale && product.salePrice ? (
                  <>
                    <span className="text-lg font-bold text-green-600">
                      ₹{product.salePrice}
                    </span>
                    <span className="text-xs text-gray-500 line-through">
                      ₹{product.price}
                    </span>
                  </>
                ) : (
                  <span className="text-lg font-bold">₹{product.price}</span>
                )}
              </div>
              <button
                onClick={(e) => handleAddToCart(e, product)}
                className="w-full bg-purple-600 text-white py-2 rounded text-sm font-medium hover:bg-purple-700 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
