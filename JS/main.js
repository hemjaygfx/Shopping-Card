// Get all product cards
const cards = document.querySelectorAll('.card');

// Event delegation for all card interactions
cards.forEach(card => {
  const plusBtn = card.querySelector('.fa-plus-circle');
  const minusBtn = card.querySelector('.fa-minus-circle');
  const deleteBtn = card.querySelector('.fa-trash-alt');
  const likeBtn = card.querySelector('.fa-heart');
  const quantitySpan = card.querySelector('.quantity');
  const unitPrice = card.querySelector('.unit-price');
  const cardBody = card.closest('.card-body');

  // Plus button - increase quantity
  plusBtn.addEventListener('click', () => {
    let currentQty = parseInt(quantitySpan.textContent);
    quantitySpan.textContent = currentQty + 1;
    updateTotal();
  });

  // Minus button - decrease quantity (but not below 0)
  minusBtn.addEventListener('click', () => {
    let currentQty = parseInt(quantitySpan.textContent);
    if (currentQty > 0) {
      quantitySpan.textContent = currentQty - 1;
      updateTotal();
    }
  });

  // Delete button - remove the product from cart
  deleteBtn.addEventListener('click', () => {
    cardBody.style.display = 'none';
    updateTotal();
  });

  // Like button - toggle heart color
  likeBtn.addEventListener('click', () => {
    if (likeBtn.style.color === 'red') {
      likeBtn.style.color = 'black';
    } else {
      likeBtn.style.color = 'red';
    }
  });
});

// Function to calculate and update the total price
function updateTotal() {
  let total = 0;

  cards.forEach(card => {
    const cardBody = card.closest('.card-body');

    // Skip deleted items (those with display: none)
    if (cardBody.style.display === 'none') {
      return;
    }

    const quantitySpan = card.querySelector('.quantity');
    const unitPrice = card.querySelector('.unit-price');

    const quantity = parseInt(quantitySpan.textContent);
    const price = parseInt(unitPrice.textContent);

    total += quantity * price;
  });

  // Update the total price display
  const totalSpan = document.querySelector('.total');
  totalSpan.textContent = total + ' $';
}
