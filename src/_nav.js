import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilBell,
  cilCalculator,
  cilChartPie,
  cilCursor,
  cilLockUnlocked,
  cilSpreadsheet,
  cilPeople,
  cilDescription,
  cilDrop,
  cilNotes,
  cilPencil,
  cilPuzzle,
  cilSpeedometer,
  cilBasket,
  cilAsterisk,
  cilUser,
  cilStar,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  // {
  //   component: CNavItem,
  //   name: 'Dashboard',
  //   to: '/dashboard',
  //   icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
  //   badge: {
  //     color: 'info',
  //     text: 'NEW',
  //   },
  // },
 {
    component: CNavGroup,
    name: 'Admin',
    to: '/admin',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    items: [
/*  
  {
    component: CNavItem,
    name: 'Permisos',
    to: '/admin/permisos',
    icon: <CIcon icon={cilLockUnlocked} customClassName="nav-icon" />,
  }, */
  {
    component: CNavItem,
    name: 'Usuarios',
    to: '/admin/usuarios',
    icon: <CIcon icon={cilPeople} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Roles',
    to: '/admin/roles',
    icon: <CIcon icon={cilAsterisk} customClassName="nav-icon" />,
  },

  {
    component: CNavItem,
    name: 'Bitacora',
    to: '/admin/bitacora',
    icon: <CIcon icon={cilNotes} customClassName="nav-icon" />,
  },
    ],
}, 

  {
    component: CNavGroup,
    name: 'Products',
    to: '/products',
    icon: <CIcon icon={cilBasket} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'All Products',
        to: '/products/products',
      },
    ],
  },


  {
    component: CNavGroup,
    name: 'Pedidos',
    to: '/pedidos',
    icon: <CIcon icon={cilSpreadsheet} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Gestión de pedidos',
        to: '/pedidos/gestion_pedidos',
      },
    ],
  },

 

]

export default _nav
