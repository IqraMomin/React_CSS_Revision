import React from 'react';
import Footer from './Footer';
import './App.css';
import Navbar from './Navbar';
import FormSection from './FormSection';

function App() {
  return (
    <React.Fragment>
      <Navbar/>
      <FormSection/>
      <Footer/>
    </React.Fragment>
  );
}

export default App;
