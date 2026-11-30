const bar = document.getElementById('bar');
const nav = document.getElementById('navbar');
const close = document.getElementById('close');


if (bar && nav) {
    bar.addEventListener('click', () => { 
        console.log("pressed");
        nav.classList.add('active');
    });
}

if(close){
    close.addEventListener('click',  ()=>{
        console.log("close");
        nav.classList.remove('active');
    });
}


/*
import { ItemConfig } from './productData.js';
function renderProduct(item) {
  const container = document.getElementById('product-container');
  
  container.innerHTML = `
    <div style="border: 2px solid ${item.color}; padding: 16px;">
      <h2>${item.name}</h2>
      <div style="background-color: ${item.color}; width: 50px; height: 50px;"></div>
      <p>Price: $${item.price}</p>
    </div>
  `;
}


import { products } from './productData.js';

const container = document.getElementById('shop-SScontainer');
const template = document.getElementById('product-SStemplate');

products.forEach(product => {
  // Clone the template structure
  const clone = template.content.cloneNode(true);
  
  // Fill the cloned template with data
  clone.querySelector('.title').textContent = product.name;
  clone.querySelector('.price').textContent = `$${product.price}`;
  
  // Apply the custom color via a CSS variable
  clone.querySelector('.card').style.setProperty('--item-color', product.color);
  
  // Append to the web page
  container.appendChild(clone);
});

<div id="shop-container"></div>

<!-- Template that Javascript will copy and fill -->
<template id="product-template">
  <div class="card" style="border: 2px solid var(--item-color);">
    <h3 class="title"></h3>
    <p class="price"></p>
    <button style="background-color: var(--item-color); color: white;">Buy</button>
  </div>
</template>
*/