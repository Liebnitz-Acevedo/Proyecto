import React, { useState, useEffect, useRef } from 'react'
import { AppAlerts, AppPagination, AppIP } from '../../../components/index'
import dateFormat from 'dateformat';
import {
    CCol,
    CRow,
    CContainer,
    CTable,
    CTableBody,
    CTableDataCell,
    CTableHead,
    CTableHeaderCell,
    CTableRow,
    CButton,
    CInputGroup,
    CFormInput,
    CFormSelect,
    CImage,
    CPagination,
    CPaginationItem,
    CFormLabel,
    CCard,
    CCardBody,
    CSpinner
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import * as icon from '@coreui/icons'
import './products.scss'
import { useNavigate } from 'react-router-dom'
import Not_found from '../../pages/not-found/Not_found'
// import 'bootstrap/dist/css/bootstrap.min.css';
import { PaginationControl } from 'react-bootstrap-pagination-control';
// import {AppIP} from '../../../components/AppIP'
// var xlsx = require("xlsx");
import * as XLSX from 'xlsx';


const Products = () => {
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState(true)

    const [posts, setPosts] = useState([])
    const [state, setstate] = useState({ query: '', list: [] })
    const count = useRef(0);
    const inputRef = useRef(null)
    const alertType = useRef("");
    const alertMsg = useRef("");
    const [alertn, setAlerts] = useState([])
    const [query, setQuery] = useState("");
    const [toggle, setToggle] = useState(false);
    const [page, setPage] = useState(1);

    const [pageTemp, setPageTemp] = useState([]);
    const [pageInfo, setPageInfo] = useState({ between: 3, total: 250, limit: 25 });
    const initialInterval = useRef(0);
    const finalInterval = useRef(0);
    // const ipTemp = useRef('http://10.2.1.84:3000/');
    const ipTemp = useRef('https://ultrastore.grupodavid.com/');
    // <CImage fluid src={require('../../../assets/images/Adidas-LG01.jpeg')} />


    useEffect(() => {
        setTimeout(() => { //Al acabarse el tiempo, el spinner desaparece. 
            setIsLoading(false);
            const url = 'https://apiultrastore.grupodavid1.com/api/v1/productos/todos/1'
            fetchBy(url)
        }, 500);
    }, []);


    //Funcion que hace la busqueda
    const fetchBy = (url) => {
        async function fetchProducts() {
            const response = await fetch(`${url}`, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            })
            const data = await response.json()
            if (count.current === 1 && data === null) {
                // console.log("Este es un error de referencia inexistente");
            } else if (data) {
                if (data.length >= 1) {
                    setPosts(data) //No borrar, es un temp
                    pageTemp.value = data
                    setstate({ query: '', list: [] })
                    setPageInfo({ between: 3, total: data.length, limit: 25 })
                    changePageInterval(page)
                } else {
                    count.current = 1
                    pageTemp.value = data
                }
            }
        }
        fetchProducts()
    }

    //Agregar el evento click cada uno de los TH y llama a la funcion sortByCreateAt
    const addSortEvent = () => {
        const sortColumn = document.getElementsByTagName('th')
        for (let column of sortColumn) {
            column.addEventListener("click", sortByCreateAt);
        }
    }

    //Buscar por estatus
    const searchStatus = () => {
        console.log(document.getElementById("inputStatus"))
        const selection = document.getElementById("inputStatus")
        const selectValue = selection.value
        console.log(selectValue)
        const url = `https://apiultrastore.grupodavid1.com/api/v1/productos/todos/${selectValue}`
        fetchBy(url)
        count.current = 0;
    }

    //Buscar por Referncia by filter
    const searchRefFilter = (e) => {
        setQuery(e.target.value)
        const results = posts.filter(post => {
            if (e.target.value === "") return posts
            return post.reference.toLowerCase().includes(e.target.value.toLowerCase())
        })
        setstate({
            query: e.target.value,
            list: results
        })

        if (results.length === 0) {
            alertMsg.current = "The reference you are looking for was not found."
            alertType.current = 'warning'
            setAlerts(1)
            count.current = 1
        } else {
            setAlerts(0)
            count.current = 0
        }
    }

    const searchDepartment = (e) => {
        console.log(e.target.value)
        if (e.target.value !== 'DEPARTMENTS') {
            setQuery(e.target.value)
            const results = posts.filter(post => {
                if (e.target.value === "") return posts
                return post.department.toLowerCase().includes(e.target.value.toLowerCase())
            })
            console.log(state)
            setstate({
                query: e.target.value,
                list: results
            })

            pageTemp.value = results
            setPageInfo({ between: 3, total: results.length, limit: 25 })
            changePageInterval(page)

            if (results.length === 0) {
                alertMsg.current = "The name you are looking for was not found."
                alertType.current = 'warning'
                setAlerts(1)
                count.current = 1
            } else {
                setAlerts(0)
                count.current = 0
            }
        }

    }


    //Buscar por Nombre
    const searchName = (e) => {
        setQuery(e.target.value)
        const results = posts.filter(post => {
            if (e.target.value === "") return posts
            return post.description.toLowerCase().includes(e.target.value.toLowerCase())
        })
        setstate({
            query: e.target.value,
            list: results
        })

        if (results.length === 0) {
            alertMsg.current = "The name you are looking for was not found."
            alertType.current = 'warning'
            setAlerts(1)
            count.current = 1
        } else {
            setAlerts(0)
            count.current = 0
        }
    }

    //Ordernar de forma ASC o DES el campo seleccionado de la tabla por medio del ID del TH
    const sortByCreateAt = () => {
        setToggle(!toggle)

        if (toggle) {
            const numAscending = [...posts].sort((a, b) => a.created_at - b.created_at); //Aqui solo tengo que reemplazar por e.target.value
            setstate({
                query: toggle,
                list: numAscending
            })
            console.log(state)
        } else {
            const numDescending = [...posts].sort((a, b) => b.created_at - a.created_at);
            setstate({
                query: toggle,
                list: numDescending
            })
        }
    }

    const changePageInterval = (page) => {
        const temp = pageTemp.value
        if (page === 1) {
            initialInterval.current = 0;
            finalInterval.current = pageInfo.limit;

        } else if (page > 1) {
            initialInterval.current = (page - 1) * pageInfo.limit;
            finalInterval.current = page * pageInfo.limit;
            console.log(pageInfo.limit)
            console.log(finalInterval.current)
        }
        const intervalPosts = temp.slice(initialInterval.current, finalInterval.current);
        setstate({
            query: page,
            list: intervalPosts
        })
    }

    const changeLimitValue = () => {
        const selection = document.getElementById("inputShowPag")
        const selectValue = selection.value
        pageInfo.limit = selectValue
        changePageInterval(page)
    }

    //Navegacion a la pagina de detalle, con parametro
    const productDetailPage = (reference) => {
        console.log(reference)
        navigate(`/products/products/${reference}`, { id: reference });
    }

    const productAddPage = () => {
        navigate(`/products/products/product-create`);
    }

    const upload = async (e) => {
        e.preventDefault();

        //Leer excel y convertir a Json
        console.log('reading input file:');
        const file = e.target.files[0];
        const data = await file.arrayBuffer();
        const workbook = XLSX.read(data);
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        console.log(jsonData);

        //Recorrer el json para sacar la Referencia ya el body
        jsonData.forEach((elem, index) => {
            if (index > 0) {
                const product_ref = elem[0];
                const putData = { //Esta es la data final que se va a enviar al API, ya sea por POST o PUT
                    information: elem[1].replace(/'/g, ""),
                    product_status: "1"
                };
                console.log(elem[0])
                console.log(putData)


                async function updateProducts() {
                    const res = await fetch(`https://apiultrastore.grupodavid1.com/api/v1/editar_producto_detalle/${product_ref}`, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify(putData),
                    });
                    const datares = await res.json();
                    console.log(datares)
                    alertMsg.current = "Archivo importado exitosamente."
                    alertType.current = 'success'
                    setAlerts(1)
                }
                updateProducts()
            }
        })


        // if (e.target.files) {
        //     const reader = new FileReader()

        //     reader.onload = (e) => {
        //         const data = e.target.result
        //         const workbook = xlsx.read(data, { type: "array" })
        //         // organize xlsx data into desired format
        //         workbook.SheetNames.forEach((sheet) => {
        //             const worksheet = workbook.Sheets[sheet]
        //         })

        //     }
        //     reader.readAsArrayBuffer(e.target.files[0])
        // }

        // function maxArray(array) {
        //     var max = ''
        //     console.log(array)
        //     array.forEach((elem) => {
        //         // console.log(max)
        //         // console.log(elem)
        //         max = maxCell(max, elem)
        //         // console.log("max")
        //         // console.log(max)
        //     })
        //     return max
        // }

        // function maxCell(cell1, cell2) {
        //     var row1 = cell1.slice(1)
        //     var column1 = parseInt(cell1.slice(0, 1))
        //     var row2 = cell2.slice(1)
        //     var column2 = parseInt(cell2.slice(0, 1))

        //     var maxColumn = (column1 > column2) ? column1 : column2
        //     var maxRow = (row1 > row2) ? row1.toString() : row2.toString()

        //     return `${maxColumn}${maxRow}`
        // }

    }

    return (
        <>
            {alertn === 1 ? (
                <AppAlerts msg={alertMsg} colr={alertType}></AppAlerts>
            ) : ("")}

            <CContainer>
                <CRow className="justify-content-between">
                    <CCol xs={7}><h2 className='title-custom'>PRODUCTS</h2></CCol>
                    <CCol xs={3}>

                        {/* <CButton className='btn-custom' style={{ width: '100%' }}> */}
                            <form>
                                <input type="file" onChange={upload} className="custom-file-input"></input>
                            </form>
                        {/* </CButton> */}
                    </CCol>
                </CRow>
            </CContainer>

            <CContainer className='filterNavRow'>
                <CFormLabel className='filterNav1'>Filter By</CFormLabel>
                <CFormInput placeholder="Name" aria-label="Product name" className='filterNav2 input-custom' aria-describedby="button-addon2" onChange={searchName} />
                <CFormInput placeholder="Reference" aria-label="Product reference code" className='filterNav3 input-custom' aria-describedby="button-addon2" ref={inputRef} onChange={searchRefFilter} />
                <CFormSelect
                    id="inputStatus"
                    aria-label="Status"
                    className='filterNav4 input-custom'
                    onClick={searchStatus}
                    options={[
                        { label: 'Active', value: '1' },
                        { label: 'Inactive', value: '0' }
                    ]}
                />
                <CFormSelect
                    id="inputDepartment"
                    aria-label="Status"
                    className='filterNav8 input-custom'
                    onClick={searchDepartment}
                    options={[
                        { label: 'Departments', value: 'DEPARTMENTS' },
                        { label: 'Apparel', value: 'APPAREL' },
                        { label: 'Footwear', value: 'FOOTWEAR' },
                        { label: 'Hardware', value: 'HARDWARE' }
                    ]}
                />
                <CFormLabel className='filterNav5'></CFormLabel>
                <CFormLabel className='filterNav6'>Show</CFormLabel>
                <CFormSelect
                    id="inputShowPag"
                    aria-label="25"
                    className='filterNav7 input-custom'
                    onClick={changeLimitValue}
                    options={[
                        { label: '25', value: '25' },
                        { label: '50', value: '50' },
                        { label: '100', value: '100' }
                    ]}
                />
            </CContainer>

            {isLoading === true ? (<CSpinner className='spinner-custom' />) : ("")}

            <CTable className='table-prod-custom' id='tableProdCustom'>
                <CTableHead>
                    <CTableRow style={{ textTransform: "uppercase" }}>
                        <CTableHeaderCell scope="col">Image</CTableHeaderCell>
                        <CTableHeaderCell scope="col" id='description'>Product Name</CTableHeaderCell>
                        <CTableHeaderCell scope="col" id='department'>Department</CTableHeaderCell>
                        <CTableHeaderCell scope="col" id='price'>Price</CTableHeaderCell>
                        <CTableHeaderCell scope="col" id='available'>Stock</CTableHeaderCell>
                        <CTableHeaderCell scope="col" id='product_status'>Status</CTableHeaderCell>
                        <CTableHeaderCell scope="col" id='created_at' style={{ textAlign: 'center', cursor: 'pointer' }} onClick={() => sortByCreateAt()}> Create At
                            {/* <CIcon icon={icon.cilArrowTop} size="lg" /><CIcon icon={icon.cilArrowBottom} size="lg" /> */}
                        </CTableHeaderCell>
                        <CTableHeaderCell scope="col" >Edit</CTableHeaderCell>
                    </CTableRow>
                </CTableHead>

                {count.current === 0 ?
                    (
                        <CTableBody style={{ backgroundColor: '#c2c2c2' }} >
                            {state.query === '' ?  //TRAE A LA TABLA INICIAL POR DEFECTO, SINO LA COLOCÓ DARÁ NULL
                                posts.map(function (post, index) {
                                    return (
                                        <CTableRow key={index} className='table-row'>
                                            <CTableDataCell className='img-pd b-radius'>
                                                <CImage align="start" rounded src={`${ipTemp.current}${post.image}`} width={100} height={100} style={{ border: '2px solid var(--cui-light)' }} />
                                            </CTableDataCell>
                                            <CTableDataCell className='special-pd tb-box-1'><strong>{post.description}</strong><br></br> {post.reference} <br></br> {post.gender}</CTableDataCell>
                                            <CTableDataCell className='special-pd tb-box-2'><strong>{post.department}</strong> </CTableDataCell>
                                            <CTableDataCell className='special-pd tb-box-3'><strong>${typeof post.price === 'number' ? post.price.toFixed(2) : post.price}</strong> </CTableDataCell>
                                            <CTableDataCell className='special-pd tb-box-4'><strong>{post.available}</strong> </CTableDataCell>
                                            <CTableDataCell className='special-pd tb-box-5'><strong> {post.product_status === "\u0001" ? "Active" : "Inactive"}</strong></CTableDataCell>
                                            <CTableDataCell className='special-pd tb-box-7'><strong>{dateFormat(post.created_at, "mmmm d, yyyy")}</strong> <br></br><strong>{dateFormat(post.created_at, "HH:MM")}</strong></CTableDataCell>
                                            <CTableDataCell className='special-pd b-radius-2 tb-box-6'><CButton className='btn-custom-sec' onClick={() => productDetailPage(post.reference)}>Update</CButton></CTableDataCell>
                                        </CTableRow>
                                    )
                                })
                                :
                                state.list.map(function (post, index) { //TRAE A LA TABLA FILTRADA 
                                    return (
                                        <CTableRow key={index} className='table-row'>
                                            <CTableDataCell className='img-pd b-radius'>
                                                <CImage align="start" rounded src={`${ipTemp.current}${post.image}`} width={100} height={100} style={{ border: '2px solid var(--cui-light)' }} />
                                            </CTableDataCell>
                                            <CTableDataCell className='special-pd tb-box-1'><strong>{post.description}</strong><br></br> {post.reference} <br></br> {post.gender}</CTableDataCell>
                                            <CTableDataCell className='special-pd tb-box-2'><strong>{post.department}</strong> </CTableDataCell>
                                            <CTableDataCell className='special-pd tb-box-3'><strong>${typeof post.price === 'number' ? post.price.toFixed(2) : post.price}</strong> </CTableDataCell>
                                            <CTableDataCell className='special-pd tb-box-4'><strong>{post.available}</strong> </CTableDataCell>
                                            <CTableDataCell className='special-pd tb-box-5'><strong> {post.product_status === "\u0001" ? "Active" : "Inactive"}</strong></CTableDataCell>
                                            <CTableDataCell className='special-pd tb-box-7'><strong>{dateFormat(post.created_at, "mmmm d, yyyy")}</strong> <br></br><strong>{dateFormat(post.created_at, "HH:MM")}</strong>  </CTableDataCell>
                                            <CTableDataCell className='special-pd b-radius-2 tb-box-6'><CButton className='btn-custom-sec' onClick={() => productDetailPage(post.reference)}>Update</CButton></CTableDataCell>
                                        </CTableRow>
                                    )
                                })}
                        </CTableBody>
                    )
                    :
                    (
                        <CTableBody>
                            <CTableRow className='table-row'>
                                {/* <CTableDataCell style={{ width: "110px" }}>
                                    <CImage align="start" rounded src={`http://10.2.1.84:3000/${posts.image}`} width={100} height={100} />
                                
                                </CTableDataCell>
                                <CTableDataCell className='special-pd tb-box-1'> <h3>No Results</h3></CTableDataCell>
                                <CTableDataCell className='special-pd tb-box-2'></CTableDataCell>
                                <CTableDataCell className='special-pd tb-box-3'></CTableDataCell>
                                <CTableDataCell className='special-pd tb-box-4'></CTableDataCell>
                                <CTableDataCell className='special-pd tb-box-5'></CTableDataCell>
                                <CTableDataCell className='special-pd tb-box-6'></CTableDataCell> */}
                            </CTableRow>
                        </CTableBody>
                    )
                }
            </CTable>

            {count.current === 1 ? <Not_found></Not_found> : ''}

            <PaginationControl className='pagination-custom'
                page={page}
                between={pageInfo.between}
                total={pageInfo.total}
                limit={pageInfo.limit}
                changePage={(page) => {
                    setPage(page);
                    console.log(page)
                    changePageInterval(page);
                }}
                ellipsis={1}
            />
            {/* {showPagination()}
            <CImage fluid src={require(`../../../assets/images/${imgPrueba.current}`)} /> */}
        </>
    )
}

export default Products