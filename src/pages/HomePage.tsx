import { useEffect, useState } from 'react';
import type { Product, Collection } from '../types';
import { mockDataService } from '../services/mockData';
import { useNavigate } from 'react-router-dom';

export const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      const [products, cols] = await Promise.all([
        mockDataService.getFeaturedProducts(),
        mockDataService.getCollections(),
      ]);
      setFeaturedProducts(products);
      setCollections(cols);
    };
    loadData();
  }, []);

  // Customer photos - using proper placeholder images
  const customerPhotos = [
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=300&h=300&fit=crop',
  ];

  return (
    <div className="bg-white">
      {/* Customer Photos Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
            TRANSFORMED OVER 2,50,000+ WALLS.
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {customerPhotos.map((photo, index) => (
              <div
                key={index}
                className="aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <img
                  src={photo}
                  alt={`Customer ${index + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            COLLECTIONS
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {collections.map((collection) => (
              <button
                key={collection.id}
                onClick={() => navigate(`/collection/${collection.slug}`)}
                className="flex flex-col items-center gap-3 group"
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-4xl md:text-5xl shadow-lg group-hover:shadow-2xl group-hover:scale-105 transition-all">
                  {collection.icon}
                </div>
                <span className="text-sm md:text-base font-semibold text-center">
                  {collection.name}
                  <br />
                  <span className="text-xs text-gray-500">Collection</span>
                </span>
              </button>
            ))}
            {/* Explore More */}
            <button
              onClick={() => navigate('/products')}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-4xl md:text-5xl shadow-lg group-hover:shadow-2xl group-hover:scale-105 transition-all text-white">
                →
              </div>
              <span className="text-sm md:text-base font-semibold text-center">
                Explore More
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Design Your Own Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            DESIGN YOUR OWN
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Custom Poster */}
            <div className="bg-gray-200 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group cursor-pointer">
              <div className="aspect-[3/4] flex flex-col items-center justify-center p-8">
                <h3 className="text-2xl font-bold mb-4 text-center">
                  Custom
                  <br />
                  POSTER
                </h3>
                <div className="w-32 h-32 border-4 border-dashed border-gray-400 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-gray-500 text-sm text-center">
                    UPLOAD
                    <br />
                    YOUR
                    <br />
                    IMAGE
                  </span>
                </div>
              </div>
            </div>

            {/* Custom Split Poster */}
            <div className="bg-gray-300 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group cursor-pointer">
              <div className="aspect-[3/4] flex flex-col items-center justify-center p-8">
                <h3 className="text-2xl font-bold mb-4 text-center">
                  Custom
                  <br />
                  SPLIT POSTER
                </h3>
                <div className="w-32 h-32 border-4 border-dashed border-gray-500 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-gray-600 text-sm text-center font-bold">
                    UPLOAD YOUR
                    <br />
                    IMAGE HERE
                  </span>
                </div>
              </div>
            </div>

            {/* Custom Retro Prints */}
            <div className="bg-gray-400 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group cursor-pointer">
              <div className="aspect-[3/4] flex flex-col items-center justify-center p-8">
                <h3 className="text-2xl font-bold mb-4 text-center">
                  Custom
                  <br />
                  RETRO PRINTS
                </h3>
                <div className="grid grid-cols-2 gap-2 w-32">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="aspect-square bg-gray-600 rounded"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Custom Mini Pocket Photo */}
            <div className="bg-gray-200 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group cursor-pointer">
              <div className="aspect-[3/4] flex flex-col items-center justify-center p-8">
                <h3 className="text-2xl font-bold mb-4 text-center">
                  Custom
                  <br />
                  MINI POCKET PHOTO
                </h3>
                <div className="relative">
                  <div className="w-24 h-32 bg-white rounded-lg shadow-md" />
                  <div className="absolute -bottom-2 -right-2 w-16 h-20 bg-gray-300 rounded-lg shadow-md" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
