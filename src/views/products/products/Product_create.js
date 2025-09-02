import React, { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
// import Product_Form from './product_form2';
import Product_Form from './Product_form';

import {
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CRow,
    CContainer,
    CTable,
    CTableBody,
    CTableCaption,
    CTableDataCell,
    CTableHead,
    CTableHeaderCell,
    CTableRow,
    CButton,
    CInputGroup,
    CFormInput,
    CFormSelect,
    CImage,
    CForm,
    CFormCheck,
    CFormLabel,
    CFormTextarea
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import * as icon from '@coreui/icons'
import './products.scss'
import { DocsExample } from 'src/components'
import { useNavigate } from 'react-router-dom'




const Product_Create = () => {
    const params = useParams()
    const [posts, setPosts] = useState([])


    useEffect(() => {
        // const url = `http://10.2.1.84:8789/api/v1/productos/${params.id}`
        // fetchBy(url)
    }, []);


    //Funcion que hace la busqueda
    const fetchBy = (url) => {
        console.log(url)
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
        }
        fetchDetail()
    }

    return (
        <>
            <Product_Form data=""></Product_Form>
        </>
    )
}

export default Product_Create