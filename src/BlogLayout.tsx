import { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import Footer from './components/Footer'
import Navbar from './components/Navbar'

// Without children it renders the matched blog route.
export default function BlogLayout({ children }: { children?: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="page flex-1 pt-12 pb-16 md:pt-20 md:pb-24">
        {children ?? <Outlet />}
      </main>
      <Footer />
    </div>
  );
}
