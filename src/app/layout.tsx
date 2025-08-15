import './globals.css';
import Link from 'next/link';
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body className='min-h-screen bg-gray-50 text-gray-900'>
        <header className='border-b bg-white'>
          <nav className='mx-auto max-w-5xl flex items-center gap-6 p-4'>
            <Link href='/'>Dashboard</Link>
            <Link href='/leads'>Leads</Link>
            <Link href='/contacts'>Contacts</Link>
            <Link href='/pipeline'>Pipeline</Link>
          </nav>
        </header>
        <main className='mx-auto max-w-5xl p-4'>{children}</main>
      </body>
    </html>
  );
}
