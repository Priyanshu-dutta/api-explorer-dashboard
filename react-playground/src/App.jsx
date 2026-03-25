import { ThemeProvider } from './context/ThemeContext';
import { Background } from './components/Background';
import { Navbar } from './components/Navbar';
import { DogFinder } from './pages/DogFinder';
import { JokeGenerator } from './pages/JokeGenerator';
import { RandomUser } from './pages/RandomUser';
import { CountryExplorer } from './pages/CountryExplorer';
import { Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';

function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <ThemeProvider>
      <Background>
        <div className="min-h-screen flex flex-col font-sans">
          <Navbar />

          <main className="flex-1 w-full max-w-[1600px] mx-auto flex flex-col items-center pt-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="w-full px-4 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
            >
              <DogFinder />
              <JokeGenerator />
              <RandomUser />
              <CountryExplorer />
            </motion.div>
          </main>
        </div>
      </Background>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: '#fff',
          }
        }}
      />
    </ThemeProvider>
  );
}

export default App;
