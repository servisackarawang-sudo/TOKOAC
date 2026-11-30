import './globals.css';

export const metadata = {
  title: 'E-TOKO Dingin & Repair — AC, Mesin Cuci, Kulkas & Jasa Servis',
  description: 'Platform e-commerce penjualan AC, Mesin Cuci, Kulkas, dan booking jasa repair terintegrasi Google Sheets & Vercel.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="antialiased min-h-screen bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
