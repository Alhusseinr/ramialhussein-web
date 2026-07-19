import React from 'react';
import { AppProps } from 'next/app';
import { Provider } from '../src/components/ui/provider';
import { Theme } from '@chakra-ui/react';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <Provider>
      <Theme appearance='dark' bg="transparent">
        <Component {...pageProps} />
      </Theme>
    </Provider>
  );
}

export default MyApp;
