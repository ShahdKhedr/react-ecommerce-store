import {useContext} from "react";
import { ProductContext } from "../Context/ProductContext";
const ProductList=()=>{
    const {products}=useContext(ProductContext);
return(
    <div className="container mt-4">
        <h2 className="m-3">Products</h2>
        <div className="row">
            {products.map((product)=>(
            <div className="col-md-4" key={product.id}>
                <div className="card">
                    <img src={product.image} alt={product.title} className="card-img-top" style={{height:"250px"}}/>
                    <div className="card-body">
                        <h5 className="card-title">{product.title}</h5>
                        <p className="card-text">{product.price}$</p>
                        <button className="btn btn-dark" type="button">Show details</button>
                        <button className="btn btn-dark m-1" type="button">Buy</button>
                    </div>
                </div>
            </div>
        ))}
        </div>
    </div>
    )
}
export default ProductList;