
function Cart({ cartItems }) {
  return (
    <div className="cart-container">
      <h2> Mon Panier</h2>
      

      {cartItems.length === 0 ? (
        <p className="empty-msg">Votre panier est vide. Cliquez sur un film pour reserver !</p>
      ) : (
        
        <div className="cart-items">
           <p>Il y a {cartItems.length} articles (Details à venir...)</p>
        </div>
      )}
    </div>
  )
}

export default Cart;