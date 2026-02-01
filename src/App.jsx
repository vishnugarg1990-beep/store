import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import CardContainer from './AdvanceCard/CardContainer'
import Counter from './Counters/Counter'
import ReducerCounter from './Counters/ReducerCounter'
import Store from './GargStore/Store'
import Context from './ContextStore/Context'
import Events from './StoreEvent/Events'
import ReducerEvent from './EventsByReducer/ReducerEvent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CardContainer/>
       {/* <Counter/> */}
            {/* <ReducerCounter/> */}
     {/* <Store/> */}
     {/* <Context/> */}
     {/* <Events/> */}
     {/* <ReducerEvent/> */}
    </>
  )
}

export default App
