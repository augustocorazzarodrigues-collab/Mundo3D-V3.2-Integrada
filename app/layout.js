import './globals.css';

export const metadata = {
  title: 'Mundo 3D Gestão — V3.2 Integrada',
  description: 'Gestão operacional e comercial integrada com persistência local.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
