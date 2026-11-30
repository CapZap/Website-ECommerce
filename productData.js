const prodDatabase = {
    "Brand B Sofa": {
        pricing: { '36"x72"': 1399, '42"x72"': 1599, '48"x72"': 1699, '54"x75"': 1799, '60"x76"':1999 }
        color: ["紅色", "藍色"]
        photo: ["img/products/f1.jpg", "img/products/f2.jpg", "img/products/f3.jpg", "img/products/f4.jpg"]
        Brand: "Brand B";
        Genre: "Sofas";
    },
    "Red Sofa" {
        pricing: { '42"x72"': 1699, '43"x72"': 1799, '48"x72"': 1899, '54"x75"': 2099, '60"x76"':2299 }
        color: ["藍色", "黃色"]
        photo: ["img/products/f1.jpg", "img/products/f2.jpg", "img/products/f3.jpg", "img/products/f4.jpg"]
    }

    getPrice(size) {
        return this.pricing[size] ? `$${this.pricing[size].toFixed(2)}` : "Unavailable";
    }
};

// 2. DOM Elements binding
const nameEl = document.getElementById("product-name");
const selectEl = document.getElementById("size-select");
const priceEl = document.getElementById("product-price");

// 3. Page initialization function (Loads data dynamically)
function initProductPage(asset) {
    nameEl.textContent = asset.name;

    // Populate size options
    Object.keys(asset.pricing).forEach(size => {
        const option = document.createElement("option");
        option.value = size;
        option.textContent = size;
        selectEl.appendChild(option);
    });

    // Set initial price to the first option
    const initialSize = selectEl.value;
    priceEl.textContent = asset.getPrice(initialSize);

    // Update price dynamically on change
    selectEl.addEventListener("change", (e) => {
        priceEl.textContent = asset.getPrice(e.target.value);
    });
}

// Run initialization
initProductPage(productAsset);


<div id="product-card" style="border: 2px solid #ccc; padding: 20px; border-radius: 8px; width: 200px;">
    <h3 id="product-name">Item Name</h3>
    
    <!-- This visual block will change color based on our object data -->
    <div id="color-preview" style="width: 100px; height: 100px; margin: 10px 0; border-radius: 4px;"></div>
    
    <p>Price: $<span id="product-price">0.00</span></p>
</div>

function applyItemData(itemData) {
    // 1. Assign the text elements
    document.getElementById("product-name").innerText = itemData.name;
    document.getElementById("product-price").innerText = itemData.price.toFixed(2);
    
    // 2. Assign the color dynamically to the style component
    document.getElementById("color-preview").style.backgroundColor = itemData.color;
}

// "Hot-swapping" the data asset just like dragging an SO into an inspector field
applyItemData(itemDatabase.bluePotion);

// 2. DOM binding function
function updateDisplayedPrice(productName, selectedSize) {
  const product = productDatabase[productName];
  const priceDisplay = document.getElementById("price-display");
  
  if (product && product.sizes[selectedSize] !== undefined) {
    const price = product.sizes[selectedSize];
    priceDisplay.textContent = `$${price.toFixed(2)}`;
  } else {
    priceDisplay.textContent = "Price unavailable";
  }
}

// 3. Event listener setup
document.getElementById("size-selector").addEventListener("change", (event) => {
  const currentProduct = document.getElementById("product-selector").value;
  updateDisplayedPrice(currentProduct, event.target.value);
});


            

        // 2. DOM Elements binding
        const nameEl = document.getElementById("product-name");
        const selectEl = document.getElementById("size-select");
        const priceEl = document.getElementById("product-price");

        // 3. Page initialization function (Loads data dynamically)
        function initProductPage(asset) {
            nameEl.textContent = asset.name;

            // Populate size options
            Object.keys(asset.pricing).forEach(size => {
                const option = document.createElement("option");
                option.value = size;
                option.textContent = size;
                selectEl.appendChild(option);
            });

            // Set initial price to the first option
            const initialSize = selectEl.value;
            priceEl.textContent = asset.getPrice(initialSize);

            // Update price dynamically on change
            selectEl.addEventListener("change", (e) => {
                priceEl.textContent = asset.getPrice(e.target.value);
            });
        }

        // Run initialization
        initProductPage(productAsset);