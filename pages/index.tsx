import React from 'react';
import { Box } from '@chakra-ui/react';
import Header from '../src/components/Header';
import Experience from '../src/components/Experience';
import Projects from '../src/components/Projects';
import Footer from '../src/components/Footer';
import { Seo } from '../src/components/Seo';

const HomePage = () => {
  return (
    <Box bg="transparent" minH="100vh">
      <Seo />
      <Header />
      <Box as="main">
        <Experience />
        <Projects />
      </Box>
      <Footer />
    </Box>
  );
};

export default HomePage;
