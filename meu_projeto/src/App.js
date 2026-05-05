import './App.css';

import OutraLista from './components/OutraLista';
import { useState } from 'react';
import SeuNome from './components/SeuNome';
import Saudacao from './components/Saudacao';
import Home from './pages/Home';
import Contato from './pages/Contato';
import EMpresa from './pages/Empresa';
import {BrowserRouter as Router, Switch, Route, Link} from 'react-router-dom'

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

function App() {

  const meusItens= ['React', 'Vue','Angular']
  const [nome, setNome] = useState()

  // const name = 'Alice'
  // const newName = name.toUpperCase()

  // function sum(a, b){
  //   return a + b
  // }
  // const nome = "Alice2"
  // const url= 'https://via.placeholder.com/150'

  return (
    <Router>
      <Navbar/>
      <Switch>
        <Route exact path="/">
            <Home></Home>
        </Route>
        <Route path="/empresa">
          <EMpresa></EMpresa>
        </Route>
        <Route path="/contato">
          <Contato></Contato>
        </Route>
      </Switch>
      <Footer></Footer>
    </Router>


    
  )
}

export default App;
