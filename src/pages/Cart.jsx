import NavBar from "../components/NavBar"
import {useContext} from "react"
import {CartContext} from "../contexts/CartContext"
const Cart = () => {
 const {itemsInCart,products} = useContext(CartContext)
 console.log(itemsInCart)
 console.log(products)
    return(
        <>
      <NavBar/>
        <h1 className="text-center">Items List:</h1>
        {itemsInCart.length>0?products.filter(product=>itemsInCart.includes(product.id.toString())).map((product)=>(
            <>
            <div className="container text-center pt-4">
            <h1>{product.name}</h1>
              <h3>{product.price}</h3> 
            </div>
               
            </>
        )):<h1>No Items in Cart</h1>}
        </>
    )

}

export default Cart;