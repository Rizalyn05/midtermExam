function addToCart(product) {
  alert(product + " has been added to your cart!");
  console.log("Added to cart:", product);
}

function removeFromCart(product) {
  alert(product + " has been removed from your cart!");
  console.log("Removed from cart:", product);
}

function submitForm(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  alert("Your message has been submitted. Thank you!");
  console.log("Form submitted:", { name, email, message });

  event.target.reset();
}
