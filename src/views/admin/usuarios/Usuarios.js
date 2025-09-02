import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import CIcon from '@coreui/icons-react'
import { useNavigate } from "react-router-dom";
import { cilXCircle, cilPencil, cilPlus, cilTrash } from '@coreui/icons';
import './usuarios.scss'
import {
    CCard,
    CCardBody,
    CCardHeader,
    CTableResponsiveWrapper,
    CCol,
    CAlert,
    CBackdrop,
    CRow,
    CTable,
    CTableBody,
    CModal,
    CFormSelect,
    CForm,
    CFormInput,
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


const Usuarios = () => {
    const [visible, setVisible] = useState(false)
    const [visible1, setVisible1] = useState(false)
    const [posts, setPosts] = useState([]);
    /* Formulario de permisos*/
    const [username, setUsername] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [avatar, setSelectedImage] = useState(null);
    const [password, setPassword] = useState('')
    const [roles, setRoles] = useState([])
    const [message, setMessage] = useState('');
    const [datos, setDatos] = useState([]);
    const [idModal, setModalid] = useState(null)
    const rol_use = []
    let navigate = useNavigate();
    const [user_id, setUser_id] = useState([]);
    const [role_id, setRole_id] = useState([]);

    const fetchUsers = () => {
        fetch("https://apiultrastore.grupodavid1.com/api/v1/usuario/todos/1")

            .then(response => {
                return response.json()
            })
            .then(data => {
                setPosts(data)
                console.log(data)
            })

/* 
        fetch('https://apiultrastore.grupodavid1.com/api/v1/roles/todos/1')

            .then(response => {
                return response.json()
            })
            .then(data => {
                setRoles(data)

                console.log(data)

            })
 */
    }

    useEffect(() => {
        fetchUsers()

    }, [])

    function getBase64(file) {
        var reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = function () {
            console.log(reader.result);
        };
        reader.onerror = function (error) {
            console.log('Error: ', error);
        };
    }

    let handleSubmit = async (e) => {
        e.preventDefault();
        try {

            let res = await fetch('https://apiultrastore.grupodavid1.com/api/v1/crear_usuario', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    email: email,
                    name: name,
                    password: password
                }),
            });

            let resJson = await res.json();
            if (res.status === 200) {
                setUsername(res.username);
                setEmail(res.email);
                setName(res.name);
                setPassword(res.password);
                setMessage("Guardado");
            } else {
                setMessage("Ocurrio un error");
            }
        } catch (err) {
            console.log(err);
        }
    };

    let eliminar = (id) => {
        fetch(`https://apiultrastore.grupodavid1.com/api/v1/eliminar_usuario/${id}`, {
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
        fetch(`https://apiultrastore.grupodavid1.com/api/v1/usuario/${id}`)

            .then(response => {
                return response.json()
            })
            .then(data => {
                setVisible1(!visible1)
                console.log(data.name)
                if (data.id === id) {
                    console.log(data.id)
                    setUser_id(data.id)
                    setUsername(data.username);
                    setEmail(data.email);
                    setName(data.name);
                    setPassword(data.password);
                }
            })

        fetch(`https://apiultrastore.grupodavid1.com/api/v1/rolesusuario/${id}`)
            .then(response => {
                return response.json()
            })
            .then(data => {
                setVisible1(!visible1)
                setDatos(data)
                console.log("Usuario ROL")
                console.log(data)
                for (let i = 0; i < data.length; i++) {
                    const us_rol = data[i].idrol
                    rol_use.push(us_rol)
                    console.log(us_rol)
                   
                }
        
            })

        fetch('https://apiultrastore.grupodavid1.com/api/v1/roles/todos/1')
            .then(response => {
                return response.json()
            })
            .then(data => {
                setVisible1(!visible1)
                for (let i = 0; i < data.length; i++) {
                    const found = rol_use.find(element => element === data[i].id);
                    if (found === undefined ) {
                        data[i]['statusRol'] = false;
                    } else {
                        data[i]['statusRol'] = true;
                    }
                }
                console.log("Roles")
                console.log(data)
                setRoles(data)
                console.log(roles)
            })
    }

    async function editar() {
       
        console.log(idModal)
        console.log("boton editar");
        try {
            const res = await fetch(`https://apiultrastore.grupodavid1.com/api/v1/editar_usuario/${idModal}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    name: name,
                    password: password,
                    email: email
                })
            })

            let resJson = await res.json();
            console.log(resJson)
            console.log("logro put ");
            if (res.status === 200 ) {
                setUsername(res.username);
                setEmail(res.email)
                setName(res.name);
                setPassword(res.password);
                setMessage("Guardado");
            } else {
                setMessage("Ocurrio un error");
            }
        } catch (err) {
            console.log(err);
        }
    };


    let crearRol_usuario = async (e) => {
        e.preventDefault();
        const checked = e.target.checked;
        console.log("BOOLEANO DEL CHECKED");
        console.log(checked); //New Boolean
        console.log("VALOR DEL CHECKED");
        const checkedValue = e.target.value;
        console.log(checkedValue); //ID del permiso
        /* const d = datos.map((dat) => dat.idrol); */



        if (checked === true) {
            let res = await fetch('https://apiultrastore.grupodavid1.com/api/v1/crear_rolesusuario', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    user_id: user_id,
                    role_id: checkedValue,

                }),
            });
            let resJson = await res.json();
            if (res.status === 200) {
                setUser_id(res.user_id);
                setRole_id(res.role_id);
            }

        }

        else {
            fetch(`https://apiultrastore.grupodavid1.com/api/v1/eliminar_rolesusuario/${user_id}/${checkedValue}`, {
                method: 'DELETE'
            })
                .then(res => res.json())
                .then(res => {
                    if (res.success) {
                        let registro = this.state.registro.filter(c => c.id !== checkedValue);
                        this.setState({ registro });
                        console.log(checkedValue)
                    }
                });
        }
    }



    return (
        <>
            <CContainer style={{ padding: "20px 0px", verticalAlign: 'middle' }}>
                <CRow>
                    <CCol xs={9}>
                        <h2 className='title-custom'>USERS</h2>
                    </CCol>
                    <CCol xs={3} className='btn-addProd mr-custom'>
                        <CButton color="primary" className='btn-custom' onClick={() => setVisible(!visible)} >Add New <CIcon icon={cilPlus} size="lg" /></CButton>
                    </CCol>
                </CRow>
            </CContainer>

    
            


            <CCol xs={12}>
                <CCard className='card-custom'>
                    <CCardBody>
                        <CTable align="middle" responsive="md">
                            <CTableHead>
                                <CTableRow style={{ textTransform: "uppercase" }}>
                                    <CTableHeaderCell scope="col">Id</CTableHeaderCell>
                                    <CTableHeaderCell scope="col">User</CTableHeaderCell>
                                    <CTableHeaderCell scope="col">Name</CTableHeaderCell>
                                    <CTableHeaderCell scope="col"></CTableHeaderCell>
                                    <CTableHeaderCell scope="col"></CTableHeaderCell>
                                </CTableRow>
                            </CTableHead>

                    
                                <CTableBody>
                                    {posts?.map(post => (
                                        <CTableRow key={post.id} >
                                            <CTableDataCell >{post.id}</CTableDataCell>
                                            <CTableDataCell >{post.username}</CTableDataCell>
                                            <CTableDataCell >{post.name}  </CTableDataCell>
                                            <CTableDataCell > <CButton onClick={() => {mostrar(post.id);setModalid(post.id)}} className='btn-custom-icon'> <CIcon icon={cilPencil} size="lg" /></CButton></CTableDataCell>
                                            <CTableDataCell > <CButton onClick={() => {eliminar(post.id); navigate(0)}} className='btn-custom-icon btn-custom-icon2'><CIcon icon={cilTrash} size="lg" /></CButton> </CTableDataCell>
                                        </CTableRow>
                                    ))}
                                </CTableBody>
                         
                        </CTable>

                        <>
                        <CModal visible={visible} onClose={() => { setVisible(false); setRole_id([]); setPosts([]);window.location.reload(); }} className='modal-custom'>
                    <CModalHeader onClose={() => setVisible(false)}>
                        <CModalTitle>Crear Usuario</CModalTitle>
                    </CModalHeader>

                    <CModalBody>
                        <CForm onSubmit={handleSubmit} className="row g-3">
                            <CCol md={6}>
                                <CFormInput type="text" value={name} onChange={(e) => setName(e.target.value)} label="Nombre" className='input-custom' required />
                            </CCol>
                            <CCol md={6}>
                                <CFormInput type="text" value={email} onChange={(e) => setEmail(e.target.value)} label="Email" className='input-custom' />
                            </CCol>
                            <CCol md={6}>
                                <CFormInput type="text" value={username} onChange={(e) => setUsername(e.target.value)} label="Nombre de Usuario" className='input-custom' required />
                            </CCol>
                            <CCol md={6}>
                                <CFormInput type="password" onChange={(e) => setPassword(e.target.value)} label="Contraseña" className='input-custom' required />
                            </CCol>
                       

                            <CCol xs={6}>
                                <CButton color="secondary" onClick={() => { setVisible(false); window.location.reload(); }} className='btn-custom btn-custom2'>
                                    Cancel
                                </CButton>
                            </CCol>
                            <CCol xs={6}>
                                <CButton type="submit" color="primary" className='btn-custom'>Save</CButton>
                            </CCol>

                            <div >{message ? <p>{message}</p> : null}</div>
                        </CForm>
                    </CModalBody>
                </CModal>
      
                </>

                <>
                <CModal visible={visible1} onClose={() => { setVisible1(false);window.location.reload();  setRoles([]) }} className='modal-custom'>
                    <CModalHeader onClose={() => setVisible1(false)}>
                        <CModalTitle>Editar Usuario {visible1.id}</CModalTitle>
                    </CModalHeader>
                    <CModalBody>

                        <CForm onSubmit={editar} className="row g-3">
            
                            <CCol md={6}>
                                <CFormInput type="text" value={name} onChange={(e) => setName(e.target.value)} label="Nombre" className='input-custom' required />
                            </CCol>
                            <CCol md={6}>
                                <CFormInput type="text" value={username} onChange={(e) => setUsername(e.target.value)} label="Nombre de Usuario" className='input-custom' required />
                            </CCol>
                            <CCol md={6}>
                                <CFormInput value={password} onChange={(e) => setPassword(e.target.value)} label="Contraseña" className='input-custom' required />
                            </CCol>
                            <CCol md={6}>
                                <CFormInput type="text" value={email} onChange={(e) => setEmail(e.target.value)} label="Email" className='input-custom'  />
                            </CCol>
                      {roles.length != null && (
                                <CCol md={12}>
                                    {roles?.map(rol =>
                                    (
                                        <CFormCheck key={rol.id} onChange={crearRol_usuario} defaultChecked={rol.statusRol} type="checkbox" id="flexCheckDefault" name={rol.name} value={rol.id} label={rol.name} />
                                    )
                                    )}
                                </CCol>
                            )}
                            <CCol xs={6}>
                                <CButton color="secondary" onClick={() => { setVisible1(false); window.location.reload(); }} className='btn-custom btn-custom2'>
                                    Cancelar
                                </CButton>
                            </CCol>
                            <CCol xs={6}>
                                <CButton type="submit" color="primary" className='btn-custom'>Guardar Cambios</CButton>
                            </CCol>

                            <div >{message ? <p>{message}</p> : null}</div>
                        </CForm>
                    </CModalBody>
                </CModal>

                </>
                    </CCardBody>

                </CCard>
            </CCol>
 </>

    );
}

export default Usuarios
