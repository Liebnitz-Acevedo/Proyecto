import React from 'react'
import { useState, useRef } from 'react'
import { useEffect } from 'react'
import CIcon from '@coreui/icons-react'
import { cilOptions } from '@coreui/icons';
import { cilPencil, cilPlus, cilTrash, cilXCircle } from '@coreui/icons';
import './roles.scss'

import {
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CRow,
    CTable,
    flexSwitchCheckDefault,
    CTableBody,
    CModal,
    CForm,
    select,
    option,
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

import { DocsExample } from 'src/components'


const Roles = () => {
    const [visible, setVisible] = useState(false)
    const [visible1, setVisible1] = useState(false)
    const [slug, setSlug] = useState('')
    const [name, setName] = useState('')
    const [message, setMessage] = useState('')
    const [posts, setPosts] = useState([]);
    const [permiso, setPermiso] = useState([])
    const [permiso_rol, setPermiso_rol] = useState([])
    const [checktest, setChecktest] = useState('');
    const [datos, setDatos] = useState([]);
    const [allPerRol, setAllPerRol] = useState([]);
    const per_rol = []

    const fetchUsers = () => {
        fetch("https://apiultrastore.grupodavid1.com/api/v1/roles/todos/1")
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
            let res = await fetch('https://apiultrastore.grupodavid1.com/api/v1/crear_roles', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    slug: slug,
                    name: name
                }),
            });

            let resJson = await res.json();
            if (res.status === 200) {
                setSlug(res.slug);
                setName(res.name);
                setMessage("Guardado");
            } else {
                setMessage("Ocurrio un error");
            }

        } catch (err) {
            console.log(err);
        }
    };


    let eliminar = (id) => {
        fetch(`https://apiultrastore.grupodavid1.com/api/v1/eliminar_roles/${id}`, {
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
        console.log(id)
        setChecktest(id)
        fetch(`https://apiultrastore.grupodavid1.com/api/v1/roles/${id}`)
            .then(response => {
                return response.json()
            })
            .then(data => {
           setVisible1(true) 
                setPermiso_rol(data)
                console.log("aqui")
                console.log(data)
            })

        fetch(`https://apiultrastore.grupodavid1.com/api/v1/permisosrol/${id}`)
            .then(response => {
                return response.json()
            })
            .then(data => {
                setDatos(data)
                console.log("PERMISO ROL")
                console.log(data)
                for (let i = 0; i < data.length; i++) {
                    const permiso_rol = data[i].idpermission
                    per_rol.push(permiso_rol)
                    console.log(per_rol)
                }
                setAllPerRol(per_rol)
            })

        fetch('https://apiultrastore.grupodavid1.com/api/v1/permisos/todos/1')
            .then(response => {
                return response.json()
            })
            .then(data => {
                console.log("PERMISOS")
                console.log(allPerRol)
                for (let i = 0; i < data.length; i++) {
                    const found = per_rol.find(element => element === data[i].id);
                    if (found === undefined) {
                        data[i]['statusPermiso'] = false;
                    } else {
                        data[i]['statusPermiso'] = true;
                    }
                }
                console.log(data)
                setPermiso(data)
                console.log(permiso)
            })
    }


    /*EDITA NOMBRE Y SLUG DE LOS ROLES*/

    async function editar() {
        let id = visible1.id
        console.log(visible1.id)
        console.log("boton editar");
        try {
            const res = await fetch(`https://apiultrastore.grupodavid1.com/api/v1/editar_roles/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },

                body: JSON.stringify({
                    slug: slug,
                    name: name

                })
            })
            let resJson = await res.json();
            console.log("logro put ");
            console.log(resJson)
      
                setSlug(res.slug);
                setName(res.name);
                setMessage("Guardado");
          
        } catch (err) {
            console.log(err);
        }
    };

    /* guarda cambios en los checkbox de permisos */
    let handleChange = async (e) => {
        const checked = e.target.checked;
        console.log(checked); //New Boolean
        const checkedValue = e.target.value;
        console.log(checkedValue); //ID del permiso
        // console.log("mostrar");
        // console.log(checktest);

        const d = datos.map((dat) => dat.idpermission);
        console.log("datos")
        console.log(d)
        
        // if (checkedValue === d && checkedState === false) {
        //     fetch(`http://10.2.1.84:8789/api/v1/eliminar_permisosrol/${checked}/${d}`, {
        //         method: 'DELETE'
        //     })
        //         .then(res => res.json())
        //         .then(res => {
        //             if (res.success) {
        //                 let registro = this.state.registro.filter(c => c.d !== d);
        //                 this.setState({ registro });
        //                 console.log(d)
        //             }
        //         });
        // }

        // if (checked === true && checkedValue !== null) {
        //     console.log(checkedValue)
        //     const res = await fetch("http://10.2.1.84:8789/api/v1/crear_permisosrol", {
        //         method: "POST",
        //         headers: {
        //             'Content-Type': 'application/json',
        //             'Accept': 'application/json'
        //         },
        //         body: JSON.stringify({
        //             role_id: checktest,
        //             permission_id: checkedValue
        //         }),

        //     })
        //     console.log(checktest)
        //     console.log(checkedValue)
        // }


        //    const permi = checked
        //    permi === true ? [...checkedState.permiso.checkedValue] : [...checkedState.permiso.filter((id) => id !== checkedValue)]
        //     setCheckedState({ ...checkedState, permiso: permi });
        //     console.log("pasando")
        //     console.log(checkedState)
        //     console.log(permi)

        /* const res = await fetch("http://10.2.1.84:8789/api/v1/crear_permisosrol", {
             method: "POST",
             headers: {
                 'Content-Type': 'application/json',
                 'Accept': 'application/json'
             },
             body: JSON.stringify({
                 role_id: visible1.id,
               permission_id: checkedValue 
             }),
         });*/
    }


    return (
        <>
            <CContainer style={{ padding: "20px 0px", verticalAlign: 'middle' }}>
                <CRow>
                    <CCol xs={9}>
                        <h2 className='title-custom'>ROLES</h2>
                    </CCol>
                    <CCol xs={3} className='btn-addProd mr-custom'>
                        <CButton color="primary" className='btn-custom' onClick={() => setVisible(!visible)}>Add New <CIcon icon={cilPlus} size="lg" /></CButton>
                    </CCol>
                </CRow>
            </CContainer>

            <CRow className="justify-content-end">
                <CModal visible={visible} onClose={() => { setVisible(false); window.location.reload() }}>
                    <CModalHeader onClose={() => setVisible(false)}>
                        <CModalTitle>Crear Rol</CModalTitle>
                    </CModalHeader>
                    <CModalBody>
                        <CForm onSubmit={handleSubmit} className="row g-3">
                            <CCol md={6}>
                                <CFormInput type="text" value={slug} onChange={(e) => setSlug(e.target.value)} label="Slug" required />
                            </CCol>
                            <CCol md={6}>
                                <CFormInput type="text" value={name} onChange={(e) => setName(e.target.value)} label="Nombre" required />
                            </CCol>

                            <CCol className="col-md-1 offset-md-3">
                                <CButton color="danger" onClick={() => { setVisible(false); window.location.reload() }}>
                                    Cancelar
                                </CButton>
                            </CCol>
                            <CCol className="col-md-5 offset-md-2">
                                <CButton type="submit" color="primary">Guardar Cambios</CButton>
                            </CCol>
                            <div>{message ? <p>{message}</p> : null}</div>
                        </CForm>
                    </CModalBody>
                </CModal>

                <CCol xs={12}>
                    <CCard className='card-custom'>
                        <CCardBody>
                            <CTable align="middle" responsive="md">
                                <CTableHead>
                                    <CTableRow>
                                        <CTableHeaderCell scope="col">Id</CTableHeaderCell>
                                        <CTableHeaderCell scope="col">Slug</CTableHeaderCell>
                                        <CTableHeaderCell scope="col">Nombre</CTableHeaderCell>
                                        {/*  <CTableHeaderCell scope="col">Permisos</CTableHeaderCell> */}
                                {/*         <CTableHeaderCell scope="col"></CTableHeaderCell> */}
                                        <CTableHeaderCell scope="col"></CTableHeaderCell>
                                    </CTableRow>
                                </CTableHead>

                                {posts.length != null && (
                                    <CTableBody>
                                        {posts?.map(post => (
                                            <CTableRow key={post.id}  >
                                                <CTableDataCell >{post.id}</CTableDataCell>
                                                <CTableDataCell >{post.slug}</CTableDataCell>
                                                <CTableDataCell>{post.name}</CTableDataCell>
                                            {/*     <CTableDataCell> <CButton size="sm" color="warning" onClick={() => mostrar(post.id)}> Editar/Asignar</CButton></CTableDataCell> */}
                                                <CTableDataCell><CButton size="sm" onClick={() => { eliminar(post.id); window.location.reload(); }} color="danger"> <CIcon icon={cilXCircle} size="lg" /></CButton></CTableDataCell>
                                            </CTableRow>
                                        ))}
                                    </CTableBody>
                                )}
                            </CTable>


                            <CModal visible={visible1} onClose={() =>  setVisible1(false)} >
                                <CModalHeader onClose={() => setVisible1(false)} >
                                    <CModalTitle >Editar Rol </CModalTitle>
                                </CModalHeader>
                                <CModalBody>

                                    <CForm onSubmit={editar} className="row g-3">
                                        {permiso_rol.length != null && (
                                            <CCol md={6}>
                                                {permiso_rol?.map(perol => (
                                                    <CFormInput key={perol.id} type="text" value={perol.slug} onChange={(e) => setSlug(e.target.value)} label="Slug" required />
                                                ))}
                                            </CCol>
                                        )}
                                        {permiso_rol.length != null && (
                                            <CCol md={6}>
                                                {permiso_rol?.map(perol => (
                                                    <CFormInput key={perol.id} type="text" value={perol.name} onChange={(e) => setName(e.target.value)} label="Nombre" required />
                                                ))}
                                            </CCol>
                                        )}

                                        {permiso.length != null && (
                                            <CCol md={12}>
                                                {permiso?.map((per, e) =>
                                                (
                                                    <CFormCheck key={per.id} onChange={handleChange} defaultChecked={per.statusPermiso} name={per.name} value={per.id} label={per.name} />
                                                )
                                                )}
                                            </CCol>
                                        )}

                                        <CCol className="col-md-1 offset-md-3">
                                            <CButton color="secondary" onClick={() => { setVisible1(false) }}>
                                                Cancelar
                                            </CButton>
                                        </CCol>
                                        <CCol className="col-md-5 offset-md-2">
                                            <CButton type="submit" color="primary">Guardar Cambios</CButton>
                                        </CCol>

                                        <div className="message">{message ? <p>{message}</p> : null}</div>
                                    </CForm>
                                </CModalBody>
                            </CModal>
                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow>
        </>
    );
}

export default Roles
