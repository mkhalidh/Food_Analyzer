import { Html, Head, Main, NextScript } from 'next/document';
 
export default function Document() {
  return (
    <Html lang='en'>
      <Head>
        <meta name='author' content='Khalid Hussain'/>
        <meta name='description' content='A simple image uploader built with Next.js and FastAPI'/>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}