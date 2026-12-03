import TopUtilityBar from '../navbar/TopUtilityBar';
import MainNavbar from '../navbar/MainNavbar';
import GlobalModals from '../navbar/GlobalModals';
import Footer from '../footer/Footer';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopUtilityBar />
      <MainNavbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <GlobalModals />
    </div>
  );
}
