import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Detachering vs ZZP Calculator',
  description: 'Transparante vergelijking — verloning-stijl vs ZZP',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
