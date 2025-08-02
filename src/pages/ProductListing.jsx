import NavBar from "../components/NavBar";
import {CartContext} from "../contexts/CartContext"
import {useContext} from "react"
const ProductListing = () => {
const {products,itemsInCart,setItemsInCart} = useContext(CartContext)
function addToCart(event){
  {itemsInCart.includes(event.target.dataset.id)?setItemsInCart([...itemsInCart]):setItemsInCart([...itemsInCart,event.target.dataset.id])}
}
console.log(itemsInCart)
  return (
    <>
      <NavBar />
      <div className="container text-center">
      {products.map((product) => (
        <>
          <div  >
            <h1>{product.name}</h1>
            <h4>{product.price}</h4>
            <button data-id={product.id} onClick={(event)=>addToCart(event)}>{itemsInCart.includes(product.id.toString())?<span style={{color:"green",fontWeight:"700"}}>Added To Cart</span> : "Add To Cart" }</button>
          </div>
        </>
      ))}
      </div>
    
   
    </>
  );
};

export default ProductListing;
