import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Webpage } from './Webpage.jsx';
import { Authprovider } from './auth/Auth.jsx';

createRoot(document.getElementById('root')).render(
  <Authprovider>
  <StrictMode>
    <Webpage />
  </StrictMode>
  </Authprovider>
)
