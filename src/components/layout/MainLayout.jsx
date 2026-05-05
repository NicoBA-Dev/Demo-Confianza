import { Navbar } from '../common/Navbar';
import { Footer } from '../common/Footer';
import { WhatsAppBtn } from '../common/WhatsAppBtn';

export const MainLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <WhatsAppBtn />
    </div>
  );
};