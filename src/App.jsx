import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollShowcase from './components/ScrollShowcase';
import WatchCareInfo from './components/WatchCareInfo';
import ShowroomLocation from './components/ShowroomLocation';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-midnight">
      <Navbar />
      <main>
        <Hero />
        <ScrollShowcase />
        <WatchCareInfo />
        <ShowroomLocation />
      </main>
      <Footer />
    </div>
  );
}
