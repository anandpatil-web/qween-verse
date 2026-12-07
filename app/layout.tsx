import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { brand } from '@/config/brand';
import Shell from '@/components/shell';
import './globals.css';
export const metadata: Metadata = { title: { default: 'QWEEN — Brand Guidelines', template: '%s · QWEEN' }, description: 'The principles, assets and creative tools that shape the world of QWEEN. A working edition of the QWEEN brand book.', robots: { index: false, follow: false } };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en" data-scroll-behavior="smooth" style={{'--brand-primary':brand.tokens.colour.primary,'--brand-accent':brand.tokens.colour.teal} as CSSProperties}><head><link rel="preload" href="/brand-assets/fonts/richmond-display-300-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/brand-assets/fonts/avenir-next-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body><Shell>{children}</Shell></body></html>;}
