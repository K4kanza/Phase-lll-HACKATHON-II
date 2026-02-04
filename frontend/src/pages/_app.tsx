// frontend/src/pages/_app.tsx
import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import Layout from '../components/layout/Layout';

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const isAuthPage = ['/signin', '/signup'].includes(router.pathname);

  if (isAuthPage) {
    return <Component {...pageProps} />;
  }

  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}

export default MyApp;