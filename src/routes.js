import React from 'react'
//login
const Login = React.lazy(() => import('./views/pages/login/Login')) 

//Admin 
const Permisos = React.lazy(() => import('./views/admin/permisos/Permisos'))
const Usuarios = React.lazy(() => import('./views/admin/usuarios/Usuarios'))
const Roles = React.lazy(() => import('./views/admin/roles/Roles'))
const Bitacora = React.lazy(() => import('./views/admin/bitacora/Bitacora'))

//Productos
const Products = React.lazy(() => import('./views/products/products/Products'))
const Product_Create = React.lazy(() => import('./views/products/products/Product_create'))
const Product_Update = React.lazy(() => import('./views/products/products/Product_update'))


//Pedidos
const Gestion_pedidos = React.lazy(() => import('./views/pedidos/gestion_pedidos/Gestion_pedidos'))
const Detalle_pedido = React.lazy(() => import('./views/pedidos/gestion_pedidos/Detalle_pedido'))


const routes = [
  { path: '/login/Login', name:'Login' , exact: true, name: 'Login' },
  // { path: '/', exact: true, name: 'Home' }, 
  { path: '/admin', name: 'Admin', exact: true },
  { path: '/admin/permisos', name: 'Permisos', element: Permisos },
  { path: '/admin/usuarios', name: 'Usuarios', element: Usuarios },
  { path: '/admin/roles', name: 'Roles', element: Roles },
  { path: '/admin/bitacora', name: 'Bitacora', element: Bitacora },
  // { path: '/products', name: 'Products', element: Products, exact: true },
  { path: '/products/products', name: 'All Products', element: Products, exact: true  },
  { path: '/products/products/:id', name: 'Product Update', element: Product_Update },
  { path: '/products/products/product_create', name: 'Product Create', element: Product_Create },
  { path: '/pedidos', name: 'Pedidos', exact: true },
  { path: '/pedidos/gestion_pedidos', name: 'Gestión de Pedidos', element: Gestion_pedidos },
  { path: '/pedidos/gestion_pedidos/Detalle_pedido/:id', name: 'Detalle de Pedido', element: Detalle_pedido}
]

export default routes
