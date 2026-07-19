import React from 'react';
import { Box } from '@chakra-ui/react';
import Header from '../src/components/Header';
import Experience from '../src/components/Experience';
import Projects from '../src/components/Projects';
import Footer from '../src/components/Footer';

const HomePage = () => {
  return (
    <Box bg="transparent" minH="100vh">
      <Header />
      <Experience />
      <Projects />
      <Footer />
    </Box>
  );
};

export default HomePage;
