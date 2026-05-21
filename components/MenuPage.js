// components/MenuPage.js
import React from 'react';

const MenuPage = ({ menu }) => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {menu.map((dish) => (
        <div key={dish.id} className="border p-4">
          <h2>{dish.name}</h2>
          <p>{dish.description}</p>
          <p>Price: ${dish.price}</p>
        </div>
      ))}
    </div>
  );
};

export default MenuPage;