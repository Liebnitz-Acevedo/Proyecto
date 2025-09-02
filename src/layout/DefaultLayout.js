import React from 'react'
import { AppContent, AppSidebar, AppFooter, AppHeader } from '../components/index'
import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'

const DefaultLayout = () => {
  const params = useParams()
  const [usuario, setUsuario] = useState([]);

  useEffect(() => {
    allUsers();
  }, []);

  const allUsers = () => {
    async function users() {
      const response = await fetch(`https://apiultrastore.grupodavid1.com/api/v1/usuario/${params.id}`, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      })
      const data = await response.json()
      setUsuario(data)
      console.log(params.id)
    }
    users()
  }


  return (
    <div>
      <AppSidebar />
      <div className="wrapper d-flex flex-column min-vh-100 bg-light">
        <AppHeader />
        <div className="body flex-grow-1 px-3">
     
   
          <AppContent />
        </div>
        <AppFooter />
      </div>
    </div>
  )
}

export default DefaultLayout
