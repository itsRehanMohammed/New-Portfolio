import { usePortfolioData } from './hooks';
import { Navbar, Footer } from './components/layout';
import {
  Hero,
  Skills,
  Projects,
  Experience,
  Contact,
} from './components/sections';

function App() {
  const data = usePortfolioData();

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <Navbar data={data} />
      
      <main>
        <Hero data={data.hero} social={data.social} />
        <Skills data={data.skills} />
        <Projects data={data.projects} />
        <Experience data={data.experience} />
        <Contact data={data.contact} />
      </main>

      <Footer data={data} />
    </div>
  );
}

export default App;
