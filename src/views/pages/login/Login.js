import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import {
  CButton,
  CImage,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser } from '@coreui/icons'
import logo from 'src/assets/images/Performance_Logo_BWr.png'
import './login.scss'

const Login = () => {

  const [usuarios, setUsuarios] = useState([]);
  const [errorMessages, setErrorMessages] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate()


  const errors = {
    uname: "invalid username",
    pass: "invalid password"
  };


  useEffect(() => {
    allUsers();
  
  }, []);


  const allUsers = () => {
    async function users() {
      const response = await fetch(`https://apiultrastore.grupodavid1.com/api/v1/usuario/todos/1`, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      })
      const data = await response.json()
      setUsuarios(data)
    }
    users()
  }

  

  const handleSubmit = async (event) => {
    // Prevent page reload
    event.preventDefault();

    let { uname, pass } = document.forms[0];
    // Find user login info
    const userData = usuarios.find((user) => user.username === username && user.password === password);
    console.log(userData)
    // Compare user info
    if (userData) {
      if (userData.password !== password && userData.username !== username) {
        // Invalid password
        setErrorMessages({ name: "pass", message: errors.pass });
      } else {
        setIsSubmitted(true);
        navigate(`/home`)
      }
    }
    else {
      setErrorMessages({ name: "uname", message: errors.uname });
    }
  };

  const renderErrorMessage = (name) =>
    name === errorMessages.name && (
      <div className="error">{errorMessages.message}</div>
    );


  return (
    <div className="bg-light min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={8}>
            <CCardGroup>
              <CCard className='p-4 card-custom'>
                <CCardBody>
                  <CForm onSubmit={handleSubmit}>
                    <h1 className='title-custom' style={{ fontStyle: 'normal' }}>Login</h1>
                    <p className="text-medium-emphasis">Sign In to your account</p>
                    <CInputGroup className="mb-3">
                      <CInputGroupText className='input-custom'>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required className='input-custom ' />
                      {renderErrorMessage("uname")}
                    </CInputGroup>

                    <CInputGroup className="mb-4">
                      <CInputGroupText className='input-custom'>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput name="pass" value={password} onChange={(e) => setPassword(e.target.value)} className='input-custom'
                        type="password"
                        placeholder="Password"
                        required />
                      {renderErrorMessage("pass")}
                    </CInputGroup>

                    <CRow>
                      <CCol xs={12}>
                        <CButton type="submit" className="btn-custom px-4" style={{ width: '150px' }}>
                          Login
                        </CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
              <CCard className='card-custom text-white bg-dark py-5' style={{ width: '44%' }}>
                <CCardBody className="text-center">
                  <div>
                    <h2 className='title-custom mb-3' style={{ fontStyle: 'normal', color: 'white' }}>Sign up</h2>
                    <CImage className="sidebar-brand-full" src={logo} height={75} />
                  </div>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  );
}

export default Login
