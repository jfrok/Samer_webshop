'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/axios';
import { Product, Variant } from '@/types/api';
import Image from 'next/image';
import Link from 'next/link';

export default function ProductDetailPage() {
    const params = useParams();
    const slug = params?.slug as string;
    const [product, setProduct] = useState<Product | null>(null);
    const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        if (slug) {
            fetchProduct();
        }
    }, [slug]);

    const fetchProduct = async () => {
        setLoading(true);
        try {
            const { data } = await api.get(`/products/${slug}`);
            setProduct(data);  // Assumes API returns ProductResource
            if (data.variants.length > 0) {
                setSelectedVariant(data.variants[0]);  // Default to first
            }
            setError(null);
        } catch (err: any) {
            setError(err.response?.data?.message || `Product "${slug}" not found`);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading product...</div>;
    if (error) return <div className="p-8 text-red-500 text-center">{error}</div>;
    if (!product) return <div className="p-8 text-center">Product not found</div>;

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
            alert('Added to cart!');  // Or use toast library
        } catch (err: any) {
            alert(err.response?.data?.error || 'Failed to add to cart');
        }
    };

    return (
        <div className="container mx-auto p-4 max-w-6xl">
            <Link href="/products" className="text-blue-500 mb-4 inline-block">&larr; Back to Products</Link>
            {product}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Images */}
                {/*<div>*/}
                    {/*<Image*/}
                    {/*    src={product.images[currentImage]}*/}
                    {/*    alt={product.name}*/}
                    {/*    width={500}*/}
                    {/*    height={500}*/}
                    {/*    className="w-full h-96 object-cover rounded"*/}
                    {/*/>*/}
                    {/* Thumbnail Gallery */}
                    {/*<div className="flex gap-2 mt-4">*/}
                    {/*    {product.images.map((img, idx) => (*/}
                    {/*        <Image*/}
                    {/*            key={idx}*/}
                    {/*            src={img}*/}
                    {/*            alt={`${product.name} ${idx + 1}`}*/}
                    {/*            width={80}*/}
                    {/*            height={80}*/}
                    {/*            className={`w-20 h-20 object-cover rounded cursor-pointer ${currentImage === idx ? 'ring-2 ring-blue-500' : ''}`}*/}
                    {/*            onClick={() => setCurrentImage(idx)}*/}
                    {/*        />*/}
                    {/*    ))}*/}
                    {/*</div>*/}
                {/*</div>*/}

                {/* Details */}
                <div>
                    <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
                    <p className="text-xl text-gray-600 mb-4">{product.brand}</p>
                    <p className="text-2xl font-bold mb-4">${product.base_price}</p>
                    <p className="text-gray-700 mb-6">{product.description}</p>

                    {/* Category */}
                    <p className="mb-4">
                        Category: <Link href={`/products?category_id=${product.category.id}`} className="text-blue-500">{product.category.name}</Link>
                    </p>

                    {/* Variant Selector */}
                    <div className="mb-6">
                        <label className="block text-lg font-medium mb-3">Select Size/Color:</label>
                        {product.variants.map((variant) => (
                            <button
                                key={variant.id}
                                onClick={() => setSelectedVariant(variant)}
                                className={`mr-2 mb-2 px-4 py-2 border rounded ${
                                    selectedVariant?.id === variant.id
                                        ? 'bg-blue-500 text-white'
                                        : 'bg-white hover:bg-gray-100'
                                }`}
                            >
                                {variant.size} / {variant.color} - ${variant.price} (Stock: {variant.stock})
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={handleAddToCart}
                        disabled={!selectedVariant}
                        className="w-full bg-blue-500 text-white py-3 rounded font-semibold disabled:bg-gray-400"
                    >
                        Add to Cart - ${selectedVariant?.price || 0}
                    </button>
                </div>
            </div>
        </div>
    );
}