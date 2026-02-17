import React from 'react'
import Card from './components/Card';
import Card2 from './components/Card2';
import Hero from "./components/Hero.jsx";
import Animation from './components/Animation.jsx';
import Animation2 from './components/Animation2.jsx';
import Division from "./components/Division.jsx";
import Hover from "./components/Hover.jsx";
import Footer from "./components/Footer.jsx"
const App = () => {
  return (
    <div>
      <Hero/>
      <Card/>
      <Card2/>
      <Animation/>
      <Animation2/>
      <Division/>
      <Hover/>
      <Footer/>
    </div>
  )
}

export default App