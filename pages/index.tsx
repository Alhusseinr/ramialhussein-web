import React from 'react';
import { Box } from '@chakra-ui/react';
import Header from '../src/components/Header';
import About from '../src/components/About';
import Experience from '../src/components/Experience';
import Projects from '../src/components/Projects';
import Resume from '../src/components/Resume';
import Footer from '../src/components/Footer';

const HomePage = () => {
  return (
    <Box>
      <Header />
      <About />
      <Experience />
      <Projects />
      <Resume />
      <Footer />
    </Box>
  );
};

export default HomePage;