import { useState } from 'react'
import './App.css'
import Headers from './components/first-react-vite-demo/Headers'
import MainContent from './components/first-react-vite-demo/MainContent'
import {Footer} from './components/first-react-vite-demo/Footer'
import Middle from './components/drilling/Middle'
import Main2 from './components/stateuplifting/Main2'
import UseEffectComponent from './components/useeffect/UseEffectComponent'
import UseEffectWithDependencyList from './components/useeffect/UseEffectWithDependencyList'
import FetchData from './components/useeffect/FetchData'
import HandleSideEffectError from './components/useeffect/HandleSideEffectError'
import ManageTimer from './components/useeffect/ManageTimer'
import GlobalStateManagement from './components/global-state-management-contextapi/GlobalStateManagement'
import Box from './components/global-state-management-contextapi/BoxStyle'
import DataComponent from './components/context/DataComponent'
import { DataProvider } from './components/context/DataProvider'
import { BrowserRouter } from 'react-router-dom'
import RoutersComponent from './components/brower-router/RoutersComponent'
import RoutersComponent2 from './components/browser-routes-products/RoutersComponent2'
import FocusInput from './components/useref/FocusInput'
import RenderCounter from './components/useref/RenderCounter'
import QueryBasedPagination from './components/pagination/QueryBasedPagination'
import LogicBasedPagination from './components/pagination/LogicBasedPagination'
import ContextApiDemo from './components/context/ContextApiDemo'


function App() {
  const message = "I just updated the text.";
  return (
    <>
      <h2>I am parent comp.</h2>
      <Middle message={message}/>
      <Main2 />
      <UseEffectComponent/>
      <UseEffectWithDependencyList/>
      <FetchData/>
      <HandleSideEffectError/>
      <ManageTimer/>
      <GlobalStateManagement/>
      <Box/>
      <DataProvider>
        <DataComponent />
      </DataProvider>

      <ContextApiDemo/>
      
      {/* <BrowserRouter>
        <RoutersComponent/>
      </BrowserRouter> */}

      <BrowserRouter>
        <RoutersComponent2/>
      </BrowserRouter>

      <FocusInput/>
      <RenderCounter/>

      <QueryBasedPagination/>
      <LogicBasedPagination/>

    </>
  )
}

export default App;
