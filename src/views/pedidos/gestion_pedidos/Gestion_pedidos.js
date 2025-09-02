import React, { useState, useEffect, useRef } from 'react'
import { cilOptions } from '@coreui/icons';
import { AppAlerts } from '../../../components/index'
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import './pedidos.scss'
import { useNavigate } from 'react-router-dom'
import dateFormat from 'dateformat';
import { cilPen, cilCheckAlt, cilXCircle, cilPlus, cilTrash, cilCheck } from '@coreui/icons';
import {
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CFormInput,
    CFormSelect,
    CRow,
    CTable,
    flexSwitchCheckDefault,
    CTableBody,
    CTableCaption,
    CFormLabel,
    CTableDataCell,
    CPaginationItem,
    CPagination,
    CTableHead,
    CFormCheck,
    CButton,
    CModalBody,
    CModalHeader,
    CModalTitle,
    CModal,
    CTableHeaderCell,
    CTableRow,
    CContainer,
    CModalFooter,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import * as icon from '@coreui/icons'


const Gestion_pedidos = () => {
    const navigate = useNavigate()
    const count = useRef(0);
    const inputRef = useRef(null)
    const alertRef = useRef(0)
    const [order, setOrder] = useState([])
    const [visible, setVisible] = useState(false)
    const [gets, setGets] = useState([]);
    const [get_det, setGets_detail] = useState([]);
    const [state, setstate] = useState({ query: '', list: [] })
    const [page, setPage] = useState(1);
    const [rpg, setrpg] = useState(5);
    const [check, setCheck] = useState([]);
    const [unit, setUnit] = useState([]);
    const [toggle, setToggle] = useState(false);
    const [referencia, setReferencia] = useState('')
    const [pageTemp, setPageTemp] = useState([]);
    const [isLoading, setIsLoading] = useState(true)
    const [numero, setNumber] = useState(null)
    const alertType = useRef("");
    const alertMsg = useRef("");
    const totalFinal = useRef(null);
    const totalunidad = useRef(null);
    const [unity, setUnity] = useState(null)
    const [alertn, setAlerts] = useState([])


    /*    const fetchOrders = () => {
   
           fetch("http://10.0.20.2:18789/api/v1/ordenes/todos/1")
               .then(response => {
                   return response.json()
               })
               .then(data => {
                   setGets(data)
                   console.log(data)
               
               })
             
       } */


    useEffect(() => {

        setTimeout(() => { // Al acabarse el tiempo, el spinner desaparece. 
            setIsLoading(false);
            const url = 'https://apiultrastore.grupodavid1.com/api/v1/ordenes/todos/1'
            fetchBy(url)
        }, 500);
    }, [])



    //Funcion que hace la busqueda

    const fetchBy = (url) => {

        async function fetchOrders() {
            const response = await fetch(`${url}`, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            })
            const data = await response.json()

            if (count.current === 1 && data === null) {
                console.log("Este es un error de referencia inexistente");
            } else if (data) {
                setGets(data)
                pageTemp.value = data
             
            }
        }

        fetchOrders()

    }

/* 
    const detalle_unidad = (id) => {
        console.log()
        fetch(`https://apiultrastore.grupodavid1.com/api/v1/ordenesdetalle/${id}`)
            .then(response => {
                return response.json()
            })
            .then(data => {
            setGets_detail(data)
                let unidad = 0
                for (let i = 0; i < get_det.length; i++) {
                    unidad += get_det[i].quantity_order;
                    totalunidad.current = unidad
                } return totalunidad.current
            })

    } */

    
    //Buscar por estatus
    const searchStatus = () => {
        const selection = document.getElementById("inputStatus")
        const selectValue = selection.value
        const url = `https://apiultrastore.grupodavid1.com/api/v1/ordenes/todos/${selectValue}`
        fetchBy(url)
        count.current = 0;
    }


    const cancelar_orden = (number, id_status) => {

        fetch(`https://apiultrastore.grupodavid1.com/api/v1/ordenstatus/${number}/${id_status}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },

        })

        alertMsg.current = "Se ha cancelado la orden."
        alertType.current = 'error'
        setAlerts(1)
        setTimeout(() => {
            navigate(0)
        }, 5000);

    }

    const pedidodetailpage = (reference) => {
        console.log(reference)
        navigate(`/pedidos/gestion_pedidos/Detalle_pedido/${reference}`, { id: reference });
    }



    //Ordernar de forma ASC o DES el campo seleccionado de la tabla por medio del ID del TH
    /*  const numAscending = [...gets].sort((a, b) => (a.orderdate > b.orderdate)? 1 : -1);
     console.log("Acsender");
     console.log(numAscending); */
    const numDescending = [...gets].sort((a, b) => (a.orderdate < b.orderdate) ? 1 : -1);
    console.log("Descender");
    console.log(numDescending);


    return (
        <>

            {alertn === 1 ? (
                <AppAlerts msg={alertMsg} colr={alertType}></AppAlerts>
            ) : ("")}
            <h2 className='title-custom'>ORDERS</h2>


            <CContainer className='filterNavRow'>

                <CFormSelect
                    id="inputStatus"
                    aria-label="Status"
                    className='filterNav2 input-custom'
                    onClick={searchStatus}
                    options={[
                        { label: 'REGISTERED', value: '1' },
                        { label: 'PROCESSED', value: '2' },
                        { label: 'CANCELLED', value: '3' }
                    ]}
                />

                <CFormLabel className='filterNav5'></CFormLabel>

            </CContainer>

            <>
                <CModal visible={visible} onClose={() => setVisible(false)}>
                    <CModalHeader onClose={() => setVisible(false)}>
                        <CModalTitle>Cancelar Orden</CModalTitle>
                    </CModalHeader>
                    <CModalBody>¿Está seguro que desea cancelar la orden? </CModalBody>
                    <CModalFooter>
                        <CButton color="warning" onClick={() => setVisible(false)}>
                            Omitir
                        </CButton>
                        <CButton onClick={() => { cancelar_orden(numero, 3) }} color="success">Cancelar Orden</CButton>
                    </CModalFooter>
                </CModal>
            </>


            <CCol xs={12}>
                <CCard className='card-custom'>
                    <CCardBody>
                        <CTable align="middle" responsive="md">
                            <CTableHead>
                                <CTableRow style={{ textTransform: "uppercase" }}>
                                    <CTableHeaderCell scope="col">Status</CTableHeaderCell>
                                    <CTableHeaderCell scope="col" style={{ textAlign: 'center' }}>N° order</CTableHeaderCell>
                                    <CTableHeaderCell scope="col">Customer</CTableHeaderCell>
                                    <CTableHeaderCell scope="col">Quantity</CTableHeaderCell>
                                    <CTableHeaderCell scope="col">Amount</CTableHeaderCell>
                                    <CTableHeaderCell scope="col" id='orderdate'>Date</CTableHeaderCell>
                                    <CTableHeaderCell scope="col"> </CTableHeaderCell>
                                    <CTableHeaderCell scope="col"> </CTableHeaderCell>
                                </CTableRow>
                            </CTableHead>


                            <CTableBody>
                                {numDescending?.map(get => (
                                    <CTableRow key={get.numberorder} >
                                        <CTableDataCell> <span className={`${get.id_status === 1 ? 'status-custom' : `${get.id_status === 2 ? 'status-custom2' : 'status-custom3'}`}`}>{get.status}</span> </CTableDataCell>
                                        <CTableDataCell style={{ textAlign: 'center' }}>{get.numberorder}</CTableDataCell>
                                        <CTableDataCell>{get.customer}</CTableDataCell>
                                        <CTableDataCell>{get.units_orders}</CTableDataCell>
                                        <CTableDataCell>${new Intl.NumberFormat('en-US', { maximumSignificantDigits: 3 }).format(get.total_order)}</CTableDataCell>
                                        <CTableDataCell>{dateFormat(get.orderdate, "mmmm d, yyyy - HH:MM")}</CTableDataCell>
                                        {get.id_status !== 3 ?
                                            <CTableDataCell>
                                                <CButton size="sm" color="info" onClick={() => pedidodetailpage(get.numberorder)} className='btn-custom-sec'> <CIcon icon={cilPen} size="lg" /></CButton>
                                            </CTableDataCell>
                                            : null}
                                        {get.id_status === 1 ?
                                            <CTableDataCell> <CButton size="sm" className='btn-custom-sec-red btn-custom-sec' onClick={() => { setVisible(!visible); setNumber(get.numberorder) }} color="danger"> <CIcon icon={cilXCircle} size="lg" /></CButton> </CTableDataCell>
                                            : null}
                                    </CTableRow>
                                ))}
   
                            </CTableBody>


                        </CTable>

                    </CCardBody>
                </CCard>
            </CCol>



        </>
    );
}

export default Gestion_pedidos