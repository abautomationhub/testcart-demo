// TestCart - Checkout Service

function calculateTotal(items, promoCode) {
  let subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  if (promoCode === 'SAVE20') {
    subtotal = subtotal * 0.80;
  }
  
  if (promoCode === 'SAVE10') {
    subtotal = subtotal * 0.90;
  }

  return parseFloat(subtotal.toFixed(2));
}

function validateCart(items) {
  if (!items || items.length === 0) {
    return { valid: false, error: 'Cart is empty' };
  }

  for (const item of items) {
    if (item.quantity <= 0) {
      return { valid: false, error: `Invalid quantity for ${item.name}` };
    }
    if (item.price < 0) {
      return { valid: false, error: `Invalid price for ${item.name}` };
    }
  }

  return { valid: true };
}

function processPayment(cardNumber, amount) {
  if (!cardNumber || cardNumber.length !== 16) {
    return { success: false, error: 'Invalid card number' };
  }
  if (amount <= 0) {
    return { success: false, error: 'Invalid amount' };
  }
  return { success: true, transactionId: 'TXN' + Date.now() };
}

module.exports = { calculateTotal, validateCart, processPayment };
