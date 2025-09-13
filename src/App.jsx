import React from 'react';
import LayoutDefault from './Components/landing/layouts/LayoutDefault.jsx';
import Home from './Components/landing/views/Home.jsx';
import './Components/landing/assets/scss/style.scss';

function App() {
  return (
    <LayoutDefault>
      <Home />
    </LayoutDefault>
  );
}

export default App;
