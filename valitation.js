document.addEventListener("DOMContentLoaded", function () {
        // Cart functionality
        let cart = [];
        const cartPanel = document.getElementById("cart-panel");
        const cartItems = document.getElementById("cart-items");
        const cartCount = document.getElementById("cart-count");
        const cartTotal = document.getElementById("cart-total");
        const emptyCart = document.getElementById("empty-cart");

        // Toggle cart panel
        document.getElementById("cart-toggle").addEventListener("click", function () {
          cartPanel.classList.toggle("open");
          document.body.style.overflow = cartPanel.classList.contains("open")
            ? "hidden"
            : "";
        });

        document.getElementById("close-cart").addEventListener("click", function () {
          cartPanel.classList.remove("open");
          document.body.style.overflow = "";
        });

        document
          .getElementById("start-shopping")
          .addEventListener("click", function () {
            cartPanel.classList.remove("open");
            document.body.style.overflow = "";
            window.scrollTo({
              top: document.getElementById("products").offsetTop - 100,
              behavior: "smooth",
            });
          });

        // Add to cart functionality
        document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
          button.addEventListener("click", function () {
            const id = this.getAttribute("data-id");
            const name = this.getAttribute("data-name");
            const price = parseFloat(this.getAttribute("data-price"));
            const image = this.getAttribute("data-image");

            // Check if item already in cart
            const existingItem = cart.find((item) => item.id === id);

            if (existingItem) {
              existingItem.quantity += 1;
            } else {
              cart.push({
                id,
                name,
                price,
                image,
                quantity: 1,
              });
            }

            updateCart();
            cartPanel.classList.add("open");
            document.body.style.overflow = "hidden";
          });
        });

        // Update cart display
        function updateCart() {
          cartCount.textContent = cart.reduce(
            (total, item) => total + item.quantity,
            0,
          );

          if (cart.length === 0) {
            emptyCart.classList.remove("hidden");
            cartTotal.textContent = "$0.00";
            return;
          }

          emptyCart.classList.add("hidden");

          // Clear cart items
          cartItems.innerHTML = "";

          // Add items to cart
          cart.forEach((item) => {
            const cartItem = document.createElement("div");
            cartItem.className = "flex items-start py-4 border-b";
            cartItem.innerHTML = `
                              <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover object-top rounded mr-4">
                              <div class="flex-1">
                                  <h4 class="text-sm font-medium">${item.name}</h4>
                                  <div class="flex items-center mt-1">
                                      <button class="decrease-quantity w-6 h-6 flex items-center justify-center bg-gray-100 rounded-l !rounded-none hover:bg-gray-200 whitespace-nowrap" data-id="${item.id}">
                                          <i class="ri-subtract-line text-xs"></i>
                                      </button>
                                      <span class="w-8 h-6 flex items-center justify-center bg-white border-y">${item.quantity}</span>
                                      <button class="increase-quantity w-6 h-6 flex items-center justify-center bg-gray-100 rounded-r !rounded-none hover:bg-gray-200 whitespace-nowrap" data-id="${item.id}">
                                          <i class="ri-add-line text-xs"></i>
                                      </button>
                                  </div>
                              </div>
                              <div class="text-right">
                                  <span class="text-sm font-medium">$${(item.price * item.quantity).toFixed(2)}</span>
                                  <button class="remove-item block mt-1 text-xs text-red-500 hover:text-red-700" data-id="${item.id}">Remove</button>
                              </div>
                          `;
            cartItems.appendChild(cartItem);
          });

          // Calculate total
          const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0,
          );
          cartTotal.textContent = `$${total.toFixed(2)}`;

          // Add event listeners to cart item buttons
          document.querySelectorAll(".decrease-quantity").forEach((button) => {
            button.addEventListener("click", function () {
              const id = this.getAttribute("data-id");
              const item = cart.find((item) => item.id === id);

              if (item.quantity > 1) {
                item.quantity -= 1;
              } else {
                cart = cart.filter((item) => item.id !== id);
              }

              updateCart();
            });
          });

          document.querySelectorAll(".increase-quantity").forEach((button) => {
            button.addEventListener("click", function () {
              const id = this.getAttribute("data-id");
              const item = cart.find((item) => item.id === id);
              item.quantity += 1;
              updateCart();
            });
          });

          document.querySelectorAll(".remove-item").forEach((button) => {
            button.addEventListener("click", function () {
              const id = this.getAttribute("data-id");
              cart = cart.filter((item) => item.id !== id);
              updateCart();
            });
          });

          // Update checkout items if on checkout page
          if (document.getElementById("checkout-items")) {
            updateCheckoutSummary();
          }
        }

        // Mobile menu toggle
        const mobileMenu = document.getElementById("mobile-menu");
        document
          .getElementById("mobile-menu-toggle")
          .addEventListener("click", function () {
            mobileMenu.classList.toggle("hidden");
          });

        // Category dropdown
        const categoryMenu = document.getElementById("category-menu");
        document
          .getElementById("category-dropdown")
          .addEventListener("click", function (e) {
            e.stopPropagation();
            categoryMenu.classList.toggle("hidden");
            sortMenu.classList.add("hidden");
          });

        // Sort dropdown
        const sortMenu = document.getElementById("sort-menu");
        document
          .getElementById("sort-dropdown")
          .addEventListener("click", function (e) {
            e.stopPropagation();
            sortMenu.classList.toggle("hidden");
            categoryMenu.classList.add("hidden");
          });

        // Close dropdowns when clicking elsewhere
        document.addEventListener("click", function () {
          categoryMenu.classList.add("hidden");
          sortMenu.classList.add("hidden");
        });

        // Product detail functionality
        const productsSection = document.getElementById("products");
        const productDetailSection = document.getElementById("product-detail");

        // Product card click to show detail
        document.querySelectorAll(".product-card").forEach((card) => {
          card.addEventListener("click", function (e) {
            // Don't trigger if clicking on add to cart button
            if (e.target.closest(".add-to-cart-btn")) {
              return;
            }

            // Get product info from the card
            const productName = this.querySelector("h3").textContent;
            const productPrice = this.querySelector(".text-lg.font-bold").textContent;
            const productImage = this.querySelector("img").getAttribute("src");
            const productDescription =
              this.querySelector("p.text-gray-600").textContent;

            // Set product detail content
            document.getElementById("detail-title").textContent = productName;
            document.getElementById("detail-price").textContent = productPrice;
            document.getElementById("detail-description").textContent =
              productDescription;
            document
              .getElementById("detail-main-image")
              .setAttribute("src", productImage);

            // Set thumbnails to the same image for demo
            document
              .getElementById("detail-thumb-1")
              .setAttribute("src", productImage);
            document
              .getElementById("detail-thumb-2")
              .setAttribute("src", productImage);
            document
              .getElementById("detail-thumb-3")
              .setAttribute("src", productImage);
            document
              .getElementById("detail-thumb-4")
              .setAttribute("src", productImage);

            // Set add to cart button data
            const addToCartBtn = document.getElementById("detail-add-to-cart");
            addToCartBtn.setAttribute(
              "data-id",
              this.querySelector(".add-to-cart-btn").getAttribute("data-id"),
            );
            addToCartBtn.setAttribute("data-name", productName);
            addToCartBtn.setAttribute(
              "data-price",
              this.querySelector(".add-to-cart-btn").getAttribute("data-price"),
            );
            addToCartBtn.setAttribute("data-image", productImage);

            // Show product detail, hide products
            productsSection.classList.add("hidden");
            productDetailSection.classList.remove("hidden");

            // Scroll to top
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          });
        });

        // Back to products button
        document
          .getElementById("back-to-products")
          .addEventListener("click", function () {
            productDetailSection.classList.add("hidden");
            productsSection.classList.remove("hidden");
          });

        // Product tabs
        document.querySelectorAll(".product-tab-btn").forEach((tab) => {
          tab.addEventListener("click", function () {
            // Remove active class from all tabs
            document.querySelectorAll(".product-tab-btn").forEach((t) => {
              t.classList.remove("border-primary", "text-primary");
              t.classList.add("border-transparent", "text-gray-500");
            });

            // Add active class to clicked tab
            this.classList.add("border-primary", "text-primary");
            this.classList.remove("border-transparent", "text-gray-500");

            // Hide all tab content
            document.querySelectorAll(".product-tab-content").forEach((content) => {
              content.classList.add("hidden");
            });

            // Show selected tab content
            document
              .getElementById(`${this.getAttribute("data-tab")}-tab`)
              .classList.remove("hidden");
          });
        });

        // Quantity controls in product detail
        document
          .getElementById("decrease-quantity")
          .addEventListener("click", function () {
            const quantityInput = document.getElementById("detail-quantity");
            const currentValue = parseInt(quantityInput.value);
            if (currentValue > 1) {
              quantityInput.value = currentValue - 1;
            }
          });

        document
          .getElementById("increase-quantity")
          .addEventListener("click", function () {
            const quantityInput = document.getElementById("detail-quantity");
            const currentValue = parseInt(quantityInput.value);
            quantityInput.value = currentValue + 1;
          });

        // Add to cart from product detail
        document
          .getElementById("detail-add-to-cart")
          .addEventListener("click", function () {
            const id = this.getAttribute("data-id");
            const name = this.getAttribute("data-name");
            const price = parseFloat(this.getAttribute("data-price"));
            const image = this.getAttribute("data-image");
            const quantity = parseInt(
              document.getElementById("detail-quantity").value,
            );

            // Check if item already in cart
            const existingItem = cart.find((item) => item.id === id);

            if (existingItem) {
              existingItem.quantity += quantity;
            } else {
              cart.push({
                id,
                name,
                price,
                image,
                quantity,
              });
            }

            updateCart();
            cartPanel.classList.add("open");
            document.body.style.overflow = "hidden";
          });

        // Checkout button
        document
          .getElementById("checkout-btn")
          .addEventListener("click", function () {
            if (cart.length === 0) {
              alert(
                "Your cart is empty. Please add items to your cart before proceeding to checkout.",
              );
              return;
            }

            // Hide all sections
            document.querySelectorAll("main > section").forEach((section) => {
              section.classList.add("hidden");
            });

            // Show checkout section
            document.getElementById("checkout-section").classList.remove("hidden");

            // Close cart panel
            cartPanel.classList.remove("open");
            document.body.style.overflow = "";

            // Update checkout summary
            updateCheckoutSummary();

            // Scroll to top
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          });

        // Update checkout summary
        function updateCheckoutSummary() {
          const checkoutItems = document.getElementById("checkout-items");
          const subtotal = document.getElementById("checkout-subtotal");
          const shipping = document.getElementById("checkout-shipping");
          const tax = document.getElementById("checkout-tax");
          const total = document.getElementById("checkout-total");

          // Clear checkout items
          checkoutItems.innerHTML = "";

          // Add items to checkout
          cart.forEach((item) => {
            const checkoutItem = document.createElement("div");
            checkoutItem.className = "flex items-start py-3 border-b";
            checkoutItem.innerHTML = `
                              <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover object-top rounded mr-4">
                              <div class="flex-1">
                                  <h4 class="text-sm font-medium">${item.name}</h4>
                                  <p class="text-xs text-gray-500">Quantity: ${item.quantity}</p>
                              </div>
                              <span class="text-sm font-medium">$${(item.price * item.quantity).toFixed(2)}</span>
                          `;
            checkoutItems.appendChild(checkoutItem);
          });

          // Calculate totals
          const subtotalValue = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0,
          );
          const shippingValue = subtotalValue >= 50 ? 0 : 5.99;
          const taxValue = subtotalValue * 0.08; // 8% tax
          const totalValue = subtotalValue + shippingValue + taxValue;

          // Update summary
          subtotal.textContent = `$${subtotalValue.toFixed(2)}`;
          shipping.textContent =
            shippingValue === 0 ? "Free" : `$${shippingValue.toFixed(2)}`;
          tax.textContent = `$${taxValue.toFixed(2)}`;
          total.textContent = `$${totalValue.toFixed(2)}`;
        }

        // Back to cart button
        document
          .getElementById("back-to-cart-btn")
          .addEventListener("click", function () {
            // Hide checkout section
            document.getElementById("checkout-section").classList.add("hidden");

            // Show products section
            document.getElementById("products").classList.remove("hidden");

            // Open cart panel
            cartPanel.classList.add("open");
            document.body.style.overflow = "hidden";
          });

        // Place order button
        document
          .getElementById("place-order-btn")
          .addEventListener("click", function () {
            // Validate form
            const requiredFields = document.querySelectorAll(
              "#checkout-section input[required]",
            );
            let isValid = true;

            requiredFields.forEach((field) => {
              if (!field.value.trim()) {
                field.classList.add("border-red-500");
                isValid = false;
              } else {
                field.classList.remove("border-red-500");
              }
            });

            if (!isValid) {
              alert("Please fill in all required fields.");
              return;
            }

            // Hide checkout section
            document.getElementById("checkout-section").classList.add("hidden");

            // Show order confirmation
            const orderConfirmation = document.getElementById("order-confirmation");
            orderConfirmation.classList.remove("hidden");

            // Set order details
            const orderNumber =
              "SM" + Math.floor(10000000 + Math.random() * 90000000);
            const orderDate = new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            });
            const paymentMethod = document.getElementById("credit-card").checked
              ? "Credit Card"
              : "PayPal";
            const orderTotal = document.getElementById("checkout-total").textContent;

            document.getElementById("order-number").textContent = orderNumber;
            document.getElementById("order-date").textContent = orderDate;
            document.getElementById("payment-method").textContent = paymentMethod;
            document.getElementById("order-total").textContent = orderTotal;

            // Clear cart
            cart = [];
            updateCart();

            // Scroll to top
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          });

        // Continue shopping button in order confirmation
        document
          .getElementById("continue-shopping")
          .addEventListener("click", function (e) {
            e.preventDefault();

            // Hide order confirmation
            document.getElementById("order-confirmation").classList.add("hidden");

            // Show products section
            document.getElementById("products").classList.remove("hidden");

            // Scroll to products
            window.scrollTo({
              top: document.getElementById("products").offsetTop - 100,
              behavior: "smooth",
            });
          });

        // Payment method radio buttons
        document
          .getElementById("credit-card")
          .addEventListener("change", function () {
            if (this.checked) {
              document.querySelector(".credit-card-dot").classList.remove("hidden");
              document.querySelector(".paypal-dot").classList.add("hidden");
              document.getElementById("credit-card-form").classList.remove("hidden");
            }
          });

        document.getElementById("paypal").addEventListener("change", function () {
          if (this.checked) {
            document.querySelector(".paypal-dot").classList.remove("hidden");
            document.querySelector(".credit-card-dot").classList.add("hidden");
            document.getElementById("credit-card-form").classList.add("hidden");
          }
        });

        // Initialize payment method dots
        document.querySelector(".credit-card-dot").classList.remove("hidden");
      });