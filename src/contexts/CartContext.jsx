import {createContext,useState} from "react";

const CartContext = createContext();
function CartProvider({children}){
   const [itemsInCart, setItemsInCart] = useState([]);
   const products = [
    {id:1, name: "Adidas Deodorant", price: "Rs.399" },
    {id:2, name: "Wildstone Edge", price: "Rs.699" },
    {id:3, name: "Nivea Men Roll On", price: "Rs.499" },
    { id:4,name: "Park Avenue Voyage", price: "Rs.899" },
     { id:5,name: "Yardley Gentleman", price: "Rs.299" },
  ];

  return (
    <>
    <CartContext.Provider value={{itemsInCart:itemsInCart,setItemsInCart,products}}>
    {children}
    </CartContext.Provider>
    </>
  )

  }


export { CartContext };
export default CartProvider;