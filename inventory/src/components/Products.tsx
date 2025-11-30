import React from 'react';
import InventoryList from "./InventoryList";
import InventoryData from '../data/inventory.json';

function Products() {
    return (
            <div className="products">
                <h2>Our Fruits</h2>
                <InventoryList products={InventoryData} />
            </div>
        );
}

export default Products;

