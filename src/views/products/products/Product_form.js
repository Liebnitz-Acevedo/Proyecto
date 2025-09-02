import {
    CCard,
    CCardBody,
    CCol,
    CRow,
    CButton,
    CFormInput,
    CForm,
    CFormCheck,
    CFormTextarea,
    CAlert,
    CCardImage,
    CCardTitle,
    CCardText,
    CImage,
    CCardGroup,
    CNav,
    CTabPane,
    CNavItem,
    CNavLink,
    CTabContent
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import * as icon from '@coreui/icons'
import './products.scss'
import React, { useRef, useState, useEffect } from "react";
import { AppAlerts, AppBackButton, AppBreadcrumb } from '../../../components/index'
// import {} from '../../../../public'


const Product_Form = (props) => {
    let data = useRef([])
    const count = useRef(0)
    const prod_desc = useRef(null)
    const prod_ref = useRef(null)
    const prod_sku = useRef(null)
    const prod_brand = useRef(null)
    const prod_collection = useRef(null)
    const prod_class = useRef(null)
    const prod_department = useRef(null)
    const prod_style = useRef(null)
    const prod_color = useRef(null)

    const prod_info = useRef(null)
    const prod_status = useRef(null)
    const prod_img = useRef(null)
    const prod_imCol = useRef([])
    const [postResult, setPostResult] = useState(null)

    const image_prod = useRef("")
    const image_prod_col = useRef("")
    const check_btn = useRef(null)

    const [text_head, setText_head] = useState("")
    const [title_head, setTitle_head] = useState("")

    const alertType = useRef("");
    const alertMsg = useRef("");
    const [alertn, setAlerts] = useState([])
    const [imageColList, setImageColList] = useState([])
    const temImageColList = useRef(null);
    const ipTemp = useRef('https://ultrastore.grupodavid.com/');

    function importAll(r) {
        return r.keys().map(r);
    }

    // const images = importAll(require.context('http://10.2.1.84:3000/images/BD7932/', false, /\.(png|jpe?g|svg)$/));
    // console.log(images)

    useEffect(() => {
        let new_data = props
        data = new_data.data[0]

        console.log(data)

        if (data) {
            count.current = 1
            prod_desc.current.value = data.description
            prod_ref.current.value = data.reference
            prod_sku.current.value = data.sku
            prod_brand.current.value = data.brandName
            prod_collection.current.value = data.collection
            prod_info.current.value = data.information
            prod_status.current.checked = data.product_status === '\u0000' ? false : true
            prod_department.current.value = data.department
            prod_class.current.value = data.class
            prod_style.current.value = data.style
            prod_color.current.value = data.color
            prod_imCol.current = data.imagecollection

            prod_img.current = ipTemp.current + data.image
            image_prod.current = data.image
            check_btn.current = prod_status.current.checked
            image_prod_col.current = JSON.parse(prod_imCol.current)
            // image_prod_col.current = "http://10.2.1.84:3000/" + prod_imCol.current.replace(/"/g, "")
            setImageColList(image_prod_col.current)
            console.log(image_prod_col.current)

            if (image_prod_col.current === null) {
                temImageColList.current = 0
            } else if (image_prod_col.current.length >= 1) {
                temImageColList.current = 1
            } else {
                temImageColList.current = 0
            }

            setTitle_head(data.description)
            setText_head(data.reference)
            console.log("Esto es UPDATE")
        } else {
            count.current = 0
            console.log("Esto es CREATE")
        }

    }, [data.current]);

    const handleChange = (event) => {
        check_btn.current = event.target.checked
        console.log(event.target.checked)
        // check_btn.current = prod_status.current.checked
    }

    async function handleSubmit() {
        const ref = prod_ref.current.value
        const info = prod_info.current.value
        const postData = { //Esta es la data final que se va a enviar al API, ya sea por POST o PUT
            reference: prod_ref.current.value,
            sku: prod_sku.current.value,
            information: info.replace(/'/g, ""),
            product_status: check_btn.current === false ? "0" : "1",
            image: image_prod.current, //valores a actualizar
            image_collection: prod_imCol.current
        };
        // console.log(postData)

        if (ref && count.current === 1) { //Validación y petición para PUT
            console.log("Actualizando producto")
            console.log(ref)

            async function updateProducts() {
                const res = await fetch(`https://apiultrastore.grupodavid1.com/api/v1/editar_producto_detalle/${ref}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(postData),
                });
                const datares = await res.json();
                console.log(postData)
                console.log(datares)
                alertMsg.current = "El producto se ha actualizado correctamente."
                alertType.current = 'success'
                setAlerts(1)
            }
            updateProducts()
        } else if (ref && count.current === 0) { //Validación y petición para POST
            console.log("Creando producto")
            // const res = await fetch(`https://apiultrastore.grupodavid1.com/api/v1/crear_producto_detalle`, {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //         'Accept': 'application/json'
            //     },
            //     body: JSON.stringify(postData),
            // });
            // const datares = await res.json();
            // console.log(datares)
            // { datares ? alert_status.current = 2 : alert_status.current = 0 }
            // alertMsg.current = "El producto se ha actualizado correctamente."
            // alertType.current = 'var(--cui-danger)'
        }
    }


    return (
        <>
            {alertn === 1 ? (
                <AppAlerts msg={alertMsg} colr={alertType}></AppAlerts>
            ) : ("")}

            <AppBackButton></AppBackButton>
            <CRow>
                <CCol xs={12}>
                    <CCard className="mb-4 card-custom">
                        <CCardBody>
                            {/* {alert_status.current === 0 ? '' : <CAlert color="success" variant="solid">{alert_msg.current}!</CAlert>} */}
                            {count.current === 1 ? (
                                <CCard className="prod-detail-header" >
                                    <CRow className="g-0">
                                        <CCol md={2}>
                                            <CImage align="start" rounded src={prod_img.current} className="prod-detail-header-img" />
                                        </CCol>
                                        <CCol md={10}>
                                            <CCardBody>
                                                <CCardTitle className='prod-detail-header-title'>{title_head}</CCardTitle>
                                                <CCardText className='prod-detail-header-text'>
                                                    {text_head}
                                                </CCardText>
                                            </CCardBody>
                                        </CCol>
                                    </CRow>
                                </CCard>
                            ) :
                                <h2 className='title-custom' style={{ fontStyle: "normal" }}>NEW PRODUCT</h2>}


                            <CNav variant="tabs" className="justify-content-end tab-custom">
                                <CNavItem>
                                    <CNavLink active>
                                        Information
                                    </CNavLink>
                                </CNavItem>
                            </CNav>

                            <CForm className="row g-3" style={{ paddingTop: '20px' }}>
                                <CCol md={6} className='grid-custom-prod'>
                                    <CCol md={12} style={{ paddingBottom: '15px' }}>
                                        <CFormInput id="prodDescription" ref={prod_desc} label="Description" disabled />
                                    </CCol>
                                    <CCol md={12}>
                                        <CFormInput id="prodBrand" ref={prod_brand} label="Brand" disabled />
                                    </CCol>
                                    <CCol md={12}>
                                        <CFormInput id="prodSKU" ref={prod_sku} label="SKU" />
                                    </CCol>
                                    <CCol md={12}>
                                        <CFormInput id="prodReference" ref={prod_ref} label="Reference" />
                                    </CCol>
                                    <CCol md={12}>
                                        <CFormTextarea id="prodInformation" ref={prod_info} label="Information" rows={6} ></CFormTextarea>
                                    </CCol>
                                </CCol>

                                <CCol md={6} className='grid-custom-prod'>
                                    <CCol md={12}>
                                        <CFormInput id="prodCollection" ref={prod_collection} label="Collection" disabled />
                                    </CCol>


                                    <CCol md={12}>
                                        <CFormInput id="prodDepartment" ref={prod_department} label="Department" disabled />
                                    </CCol>
                                    <CCol md={12}>
                                        <CFormInput id="prodClass" ref={prod_class} label="Class" disabled />
                                    </CCol>
                                    <CCol md={12}>
                                        <CFormInput id="prodStyle" ref={prod_style} label="Style" disabled />
                                    </CCol>
                                    <CCol md={12}>
                                        <CFormInput id="prodColor" ref={prod_color} label="Color" disabled />
                                    </CCol>
                                    <CCol md={12}>
                                        {/* {check_btn.current === false ? checked : ''} */}
                                        <CFormCheck type="checkbox" id="productStatus" ref={prod_status} defaultChecked={check_btn.current} label="Active SKU" onChange={handleChange} />
                                    </CCol>
                                    <CCol md={12} style={{ display: 'flex', justifyContent: 'center' }}>
                                        <CButton onClick={handleSubmit} className='btn-custom'>Save</CButton>
                                    </CCol>
                                </CCol>

                            </CForm>

                            <CNav variant="tabs" className="justify-content-end tab-custom">
                                <CNavItem>
                                    <CNavLink active>
                                        Images
                                    </CNavLink>
                                </CNavItem>
                            </CNav>
                            <CCard className="gallery-custom">
                                {temImageColList.current === 0 ? ("") : (
                                    <CRow className="g-0 row-gallery-custom" >
                                        <CImage align="start" src={prod_img.current} className="img-gallery-custom" />
                                        {imageColList.map(function (img, index) {
                                            const i = `${ipTemp.current}` + img;
                                            return (
                                                <CImage align="start" key={index} src={i} className="img-gallery-custom" />
                                            )
                                        })}
                                    </CRow>
                                )}
                            </CCard>
                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow>
        </>
    )
}

export default Product_Form
