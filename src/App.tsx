import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SplitSections from '@/components/SplitSections';
import Gallery from '@/components/Gallery';
import CtaBanner from '@/components/CtaBanner';
import Footer from '@/components/Footer';

function App() {
  return (
    <div id="top" className="min-h-screen bg-espresso-950">
      <Navbar />
      <main>
        <Hero />
        <SplitSections />
        <div id="gallery">
          <Gallery />
        </div>
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
