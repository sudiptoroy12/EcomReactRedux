import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './route/App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Cart from './route/Cart.jsx'
import Home from './route/Home.jsx'
import {Provider} from "react-redux"
import store from './store/index.js'

const router = createBrowserRouter([
  {
    path: '/',
    element:<App/>,
    children:[
     {path:'/',
       element:<Home/> },
     {
      path: '/cart',
      element: <Cart/>
     },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    <RouterProvider router={router}/>
    </Provider>
  </StrictMode>,
)
