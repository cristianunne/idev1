import { useState } from 'react'
import { HashRouter, useLocation, useNavigate, useRoutes } from 'react-router-dom'

import { BrowserRouter } from "react-router-dom";

import { Dashboard } from './presentation/pages/Dashboard'
import { PanelLayout } from './presentation/components/PanelLayout'
import Login from './presentation/pages/Login';

import routes from './presentation/routes/routes';
import { useAuthBootstrap } from './presentation/hooks/useAuthBootstrap';

function AppRoutes() {
  return useRoutes(routes);
}

     /* <Routes>
      <Route path="/" element={<PanelLayout />}>
          <Route index element={<Dashboard />} />
      </Route>
      <Route path="/Login" element={<Login />}>
      </Route>
    </Routes> */


function App() {

  useAuthBootstrap();


  return (
    <BrowserRouter>

      <AppRoutes />

    </BrowserRouter>



  )
}

export default App
