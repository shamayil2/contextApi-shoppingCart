import {Link} from "react-router-dom"
import {useContext} from "react";
import {CartContext} from "../contexts/CartContext"

const NavBar = () => {
    const {itemsInCart} = useContext(CartContext)
    return(
        <>
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <Link to="/" class="navbar-brand" href="#">Navbar</Link>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          <Link to="/products" class="nav-link active" aria-current="page" href="#">Products</Link>
        </li>
        <li class="nav-item">
          <Link to="/cart" class="nav-link" href="#">Cart ({itemsInCart.length} Items)</Link>
        </li>
      
      </ul>
    </div>
  </div>
</nav>
        </>
    )

}

export default NavBar;