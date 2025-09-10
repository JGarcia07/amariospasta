// Shopping Cart Functionality with Enhanced Features
let cart = []
let cartTotal = 0

function loadCartFromStorage() {
  const savedCart = localStorage.getItem("amarios-cart")
  if (savedCart) {
    cart = JSON.parse(savedCart)
    updateCartDisplay()
  }
}

function saveCartToStorage() {
  localStorage.setItem("amarios-cart", JSON.stringify(cart))
}

function toggleCart() {
  const cartSidebar = document.getElementById("shopping-cart")
  const cartOverlay = document.getElementById("cart-overlay")

  cartSidebar.classList.toggle("open")
  cartOverlay.classList.toggle("open")

  // Prevent body scroll when cart is open
  if (cartSidebar.classList.contains("open")) {
    document.body.style.overflow = "hidden"
  } else {
    document.body.style.overflow = "auto"
  }
}

function addToCart(itemName, price) {
  // Check if item already exists in cart
  const existingItem = cart.find((item) => item.name === itemName)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({
      name: itemName,
      price: price,
      quantity: 1,
    })
  }

  updateCartDisplay()
  saveCartToStorage()

  // Add visual feedback
  const button = event.target
  const originalText = button.textContent
  button.textContent = "Added!"
  button.style.background = "#28a745"

  setTimeout(() => {
    button.textContent = originalText
    button.style.background = ""
  }, 1000)
}

function updateQuantity(itemName, change) {
  const item = cart.find((item) => item.name === itemName)
  if (item) {
    item.quantity += change
    if (item.quantity <= 0) {
      removeFromCart(itemName)
    } else {
      updateCartDisplay()
      saveCartToStorage()
    }
  }
}

function removeFromCart(itemName) {
  cart = cart.filter((item) => item.name !== itemName)
  updateCartDisplay()
  saveCartToStorage()
}

function updateCartDisplay() {
  const cartItems = document.getElementById("cart-items")
  const cartCount = document.getElementById("cart-count")
  const cartTotalElement = document.getElementById("cart-total")

  // Update cart count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  cartCount.textContent = totalItems

  // Update cart total
  cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  cartTotalElement.textContent = cartTotal.toFixed(2)

  // Update cart items display
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>'
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity('${item.name}', -1)">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart('${item.name}')">Remove</button>
                </div>
            </div>
        `,
      )
      .join("")
  }
}

function proceedToCheckout() {
  if (cart.length === 0) {
    alert("Your cart is empty!")
    return
  }

  const checkoutModal = document.getElementById("checkout-modal")
  const checkoutItems = document.getElementById("checkout-items")
  const checkoutTotal = document.getElementById("checkout-total")

  // Populate checkout items
  checkoutItems.innerHTML = cart
    .map(
      (item) => `
        <div class="checkout-item">
          <span>${item.name} x ${item.quantity}</span>
          <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      `,
    )
    .join("")

  checkoutTotal.textContent = cartTotal.toFixed(2)

  checkoutModal.classList.add("open")
  document.body.style.overflow = "hidden"
}

function closeCheckout() {
  const checkoutModal = document.getElementById("checkout-modal")
  checkoutModal.classList.remove("open")
  document.body.style.overflow = "auto"
}

function handleOrderSubmission(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const orderData = {
    customer: {
      name: formData.get("customerName"),
      phone: formData.get("customerPhone"),
      email: formData.get("customerEmail"),
      address: formData.get("deliveryAddress"),
      instructions: formData.get("specialInstructions"),
    },
    items: cart,
    total: cartTotal,
    orderTime: new Date().toISOString(),
  }

  // Simulate order processing
  showSuccessMessage()

  // Clear cart and close modal
  cart = []
  saveCartToStorage()
  updateCartDisplay()
  closeCheckout()

  // Reset form
  event.target.reset()

  console.log("Order submitted:", orderData)
}

function showSuccessMessage() {
  const successMessage = document.createElement("div")
  successMessage.className = "success-message show"
  successMessage.innerHTML = `
    <h3>Order Placed Successfully!</h3>
    <p>Thank you for your order. We'll contact you shortly with delivery details.</p>
    <p>Order total: $${cartTotal.toFixed(2)}</p>
  `

  document.body.appendChild(successMessage)

  setTimeout(() => {
    successMessage.classList.remove("show")
    setTimeout(() => {
      document.body.removeChild(successMessage)
    }, 300)
  }, 4000)
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Header background opacity on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header")
  const scrolled = window.pageYOffset
  const rate = scrolled * -0.5

  if (scrolled > 100) {
    header.style.background = "rgba(26, 26, 26, 0.98)"
  } else {
    header.style.background = "rgba(26, 26, 26, 0.95)"
  }
})

document.addEventListener("DOMContentLoaded", () => {
  loadCartFromStorage()
  updateCartDisplay()

  // Add form submission handler
  const checkoutForm = document.getElementById("checkout-form")
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", handleOrderSubmission)
  }

  // Close checkout modal when clicking outside
  const checkoutModal = document.getElementById("checkout-modal")
  checkoutModal.addEventListener("click", (e) => {
    if (e.target === checkoutModal) {
      closeCheckout()
    }
  })
})
