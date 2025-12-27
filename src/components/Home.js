import React from 'react';
import { About } from './public/About';
import { Contact } from './public/Contact';
import { Project } from './public/Project';

import { About1 } from './public/About1';

export const Home = () => {
  return (
    <div>
      <h1 className="text-center text-3xl font-bold mt-10 text-emerald-600">
        Welcome to My Portfolio
      </h1>
      <p className="text-center text-gray-700 mt-4 mb-10">
        Here’s a quick look at who I am and what I’ve built.
      </p>
      
      

      
    <Contact/>
      <About />
      <Project />
      <About1 />
    </div>
  );
};
