

import React from "react";
import { HashRouter, Link, Route, Routes } from 'react-router-dom';
import Home from './client/home';
import About from './client/about';
import Todo from './client/Todo';
import Plan from './client/Plan';

export default function App(){
  return(
  <div className="App">
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/plan" element={<Plan />} />
      </Routes>
    </HashRouter>
  </div>
  )
}
