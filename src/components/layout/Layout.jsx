import { Navbar } from './Navbar.jsx';
import { Footer } from './Footer.jsx';

/** Standard marketing shell with global navigation and footer. */
export function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
