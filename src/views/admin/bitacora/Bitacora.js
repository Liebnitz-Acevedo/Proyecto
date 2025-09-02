import React, { useState, useEffect, useRef } from 'react'
import { cilOptions } from '@coreui/icons';
import { AppAlerts } from '../../../components/index'
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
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


const Bitacora = () => {
    const navigate = useNavigate()
    const count = useRef(0);
    const [visible, setVisible] = useState(false)
    const [gets, setGets] = useState([]);
    const [pageTemp, setPageTemp] = useState([]);
    const [isLoading, setIsLoading] = useState(true)
    const [numero, setNumber] = useState(null)
    const alertType = useRef("");
    const alertMsg = useRef("");
    const [alertn, setAlerts] = useState([])


    useEffect(() => {

        setTimeout(() => { // Al acabarse el tiempo, el spinner desaparece. 
            setIsLoading(false);
            const url = 'https://apiultrastore.grupodavid1.com/api/v1/usuarios-sesiones'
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


    
    //Buscar por estatus
    const searchStatus = () => {
        const selection = document.getElementById("inputStatus")
        const selectValue = selection.value
        const url = `https://apiultrastore.grupodavid1.com/api/v1/ordenes/todos/${selectValue}`
        fetchBy(url)
        count.current = 0;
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
            <h2 className='title-custom'>Bitácora</h2>




            <CCol xs={6}>
                <CCard className='card-custom'>
                    <CCardBody>
                        <CTable align="middle" responsive="sm">
                            <CTableHead>
                                <CTableRow style={{ textTransform: "uppercase" }}>
                               
                                    <CTableHeaderCell scope="col">Usuario</CTableHeaderCell>
                                    <CTableHeaderCell scope="col">Correo</CTableHeaderCell>
                                    <CTableHeaderCell scope="col" id='orderdate'>Fecha de inicio de sesión</CTableHeaderCell>
                                </CTableRow>
                            </CTableHead>


                            <CTableBody>
                                {numDescending?.map(get => (
                                    <CTableRow key={get.user_id} >
                                        <CTableDataCell className='special-pd tb-box-1'>{get.name}</CTableDataCell>
                                        <CTableDataCell className='special-pd tb-box-2'>{get.email}</CTableDataCell>
                                        <CTableDataCell className='special-pd tb-box-3'>{dateFormat(get.session_date, "mmmm d, yyyy - HH:MM")}</CTableDataCell>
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

export default Bitacora