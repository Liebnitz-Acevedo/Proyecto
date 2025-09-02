import React, { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
// import Product_Form from './product_form2';
import Product_Form from './Product_form';
import './products.scss'


const Product_Update = () => {
    const count = useRef(0);
    const params = useParams()
    const [posts, setPosts] = useState([])

    useEffect(() => {
        const url = `https://apiultrastore.grupodavid1.com/api/v1/productos/${params.id}`
        async function fetchDetail() {
            const response = await fetch(`${url}`, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            })
            const data = await response.json()
            console.log(data)
            setPosts(data)
            count.current = 1
        }
        fetchDetail()
    }, []);

    return (
        <>
            {count.current === 1 ? <Product_Form data={posts} ></Product_Form> : console.log("esperar data")}

        </>
    )
}

export default Product_Update