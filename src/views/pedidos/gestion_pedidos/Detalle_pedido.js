
import React, { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import './pedidos.scss'
import { cilPen, cilPlus, cilTrash, cilXCircle, cilCheck, cilArrowBottom } from '@coreui/icons';
import CIcon from '@coreui/icons-react'
import * as icon from '@coreui/icons'
import dateFormat from 'dateformat';
import { useNavigate } from "react-router-dom";
import { AppAlerts, AppBackButton, AppBreadcrumb } from '../../../components/index'
import {
    CCard,
    CBackdrop,
    CCardTitle,
    CTableDataCell,
    CTableBody,
    CTableHead,
    CCardBody,
    CCardHeader,
    CCol,
    CAlert,
    CRow,
    CTable,
    flexSwitchCheckDefault,
    CFormLabel,
    CModalFooter,
    CButton,
    CTableHeaderCell,
    CTableRow,
    CContainer,
    CFormInput,
    CForm,
    CModalBody,
    CModalHeader,
    CModalTitle,
    CModal,
} from '@coreui/react'
import * as XLSX from 'xlsx';
import exportFromJSON from 'export-from-json';
const fileName = 'json export ';
const exportType = 'xls';
// import { useForm } from "react-hook-form"



const Detalle_pedido = () => {
    const params = useParams()
    // const { register, handleSubmit, errors, reset } = useForm()
    const [get, setGets] = useState([])
    const [get_detail, setGets_detail] = useState([])
    const [visible, setVisible] = useState(false)
    const [visible1, setVisible1] = useState(false)
    const [visible2, setVisible2] = useState(false)
    const [size, setSize] = useState([])
    const [curva, setCurva] = useState({})
    const [referencia, setReferencia] = useState('')
    const [message, setMessage] = useState('')
    const [json, setJson] = useState([]);
    const [check, setCheck] = useState([]);
    const [itemsArray, setItemsArray] = useState([])
    const [jsonData, setJsonData] = useState([{}]);
    const [jsonDataNew, setJsonDataNew] = useState([]);
    const [refer, setRef] = useState(null);
    const [quantityModal, setQuantityModal] = useState(null)
    const alertType = useRef("");
    const alertMsg = useRef("");
    const [alertn, setAlerts] = useState([])
    let tempDate = new Date();
    let navigate = useNavigate();
    const totalFinal = useRef(null);
    const totalOrder = useRef(null);
    const [status, setStatus] = useState([])
    const statusOrder = useRef(null);
    useEffect(() => {

        allFetch()
    }, []);

    const allFetch = () => {

        //Trae la orden segun ID
        const url = `https://apiultrastore.grupodavid1.com/api/v1/ordenes/${params.id}`
        async function fetchDetail() {
            const response = await fetch(`${url}`, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            })
            const data = await response.json()
            console.log("ORDER BY ID")
            setGets(data)
            console.log(data)
            statusOrder.current = data[0].status
        }

        //TRAE EL DETALLE DE LA ORDEN SEGUN ID
        const url1 = `https://apiultrastore.grupodavid1.com/api/v1/ordenesdetalle/${params.id}`
        async function fetchOrder_detail() {
            const response = await fetch(`${url1}`, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            })
            const data = await response.json()
            console.log("ORDER DETAIL")
            setGets_detail(data)
            console.log(params.id)
        }
        fetchOrder_detail()
        fetchDetail()
    }


    //TRAE LAS CURVAS SEGUN REFERENCIA
    const mostrar_tallas = (referencia) => {
        setReferencia(referencia)
        fetch(`https://apiultrastore.grupodavid1.com/api/v1/ordenescurvas/${referencia}`)
            .then(response => {
                return response.json()
            })
            .then(data => {
                console.log("CURVAS")
                console.log(data)
                setSize(data)
                setCurva(data)
            })
    }


    //OJO : COLOCAR CAMPO ADICIONAL QUE SEA COMO UN STATUS PARA QUE SE PUEDA VER LA REFERENCIAS QUE YA SE ACTUALIZO
    const handleChange = (e, i, numcode, z) => {
        console.log(e.target.value)
        console.log(numcode)
        console.log(i)
        if (e.target.value <= z) {
            const pruebaItem = { curva: numcode, cantidad: e.target.value, referencia: refer, cod_bodega: 14 }
            itemsArray[i] = pruebaItem
            console.log(itemsArray)
            setJson(itemsArray)
        }
        else {
            alertMsg.current = "No puede ingresar un valor mayor al stock"
            alertType.current = 'warning'
            setAlerts(1)

        }
        // setCantidad(cantidad => ({
        //     ...cantidad,
        //     [numcode]: e.target.value,
        // }))

        /*   const newObject = {...cantidad};
          newObject[`${numcode}`] =  {value: e.target.value}
          setCantidad(newObject)
          console.log(numcode) */
    };

    const verificar_vacias = () => {
      
        for (let i = 0; i < get_detail.length; i++) {
            if (get_detail[i].quantity_seller !== null && get_detail[i].quantity_seller !== 0) {
                setVisible1(!visible1)
             
            }
            else {
                setVisible2(!visible2)
            }
        }
    }

    const  actualizar_totalOrder = () => {
      let totalO = 0
        for (let i = 0; i < get_detail.length; i++) {
            if (get_detail[i].quantity_seller !== null && get_detail[i].quantity_seller !== 0) {
                totalO += get_detail[i].price * get_detail[i].quantity_seller ;
                totalOrder.current = totalO
              
            }

            else{

                totalO += get_detail[i].price * get_detail[i].quantity_order
                totalOrder.current = totalO
            }
         
        }
        console.log(totalOrder)
        
        return totalOrder.current 
    }


    const compararDatas = () => {
        let total = 0
        for (let i = 0; i < size.length; i++) {
            if (json[i] !== undefined && jsonData[i] !== undefined) {
                console.log("ENTRA EN 1")
                jsonDataNew.push({ curva: json[i].curva, cantidad:json[i].cantidad, referencia: json[i].referencia, cod_bodega: 14 })
                total += parseInt(json[i].cantidad);
                totalFinal.current = total
                actualizar_total(totalFinal.current)
                console.log("TOTAL" + total)

                console.log(jsonDataNew)
            } else if (json[i] === undefined) {
                console.log("ENTRA EN 2")
                jsonDataNew.push({ curva: jsonData[i].curva, cantidad:jsonData[i].cantidad, referencia: jsonData[i].referencia, cod_bodega: 14 })
                total += parseInt(jsonData[i].cantidad);
                totalFinal.current = total
                actualizar_total(totalFinal.current)
                console.log(total)
                console.log("TOTAL" + total)

            } else if (jsonData[i] === undefined) {
                console.log("ENTRA EN 3")
                jsonDataNew.push({ curva: json[i].curva, cantidad: json[i].cantidad, referencia: json[i].referencia, cod_bodega: 14 })
                total += parseInt(json[i].cantidad);
                actualizar_total(total)
                console.log("TOTAL" + total)
            }
            console.log(jsonDataNew)
            console.log(totalFinal.current)
        }
    }

    async function guardar_pedido(e) {
        e.preventDefault();

        compararDatas()
        //TRAE LOS DATOS PARA EL NUEVO JSON
        console.log("json")
        console.log(json)

        //LO QUE HAY ACTUALMENTE EN EL JSON
        console.log("jsonData")
        console.log(jsonData)

        /*   
           const tallas = curva.map((curv, index) => curv.itemcode[index]);
           console.log(tallas) */
        let jsonString = JSON.stringify(jsonDataNew)
        console.log("|Este es el jsonString FINAL")
        console.log(jsonString)

        /*    let jsonString2 = JSON.stringify(size)
           console.log(jsonString2) */

        try {
            const res = await fetch(`https://apiultrastore.grupodavid1.com/api/v1/ordenupdateitems/${params.id}/${referencia}/${jsonString}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: jsonString
            })


            let resJson = await res.json();
            console.log(resJson)
            if (res.status === 200) {
                // setMessage("Guardado");
                alertMsg.current = "Actualización Exitosa."
                alertType.current = 'success'
                setAlerts(1)
                setJsonDataNew([])
            } else {
                setMessage("Ocurrio un error");
                alertMsg.current = "Ha ocurrido un error."
                alertType.current = 'error'
                setAlerts(1)
                setJsonDataNew([])
            }
        } catch (err) {
            console.log(err);
        }
        // mostrar_tallas()
    }


    async function actualizar_total(quantity_seller) {
        fetch(`https://apiultrastore.grupodavid1.com/api/v1/ordenunitsellerdet/${params.id}/${referencia}/${quantity_seller}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ quantity_seller: quantity_seller })
        })
    }


    async function exportar_excel() {

        fetch(`https://apiultrastore.grupodavid1.com/api/v1/ordenconsultaitems/${params.id}`)
            .then(response => {
                return response.json()
            })
            .then(data => {
                /* const object =JSON.parse(data.Resultados) */
                let prueba = data.map(x => JSON.parse(x.itemscode))
                let prueba2 = []
                prueba.map(y => y.map(x => prueba2.push(x)))
                console.log(prueba2)
                const worksheet = XLSX.utils.json_to_sheet(prueba2);
                const workbook = XLSX.utils.book_new();
                XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
                //let buffer = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });
                //XLSX.write(workbook, { bookType: "xlsx", type: "binary" });
                XLSX.writeFile(workbook, "Order" + params.id + "_" + dateFormat(tempDate, "mmmm d, yyyy - HH:MM  ") + ".xlsx");
            })
    }


    const json_guardado = (referencia) => {
        fetch(`https://apiultrastore.grupodavid1.com/api/v1/ordenconsultaitems/${params.id}/${referencia}`)
            .then(response => {
                return response.json()
            })
            .then(data => {
                const obj = data.Resultados
                let arr = eval(obj);
                const ar = arr[0][`${"itemscode"}`]
                let k = JSON.parse(ar)
                let dt = Object.values(k)
                const all = dt.map((q, index) => q.cantidad);
                setCheck(all)
                console.log(all)
                console.log("datos del json")
                console.log(k)
                setJsonData(k)
            })
    }


    const estado_orden = (id_status) => {
        fetch(`https://apiultrastore.grupodavid1.com/api/v1/ordenstatus/${params.id}/${id_status}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
        })

        fetch(`https://apiultrastore.grupodavid1.com/api/v1/ordenupdatetotalseller/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
        })
    }



    return (
        <>
            {alertn === 1 ? (
                <AppAlerts msg={alertMsg} colr={alertType}></AppAlerts>
            ) : ("")}
            <AppBackButton></AppBackButton>

            <CRow>
                {get?.map((gets, index) => (
                    <CCol xs={12} key={index} >
                        <CCard className='card-custom'>
                            <CCardBody>
                                <CRow>
                                    <CCol md={2}>
                                        <CCardTitle className='order-title' id='order-title'>ORDER N°:  {gets.numberorder}</CCardTitle>
                                    </CCol>
                                    <CCol md={2}>
                                        <CCardTitle><span className={`${gets.id_status === 1 ? 'status-custom' : `${gets.id_status === 2 ? 'status-custom2' : 'status-custom3'}`}`}>{gets.status}</span></CCardTitle>
                                    </CCol>
                                    <CCol md={2}>
                                        <CCardTitle className='order-subtitle'>Customer: {gets.customer}</CCardTitle>
                                    </CCol>

                                    <CCol md={2}>
                                        <CCardTitle className='order-subtitle'> Order Total: ${new Intl.NumberFormat('en-US', { maximumSignificantDigits: 3 }).format(actualizar_totalOrder())}</CCardTitle>
                                    </CCol>
                                    
                                    <CCol md={3} style={{ display: 'flex', justifyContent: 'center' }}>
                                        <CButton onClick={() => verificar_vacias()} color="primary" className='btn-custom' style={{ width: '75%', padding: '5px' }}>  {gets.id_status === 1 ? "CLOSE ORDER": "DOWNLOAD"} </CButton>
                                    </CCol>
                                </CRow>
                            </CCardBody>
                        </CCard>
                    </CCol>
                ))}

            </CRow>
            
            <>
                <CModal visible={visible1} onClose={() => setVisible1(false)}>
                    <CModalHeader onClose={() => setVisible1(false)}>
                        <CModalTitle>Cerrar Orden</CModalTitle>
                    </CModalHeader>
                    <CModalBody>¿Está seguro que desea cerrar la orden? </CModalBody>
                    <CModalFooter>
                        <CButton color="secondary" onClick={() => setVisible1(false)}>
                            Cancel
                        </CButton>
                        <CButton onClick={() => { exportar_excel(); navigate(-1, 0); estado_orden(2) }} color="primary">Save</CButton>
                    </CModalFooter>
                </CModal>
            </>

            <>
                <CModal visible={visible2} onClose={() => setVisible2(false)}>
                    <CModalHeader onClose={() => setVisible2(false)}>
                        <CModalTitle>Error</CModalTitle>
                    </CModalHeader>
                    <CModalBody> No puede cerrar la orden si hay referencias sin cantidades asignadas </CModalBody>
                    <CModalFooter>
                        <CButton color="danger" onClick={() => setVisible2(false)}>
                            Salir
                        </CButton>
                    </CModalFooter>
                </CModal>
            </>

            <br></br>

            <CCol xs={12}>
                <CCard className='card-custom'>
                    <CCardBody  >
                        <CTable align="middle" responsive="md">
                            <CTableHead>
                                <CTableRow style={{ textTransform: "uppercase" }}>
                                    <CTableHeaderCell scope="col" >Reference</CTableHeaderCell>
                                    <CTableHeaderCell scope="col" >Description</CTableHeaderCell>
                                    <CTableHeaderCell scope="col" >Price</CTableHeaderCell>
                                    <CTableHeaderCell scope="col" >Quantity </CTableHeaderCell>
                                    <CTableHeaderCell scope="col" >Sub Total</CTableHeaderCell>
                                    <CTableHeaderCell scope="col" >Sold </CTableHeaderCell>
                                    <CTableHeaderCell scope="col" >Amount </CTableHeaderCell>
                                    <CTableHeaderCell scope="col" ></CTableHeaderCell>

                                </CTableRow>
                            </CTableHead>

                            {get_detail.length != null && (
                                <CTableBody  >
                                    {get_detail?.map((gdet, index) => (
                                        <CTableRow key={index} >
                                            <CTableDataCell >{gdet.reference}</CTableDataCell>
                                            <CTableDataCell >{gdet.description} </CTableDataCell>
                                            <CTableDataCell  >${new Intl.NumberFormat('en-US', { maximumSignificantDigits: 3 }).format(gdet.price)}</CTableDataCell>
                                            <CTableDataCell >{gdet.quantity_order}</CTableDataCell>
                                            <CTableDataCell > ${new Intl.NumberFormat('en-US', { maximumSignificantDigits: 3 }).format(gdet.price * gdet.quantity_order)}</CTableDataCell>
                                            <CTableDataCell  >{gdet.quantity_seller}</CTableDataCell>
                                            <CTableDataCell  > ${new Intl.NumberFormat('en-US', { maximumSignificantDigits: 3 }).format(gdet.price * gdet.quantity_seller)}</CTableDataCell>
                                            <CTableDataCell > {gdet.quantity_seller !== null && gdet.quantity_seller !== 0 ? <CButton className='btn-custom-sec' size="sm" onClick={() => { setVisible(!visible); mostrar_tallas(gdet.reference); setQuantityModal(gdet.quantity_order); json_guardado(gdet.reference); setRef(gdet.reference) }}> Ok <CIcon icon={icon.cilCheckCircle} size="lg" /> </CButton> : <CButton className='btn-custom-sec2' size="sm" onClick={() => { setVisible(!visible); mostrar_tallas(gdet.reference); setQuantityModal(gdet.quantity_order); json_guardado(gdet.reference); setRef(gdet.reference) }} > Ver <CIcon icon={icon.cilArrowCircleRight} size="lg" /> </CButton>} </CTableDataCell>
                                        </CTableRow>
                                    ))}
                                </CTableBody>
                            )}
                        </CTable>


                        <CModal visible={visible} onClose={() => { setVisible(false); setCheck([]); setAlerts(0); navigate(0) }} className='modal-custom'>
                            <CModalHeader onClose={() => { setVisible(false); setCheck([]); setAlerts(0); navigate(0) }}>
                                <CModalTitle>Cantidad Solicitada:  {quantityModal} </CModalTitle>
                            </CModalHeader>
                            <CModalBody>

                                <CForm onSubmit={guardar_pedido} className="row g-1">
                                    {size.length != null && (
                                        <CContainer md id="inputs-modal-custom">
                                            {size?.map((siz, index) => (
                                                <CRow key={index} className="mb-3" >
                                                    <CCol sm={3}>
                                                        <CFormLabel className="">{siz.itemcode}</CFormLabel>
                                                    </CCol>
                                                    <CCol sm={6}>
                                                        {statusOrder.current === 'PROCESSED' ? (
                                                            <CFormInput type="number" max={siz.available} pattern="[0-9]{0,13}" defaultValue={check[index]} onChange={e => handleChange(e, index, siz.itemcode, siz.available)} className='input-custom input-modal-custom'  required disabled="disabled"/>
                                                        ):(
                                                            <CFormInput type="number" max={siz.available} pattern="[0-9]{0,13}" defaultValue={check[index]} onChange={e => handleChange(e, index, siz.itemcode, siz.available)} className='input-custom input-modal-custom' required />
                                                        )}
                                                        
                                                    </CCol>
                                                    <CCol sm={3}>
                                                        <CFormLabel >cant: {siz.available}</CFormLabel>
                                                    </CCol>

                                                </CRow>
                                            ))}
                                        </CContainer>
                                    )}

                                    <CCol xs={6}>
                                        <CButton color="secondary" onClick={() => { setVisible(false); window.location.reload(false); }} className='btn-custom btn-custom2'>
                                            Cancel
                                        </CButton>
                                    </CCol> 
                                    <CCol xs={6}>
                                        
                                        <CButton type="submit" color="primary" className='btn-custom'>Save</CButton>
                                    </CCol>
                                    <div>{message ? <p>{message}</p> : null}</div>
                                </CForm>
                            </CModalBody>
                        </CModal>
                    </CCardBody>
                </CCard>
            </CCol>
        </>
    );

}
export default Detalle_pedido