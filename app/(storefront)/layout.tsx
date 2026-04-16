import '@/app/globals.css';
import NavbarWrapper from '@/components/NavbarWrapper';
import FooterWrapper from '@/components/FooterWrapper';

export default function StorefrontLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
    <NavbarWrapper />
      <main className="min-h-screen">{children}</main>
    <FooterWrapper />
    </>
  );
}
