function applyDiscount(card){
  const priceElement = card.querySelector('.price');
    const discountedElement = card.querySelector('.discounted-price');


  let originalPrice = parseFloat(priceElement.innerText.replace('$', ''));
  
  let discountedPrice = (originalPrice * 0.9).toFixed(2);
  
  discountedElement.innerText = `$${discountedPrice}`;
  discountedElement.style.display = 'block';
  
    priceElement.style.textDecoration = 'line-through';

 
   Swal.fire({
    position: "top-end",
    icon: "success",
    title: `10% discount applied! New price: $${discountedPrice}`, 
    showConfirmButton: false,
    timer: 2000
  });
 }

  function onalert(){
    
    Swal.fire({
  position: "top-end",
  icon: "",
  title: "no discount on this product!!",
  showConfirmButton: false,
  timer: 2000
});
  }