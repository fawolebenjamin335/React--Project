 import  React from  'react';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import Contact from './Pages/Contact';
import SignUpForm from './Pages/SignUp';
import Layout from './components/Layout';



 const App = ()  => {

  return (
    <div>
      
     
      <Routes  >
        <Route element={ <Layout />} >
          <Route path='/'  element={< Home />} />
           <Route path='/about' element={< About />} />
        <Route  path='/services'  element={ <Services />} />  
        <Route path='/contact' element={ <Contact />} /> 
        
        </Route>
        <Route path='/signup' element={ <SignUpForm />} />
      </Routes>   
   

      
    </div>
  )
}

export default App;


