import React from 'react';
import InventoryList from "./InventoryList";
import InventoryData from '../data/inventory.json';
import './Products.css';

function Products() {
    return (
            <div className="products">
                <h2 className="product-h2">Our Fruits</h2>
                <InventoryList products={InventoryData} />
            </div>
        );
}

export default Products;

