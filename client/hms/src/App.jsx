
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import Routing from "./Routing"

import './App.css';
import Header from './Header/Header';
import { AuthProvider } from './context/AuthContext';

const App = () => {

  return (

    <>
        <AuthProvider>

            <Header />
            
            <Routing />

        </AuthProvider>

    </>

  )
}

export default App