import { GoogleAnalytics } from '@next/third-parties/google';
import '../styles/index.css';
import Footer from '@/components/footer';
import Navigation from '@/components/navigation';
import { gaId, themeKey } from '@/lib/utils';

export const metadata = { icons: { icon: '/favicon.ico' } };

// Apply saved overrides before the static page paints. CSS handles System.
const initialiseTheme = `
  try {
    const theme = localStorage.getItem('${themeKey}');
    if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme;
  } catch {}
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en-AU' suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialiseTheme }} />
      </head>
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
      <GoogleAnalytics gaId={gaId} />
    </html>
  );
}
