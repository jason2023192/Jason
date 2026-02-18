import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BEELITE | beelitehk.com',
  description: 'Professional domestic helper matching platform for Hong Kong.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
