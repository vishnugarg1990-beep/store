import React from 'react'
import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from 'react-router-dom'
import App from '../App'
import Counter from '../Counters/Counter'
import MainPage from './MainPage'
import Store from '../GargStore/Store'
import NotFoundPage from './NotFoundPage'
import Events from '../StoreEvent/Events'
import ReducerCounter from '../Counters/ReducerCounter'
import ReducerEvent from '../EventsByReducer/ReducerEvent'
import Context from '../ContextStore/Context'

const RoutingArea = () => {

    const newRoutes = createBrowserRouter(
    [
{path:'/', element:<MainPage/>,children:[
    {index: true, element:<App/> },
    {path:'/store', element:<Store/> },
    {path:'/context', element:<Context/> },
    {path:'/reducer', element:<ReducerEvent/> },
    {path:'/event', element:<Events/> },
     {path:'/counter', element:<Counter/>},
     {path:'/counter-reducer', element:<ReducerCounter/>},
  ]},
       {path:'/*', element:<NotFoundPage/>}


  ])

  return (
    // <BrowserRouter>
    //   <Routes>
    //     <Route path='/' element={<App/>} />
    //     <Route path='/counter' element={<Counter/>} />
    //   </Routes>
    // </BrowserRouter>

    <RouterProvider router={newRoutes}/>
  )
}

export default RoutingArea