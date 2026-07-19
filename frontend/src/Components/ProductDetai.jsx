import react from  "react"
import { useParams } from "react-router-dom"//yeh hook hai react router ka jo url saidata jesai id
// uthanai kai liiye use hoga
// useparams "1"
// product data 1
// parseInt  dno ko match keraiga text ko no mai badlaiga takai dono ki types match hojai

const productData =[
    { id: 1,
    title: "Foundation",
    img: "/foundation.avif",
    description:
      "Create a smooth and even skin tone with our long-lasting foundation. It gives natural coverage and a flawless finish."
  },
   {
    id: 2,
    title: "Mascara",
    img: "/mascara.avif",
    description:
      "Enhance your lashes with volumizing mascara. It adds length, volume, and stays smudge-free throughout the day."
  },
  {
    id: 3,
    title: "Eyeshadow",
    img: "/Eyeshadow.avif",
    description:
      "Highly pigmented eyeshadow palette with beautiful shades to create both natural and glamorous eye makeup looks."
  },
  {
    id: 4,
    title: "Lipstick",
    img: "/lipstick.avif",
    description:
      "A creamy matte lipstick with rich color payoff that keeps your lips soft, smooth, and beautiful for hours."
  }

]
const ProductDetai =() => {
    const {id} = useParams()
    const product = productData.find((item) => item.id === parseInt(id))

    // if(!product) {
    //     return<h2>product nahi mila</h2>
     const addtocart =() =>{
    alert(product.title+ "add hoagay")
}




    return(
        <div>
        <img src={product.img} alt={product.title} style={{width:"300px" ,borderRadius:"10px"}}/>
        <h1>{product.title}</h1>
    <p style={{fontSize:"18px" , color:"#555" ,maxWidth:"600px", margin:"10px auto"}}>
        {product.description}</p>
        <button onClick={addtocart}>Add to cart</button>
        </div>
    )

}
export default ProductDetai









