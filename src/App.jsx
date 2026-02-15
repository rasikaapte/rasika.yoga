import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Offerings from './components/Offerings';
import About from './components/About';
import Classes from './components/Classes';
import Retreats from './components/Retreats';
import RetreatVote from './components/RetreatVote';
import Resources from './components/Resources';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navigation />
      <main>
        <Hero />
        <Offerings />
        <About />
        <Classes />
        <Retreats />
        <RetreatVote />
        <Resources />
      </main>
      <Footer />
    </div>
  );
}

export default App;
