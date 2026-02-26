import type { AppProps } from 'next/app'
import '../shadcn.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
    </>
  )
}
