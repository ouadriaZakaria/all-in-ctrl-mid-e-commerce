import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

{/*  this part for typography */}
const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
{/*  this part for the SEO and also the custom clients  */}
export const metadata: Metadata = {
  title: 'EcomMid - Your Shopping In Control',
  description: 'Shop amazing products with fast shipping, secure checkout, and excellent customer service.',
  generator: 'ouadriaZakaria',
  icons: {
    icon: [
      {
        url: 'logoGray.svg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: 'logoAllinctrl.svg',
        media: '(prefers-color-scheme: dark)',
      },
      // {
      //   url: '',
      //   type: 'image/svg+xml',
      // },
    ]
    // ,
    // apple: '',
  },
}
{/*this part it's the HTML Root creation*/}
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
