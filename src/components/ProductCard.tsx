'use client';

import { useState } from 'react';
import Link from 'next/link';  // Add this import
import api from '@/lib/axios';
import { Product, Variant } from '@/types/api';
import Image from 'next/image';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
    const [added, setAdded] = useState(false);

    const handleAddToCart = async () => {
        if (!selectedVariant) {
            alert('Please select a variant');
            return;
        }

        try {
            await api.post('/cart/add', {
                product_variant_id: selectedVariant.id,
                quantity: 1,
            });
            setAdded(true);
            setTimeout(() => setAdded(false), 2000);
        } catch (err: any) {
            alert(err.response?.data?.error || 'Failed to add to cart');
        }
    };

    return (
        <Link href={`/products/${product.slug}`} className="block">  {/* Wrap in Link for navigation */}
            <div className="border rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow">  {/* Add hover effect */}
                {/*{product.images[0] && (*/}
                {/*    <Image*/}
                {/*        src={product.images[0]}*/}
                {/*        alt={product.name}*/}
                {/*        width={300}*/}
                {/*        height={300}*/}
                {/*        className="w-full h-64 object-cover rounded mb-4"*/}
                {/*    />*/}
                {/*)}*/}
                <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
                <p className="text-gray-600 mb-2">{product.brand}</p>
                <p className="text-lg font-bold mb-4">${product.base_price}</p>

                {/* Variant Selector (preview only in grid) */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Variants:</label>
                    <p className="text-sm text-gray-500">
                        {product.variants.length} options available
                    </p>
                </div>

                <button
                    onClick={(e) => e.preventDefault()}  // Prevent navigation on click
                    className="w-full bg-blue-500 text-white py-2 rounded mb-2"
                >
                    View Details
                </button>

                {/* Quick Add (optional, but move full to detail page) */}
                <button
                    onClick={(e) => { e.preventDefault(); handleAddToCart(); }}
                    disabled={!product.variants.length}
                    className="w-full bg-green-500 text-white py-2 rounded disabled:bg-gray-400"
                >
                    {added ? 'Added!' : 'Quick Add (First Variant)'}
                </button>
            </div>
        </Link>
    );
}