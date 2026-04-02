import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const ProductDetails = () => {
    //http://localhost:5173/product/2
    const {id} = useParams();

    const [product, setProduct] = useState(null);//pass either null or object, because above URL returns data in (json)object format
 
    const navigate = useNavigate();//to navigate URL
    
    async function fetchData() {
        let response = await fetch(`https://fakestoreapi.com/products/${id}`);
        let result = await response.json();
        console.log(result);
        setProduct(result);
    }

    useEffect(()=>{
        fetchData();
    }, [])

    if(!product) return <h1>Loading...</h1>;

    return (
        <div>
            <button onClick={()=>navigate(`/`)}>Go Back</button>
            <h1>{product.title}</h1>
            <img src={product.image} width="200px" alt="" />
            <p>{product.description}</p>
            <h3>{product.price}</h3>
        </div>
    );
};
export default ProductDetails;