import React from 'react';

const Menu = () => {
    const menuItems = [
        { id: 1, name: 'Salad', price: 10.99 },
        { id: 2, name: 'Pizza', price: 12.99 },
        { id: 3, name: 'Pasta', price: 11.99 },
        { id: 4, name: 'Dessert', price: 5.99 },
    ];

    return (
        <div>
            <h2>Menu</h2>
            <ul>
                {menuItems.map(item => (
                    <li key={item.id}>
                        {item.name} - ${item.price.toFixed(2)}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Menu;