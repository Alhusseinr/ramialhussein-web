import React from 'react';
import { AppProps } from 'next/app';
import { Provider } from '../src/components/ui/provider';
import { Theme } from '@chakra-ui/react';
import MatrixBackground from '../src/components/MatrixBackground';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <MatrixBackground />
      <Provider>
        <Theme appearance='dark' bg="transparent">
          <Component {...pageProps} />
        </Theme>
      </Provider>
    </>
  );
}

export default MyApp;