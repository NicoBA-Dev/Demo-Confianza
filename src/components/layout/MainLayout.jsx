import { Navbar } from '../common/Navbar';
import { WhatsAppBtn } from '../common/WhatsAppBtn';

export const MainLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full">
      <Navbar />
      <main>{children}</main>
      <WhatsAppBtn />
    </div>
  );
};