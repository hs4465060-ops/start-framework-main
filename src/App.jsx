import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Nav from './components/Nav/Nav';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Start from './components/Start/Start';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Portfolio from './components/Portfolio/Portfolio';
import NotFound from './components/NotFound/NotFound';


const routers = createBrowserRouter([
  {
    path: '/', element: <Layout />, children: [
      { index: true, element: <Start /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      { path: '/portfolio', element: <Portfolio /> },
      { path: '*', element: <NotFound /> }

    ]
  }


])



function App() {

  return <>
    <RouterProvider router={routers}> </RouterProvider>

  </>

}

export default App
