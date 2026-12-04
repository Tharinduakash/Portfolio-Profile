import type { Metadata, Viewport } from 'next';
import { DM_Sans, Syne } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { ThemeProvider } from '@/components/theme-provider';
import { MotionProvider } from '@/components/motion';
import { profile } from '@/data/portfolio';
import './globals.css';

const body = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const display = Syne({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-syne', display: 'swap' });

export const metadata: Metadata = {
  title: `${profile.name} | Software Engineer & Data Scientist`,
  description:
    'Portfolio of Tharindu Perera — Computer Science (Data Science) undergraduate at the University of Kelaniya building full-stack web applications, machine learning and time-series forecasting systems.',
  keywords: [
    'Tharindu Perera',
    'Software Engineer',
    'Data Science',
    'Machine Learning',
    'Next.js',
    'React',
    'Python',
    'Sri Lanka',
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} | Software Engineer & Data Scientist`,
    description: 'Full-stack web development, machine learning and predictive analytics projects.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f7f9' },
    { media: '(prefers-color-scheme: dark)', color: '#07080b' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${body.variable} ${display.variable}`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange={false}>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
