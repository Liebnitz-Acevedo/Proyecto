import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import ReactDOM from 'react-dom'
import { CPaginationItem } from '@coreui/react'
import { useParams } from 'react-router-dom'
import { cilPencil, cilPlus, cilTrash, cilXCircle } from '@coreui/icons';
import './permisos.scss'
import {
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CRow,
    CTable,
    CPagination,
    CTableBody,
    CModal,
    CForm,
    CFormInput,
    CFormSelect,
    CModalContent,
    CModalHeader,
    CModalFooter,
    CFormTextarea,
    CModalDialog,
    CModalTitle,
    CModalBody,
    CTableCaption,
    CTableDataCell,
    CTableHead,
    CFormCheck,
    CButton,
    CTableHeaderCell,
    CTableRow,
    CContainer,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'
import { DocsExample } from 'src/components'


const Permisos = () => {
    const [visible, setVisible] = useState(false)
    const [visible1, setVisible1] = useState(false, [])
    const [posts, setPosts] = useState([]);
    /* Formulario de permisos*/
    const [slug, setSlug] = useState('')
    const [name, setName] = useState('')
    const [httpmethod, setMethod] = useState('')
    const [httppath, setPath] = useState('')
    const [message, setMessage] = useState('')


    const fetchUsers = () => {
        fetch('https://apiultrastore.grupodavid1.com/api/v1/permisos/todos/1')

            .then(response => {
                return response.json()
            })
            .then(data => {
                setPosts(data)
                console.log(data)
            })
    }

    useEffect(() => {
        fetchUsers()
    }, [])


    let handleSubmit = async (e) => {
        e.preventDefault();
        try {
            let res = await fetch('https://apiultrastore.grupodavid1.com/api/v1/crear_permisos', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    slug: slug,
                    name: name,
                    httpmethod: httpmethod,
                    httppath: httppath
                }),
            });
            let resJson = await res.json();
            if (res.status === 200) {
                setSlug(res.slug);
                setName(res.name);
                setMethod(res.http_method);
                setPath(res.http_path);
                setMessage("Guardado");
            } else {
                setMessage("Ocurrio un error");
            }
        } catch (err) {
            console.log(err);
        }
    };

    let eliminar = (id) => {
        fetch(`https://apiultrastore.grupodavid1.com/api/v1/eliminar_permiso/${id}`, {
            method: 'DELETE'
        })
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    let registro = this.state.registro.filter(c => c.id !== id);
                    this.setState({ registro });
                    console.log(id)
                }
            });
    }

    const mostrar = (id) => {
        fetch(`https://apiultrastore.grupodavid1.com/api/v1/permisos/${id}`)

            .then(response => {
                return response.json()
            })
            .then(data => {
                setVisible1(data)
                console.log(data.slug)
                if (data.id === id) {
                    console.log(data.id)
                    setSlug(data.slug);
                    setName(data.name);
                    setMethod(data.http_method);
                    setPath(data.http_path);
                    console.log(data.name)
                    console.log(data.http_method)
                    console.log(visible1)
                }
            })
    }


    async function editar() {

        let id = visible1.id
        console.log(visible1.id)

        console.log("boton editar");
        try {
            const res = await fetch(`https://apiultrastore.grupodavid1.com/api/v1/editar_permiso/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },

                body: JSON.stringify({
                    slug: slug,
                    name: name,
                    httpmethod: httpmethod,
                    httppath: httppath
                })

            })
            let resJson = await res.json();
            console.log("logro put ");
            console.log(resJson)
            if (res.status === 200) {
                setSlug(res.slug);
                setName(res.name);
                setMethod(res.httpmethod);
                setPath(res.httppath);
                setMessage("Guardado");
            } else {
                setMessage("Ocurrio un error");
            }
        } catch (err) {
            console.log(err);
        }
    };


    return (
        <>
            <CContainer style={{ padding: "20px 0px", verticalAlign: 'middle' }}>
                <CRow>
                    <CCol xs={9}>
                        <h2 className='title-custom'>PERMISOS</h2>
                    </CCol>
                    <CCol xs={3} className='btn-addProd mr-custom'>
                        <CButton color="primary" className='btn-custom' onClick={() => setVisible(!visible)}>Add New <CIcon icon={cilPlus} size="lg" /></CButton>
                    </CCol>
                </CRow>
            </CContainer>
            <CRow>
                {/* <CRow className="justify-content-end">
                    <CCol xs={3} sm={2}>
                        <CButton onClick={() => setVisible(!visible)} color="success">Crear nuevo</CButton>
                    </CCol>
                </CRow> */}
             <CModal visible={visible} onClose={() => { setVisible(false); window.location.reload() }} >
                    <CModalHeader onClose={() => { setVisible(false); window.location.reload() }}>
                        <CModalTitle>Crear Permiso</CModalTitle>
                    </CModalHeader>
                    <CModalBody>

                        <CForm onSubmist={handleSubmit} className="row g-3">
                            <CCol md={6}>
                                <CFormInput type="text" value={slug} onChange={(e) => setSlug(e.target.value)} label="Slug" required />
                            </CCol>
                            <CCol md={6}>
                                <CFormInput type="text" value={name} onChange={(e) => setName(e.target.value)} label="Nombre" required />
                            </CCol>
                            <CCol xs={12}>
                                <CFormInput type="text" value={httpmethod} onChange={(e) => setMethod(e.target.value)} label="HTTP method" placeholder="http method" />
                            </CCol>
                            <CCol xs={12}>
                                <CFormTextarea
                                    type="text"
                                    value={httppath} onChange={(e) => setPath(e.target.value)}
                                    label="HTTP path"
                                    rows={3}
                                ></CFormTextarea>
                            </CCol>

                            <CCol class="col-md-1 offset-md-3">
                                <CButton color="secondary" onClick={() => { setVisible(false); window.location.reload() }}>
                                    Cancelar
                                </CButton>
                            </CCol>
                            <CCol class="col-md-5 offset-md-2">
                                <CButton type="submit" color="primary">Guardar Cambios</CButton>
                            </CCol>
                            <div>{message ? <p>{message}</p> : null}</div>
                        </CForm>
                    </CModalBody>
                </CModal> 

                <CCol xs={12}>
                    <CCard className='card-custom'>
                        <CCardBody >
                            <CTable align="middle" responsive="md">
                                <CTableHead>
                                    <CTableRow style={{ textTransform: "uppercase" }}>
                                        <CTableHeaderCell scope="col">Id</CTableHeaderCell>
                                        <CTableHeaderCell scope="col">Slug</CTableHeaderCell>
                                        <CTableHeaderCell scope="col">Nombre</CTableHeaderCell>
                                        <CTableHeaderCell scope="col">Ruta</CTableHeaderCell>
                                        <CTableHeaderCell scope="col">Creado el  </CTableHeaderCell>
                                        <CTableHeaderCell scope="col">Actualizado</CTableHeaderCell>
                                        <CTableHeaderCell scope="col"></CTableHeaderCell>
                                        <CTableHeaderCell scope="col"></CTableHeaderCell>
                                    </CTableRow>
                                </CTableHead>

                                {posts && posts.length && (
                                    <CTableBody>
                                        {posts.map(post => (
                                            <CTableRow key={post.id}>
                                                <CTableDataCell className='tb-box-1prm'>{post.id}</CTableDataCell>
                                                <CTableDataCell className='tb-box-2prm'>{post.slug}</CTableDataCell>
                                                <CTableDataCell className='tb-box-3prm'>{post.name}</CTableDataCell>
                                                <CTableDataCell className='tb-box-4prm'>{post.http_path}</CTableDataCell>
                                                <CTableDataCell className='tb-box-5prm'>{post.created_at} </CTableDataCell>
                                                <CTableDataCell className='tb-box-6prm'>{post.updated_at}</CTableDataCell>
                                                <CTableDataCell className='tb-box-7prm'> <CButton onClick={() => mostrar(post.id)} className='btn-custom-icon'> <CIcon icon={cilPencil} size="lg" /></CButton></CTableDataCell>

                                            
                                                <CTableDataCell> <CButton onClick={() => { eliminar(post.id); window.location.reload() }} className='btn-custom-icon btn-custom-icon2'><CIcon icon={cilTrash} size="lg" /></CButton> </CTableDataCell>
                                            </CTableRow>))}
                                    </CTableBody>)}
                            </CTable>
                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow>

            <CModal visible={visible1} onClose={() => { setVisible1(false); window.location.reload() }} className='modal-custom'>
                                                    <CModalHeader onClose={() => setVisible1(false)}>
                                                        <CModalTitle >Editar Permiso {visible1.id}</CModalTitle>
                                                    </CModalHeader>
                                                    <CModalBody>

                                                        <CForm onSubmit={editar} className="row g-3">
                                                            <CCol md={6}>
                                                                <CFormInput type="text" value={slug} onChange={(e) => setSlug(e.target.value)} label="Slug" className='input-custom' required />
                                                            </CCol>
                                                            <CCol md={6}>
                                                                <CFormInput type="text" value={name} onChange={(e) => setName(e.target.value)} label="Nombre" className='input-custom' required />
                                                            </CCol>
                                                            <CCol xs={12}>
                                                                <CFormInput type="text" value={httpmethod} onChange={(e) => setMethod(e.target.value)} label="HTTP method"  className='input-custom' />
                                                            </CCol>
                                                            <CCol xs={12}>
                                                                <CFormTextarea
                                                                    value={httppath}
                                                                    onChange={(e) => setPath(e.target.value)}
                                                                    label="HTTP path"
                                                                    className='input-custom'
                                                                    rows={3}></CFormTextarea>
                                                            </CCol>

                                                            <CCol xs={6}>
                                                                <CButton color="secondary" onClick={() => { setVisible1(false); window.location.reload() }} className='btn-custom btn-custom2'>
                                                                    Cancel
                                                                </CButton>
                                                            </CCol>
                                                            <CCol xs={6}>
                                                                <CButton type="submit" color="primary" className='btn-custom'>Save</CButton>
                                                            </CCol>

                                                            <div className="message">{message ? <p>{message}</p> : null}</div>
                                                        </CForm>
                                                    </CModalBody>
                                                </CModal>
        </>
    )
}

export default Permisos
