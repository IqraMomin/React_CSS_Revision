import React from 'react';
import Footer from './Footer';
import './App.css';
import NavigationBar from './NavigationBar';
import FormSection from './FormSection';

function App() {
  return (
    <React.Fragment>
      <NavigationBar/>
      <FormSection/>
      <Footer/>
    </React.Fragment>
  );
}

export default App;
