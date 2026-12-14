import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function AreaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav tone="dark" />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
