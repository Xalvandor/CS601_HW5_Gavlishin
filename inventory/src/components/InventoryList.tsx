import React from 'react';
import InventoryItem from "./InventoryItem";
import './InventoryList.css';

interface Product {
    sku: string,
    name: string,
    qty: number,
    price: number,
    description: string,
    image: string,
    alt: string
}

interface InventoryItemProps {
    products: Product[];
}

const InventoryList: React.FC<InventoryItemProps> = ({products})=>{

    return (
        <div className={"inventory-list"}>
            {products.map(product => (
                <InventoryItem key={product.sku} product={product} />
            ))}
        </div>
    )
}

export default InventoryList;

