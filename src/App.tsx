import AnnouncementBar from './components/layout/AnnouncementBar';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <AppRoutes />
      <Footer />
    </>
  );
}
