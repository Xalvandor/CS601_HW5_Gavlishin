import React from 'react';
import './InventoryItem.css';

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
    product: Product;
}

//function InventoryItem(product:Product){
const InventoryItem: React.FC<InventoryItemProps> = ({product})=>{

    return (
        <div className={"inventory-item"}>
            <img src={product.image} alt={product.alt} className={"product-image"}/>
            <div className="product-details">
                <h2>{product.name}</h2>
                <p className="description">{product.description}</p>
                <p className="price">Price: ${product.price}</p>
                <p className="qty">QTY: {product.qty}</p>
                <p className="sku">SKU: {product.sku}</p>
            </div>
        </div>
    )
}

export default InventoryItem;
