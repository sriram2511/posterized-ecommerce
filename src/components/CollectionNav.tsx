import { useEffect, useState } from 'react';
import type { Collection } from '../types';
import { mockDataService } from '../services/mockData';

interface CollectionNavProps {
  activeCollection?: string;
  onCollectionSelect?: (slug: string) => void;
}

export const CollectionNav = ({
  activeCollection,
  onCollectionSelect,
}: CollectionNavProps) => {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCollections = async () => {
      try {
        const data = await mockDataService.getCollections();
        setCollections(data);
      } catch (error) {
        console.error('Error loading collections:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCollections();
  }, []);

  if (loading) {
    return (
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="text-gray-500">Loading collections...</div>
        </div>
      </div>
    );
  }

  return (
    <nav className="bg-white border-b sticky top-[140px] md:top-[120px] z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-hide">
          {/* All Products */}
          <button
            onClick={() => onCollectionSelect?.('')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              !activeCollection
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="text-lg">🎨</span>
            <span className="font-medium">All</span>
          </button>

          {/* Collection Buttons */}
          {collections.map((collection) => (
            <button
              key={collection.id}
              onClick={() => onCollectionSelect?.(collection.slug)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                activeCollection === collection.slug
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="text-lg">{collection.icon}</span>
              <span className="font-medium">{collection.name}</span>
              <span className="text-xs opacity-75">
                ({collection.productCount})
              </span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};
