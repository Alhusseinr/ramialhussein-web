import React from 'react';
import { AppProps } from 'next/app';
import Script from 'next/script';
import { Provider } from '../src/components/ui/provider';
import { Theme } from '@chakra-ui/react';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '../styles/globals.css';

const GA_MEASUREMENT_ID = 'G-5SPX2SBL5D';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
      <Provider>
        <Theme appearance='dark' bg="transparent">
          <Component {...pageProps} />
        </Theme>
      </Provider>
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default MyApp;
