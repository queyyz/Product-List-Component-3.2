// src/components/ProductList.jsx
import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products, categories, onAddToCart, onViewDetails, isLoading = false }) {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('default');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');

    const filteredProducts = useMemo(() => {
        let result = [...products];

        // 1) Filter by category
        if (selectedCategory !== 'all') {
            result = result.filter(p => p.category === selectedCategory);
        }

        // 2) Filter by search (name + description)
        const q = searchQuery.trim().toLowerCase();
        if (q) {
            result = result.filter(p =>
                (p.name || '').toLowerCase().includes(q) ||
                (p.description || '').toLowerCase().includes(q)
            );
        }

        // 3) Filter by price range
        const min = parseFloat(minPrice);
        const max = parseFloat(maxPrice);
        if (!Number.isNaN(min)) result = result.filter(p => p.price >= min || (p.computedPrice ?? p.price) >= min);
        if (!Number.isNaN(max)) result = result.filter(p => p.price <= max || (p.computedPrice ?? p.price) <= max);

        // 4) Sort
        switch (sortBy) {
            case 'priceLow':
                result.sort((a, b) => (a.price ?? a.computedPrice ?? 0) - (b.price ?? b.computedPrice ?? 0));
                break;
            case 'priceHigh':
                result.sort((a, b) => (b.price ?? b.computedPrice ?? 0) - (a.price ?? a.computedPrice ?? 0));
                break;
            case 'nameAZ':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'nameZA':
                result.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case 'ratingHigh':
                result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
                break;
            case 'ratingLow':
                result.sort((a, b) => (a.rating ?? 0) - (b.rating ?? 0));
                break;
            default:
                break;
        }

        return result;
    }, [products, selectedCategory, searchQuery, minPrice, maxPrice, sortBy]);

    return (
        <div className="product-list-container">
            <div className="header">
                <h1>🛍️ Online Shop</h1>
                <p>Lab 3.2 – Search & Sort</p>
            </div>

            {/* Filter Bar */}
            <div className="filter-bar">
                {/* Search */}
                <div className="search">
                    <span className="icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search products (name/description)…"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Category */}
                <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                    <option value="all">All Categories</option>
                    {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                </select>

                {/* Sort */}
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="default">🔀 Default Sorting</option>
                    <option value="priceLow">⬇️ Price: Low → High</option>
                    <option value="priceHigh">⬆️ Price: High → Low</option>
                    <option value="nameAZ">Name: A → Z</option>
                    <option value="nameZA">Name: Z → A</option>
                    <option value="ratingHigh">Rating: High → Low</option>
                    <option value="ratingLow">Rating: Low → High</option>
                </select>

                {/* Price range */}
                <div className="actions">
                    <input
                        type="number"
                        placeholder="Min ¥"
                        style={{ width: 100 }}
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Max ¥"
                        style={{ width: 100 }}
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                    />
                </div>
            </div>

            {/* Loading */}
            {isLoading && (
                <div className="products-grid">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="product-card">
                            <div className="skeleton image" />
                            <div className="skeleton line" />
                            <div className="skeleton line" />
                            <div className="skeleton line" />
                        </div>
                    ))}
                </div>
            )}

            {/* Empty */}
            {!isLoading && filteredProducts.length === 0 && (
                <div style={{ textAlign: 'center', padding: 40, color: '#777' }}>
                    <p>😕 No products match the criteria</p>
                </div>
            )}

            {/* Grid */}
            {!isLoading && filteredProducts.length > 0 && (
                <div className="products-grid">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={onAddToCart}
                            onViewDetails={onViewDetails}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

ProductList.propTypes = {
    products: PropTypes.array.isRequired,
    categories: PropTypes.array.isRequired,
    onAddToCart: PropTypes.func.isRequired,
    onViewDetails: PropTypes.func.isRequired,
    isLoading: PropTypes.bool,
};

export default ProductList;
