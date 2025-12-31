// Prices for each menu item (matching the HTML)
const prices = {
    burger: 10,
    pizza: 15,
    salad: 8,
    drink: 3
};

// Function to calculate and update the total price
function updateTotal() {
    let total = 0;
    // Loop through each item and add price * quantity
    for (const item in prices) {
        const qty = parseInt(document.getElementById(item + '-qty').value) || 0;
        total += prices[item] * qty;
    }
    // Update the total display
    document.getElementById('total-price').textContent = total;
}

// Add event listeners to quantity inputs to update total on change
document.getElementById('burger-qty').addEventListener('input', updateTotal);
document.getElementById('pizza-qty').addEventListener('input', updateTotal);
document.getElementById('salad-qty').addEventListener('input', updateTotal);
document.getElementById('drink-qty').addEventListener('input', updateTotal);

// WhatsApp order button functionality
document.getElementById('order-btn').addEventListener('click', function() {
    let orderMessage = 'Order from Delicious Bites:\n';
    let hasItems = false;
    // Build the order message with selected items
    for (const item in prices) {
        const qty = parseInt(document.getElementById(item + '-qty').value) || 0;
        if (qty > 0) {
            orderMessage += `${item}: ${qty} x $${prices[item]} = $${qty * prices[item]}\n`;
            hasItems = true;
        }
    }
    if (!hasItems) {
        alert('Please select at least one item.');
        return;
    }
    // Add total to the message
    const total = document.getElementById('total-price').textContent;
    orderMessage += `Total: $${total}`;
    // Encode and open WhatsApp link (replace with actual restaurant number)
    const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(orderMessage)}`;
    window.open(whatsappUrl, '_blank');
});