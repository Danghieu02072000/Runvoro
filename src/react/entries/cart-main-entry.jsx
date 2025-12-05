import React from 'react';
import ReactDOM from 'react-dom/client';
import reactToWebComponent from 'react-to-webcomponent';
import CartItem from './cart-item-entry';

function CartMain() {
  const cart = GM_STATE.cart.initCart
  console.log(cart)
  return (
    <div className="w-1/2">
      {cart.items.map((item) => (
        <CartItem
          key={`${item.id}-${item.properties}`}
          item={item}
        />
      ))}
    </div>
  )

}

const CartMainMC = reactToWebComponent(CartMain, React, ReactDOM)

customElements.define("cart-main", CartMainMC)
