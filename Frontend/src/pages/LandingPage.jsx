import { Link } from 'react-router-dom';
import  Navbar from './../Components/layout/Navbar';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
     
      
      <header className="py-16 px-12 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-bold mb-6 leading-tight">Your Personal Digital Archive</h1>
          <p className="text-gray-600 mb-8 text-lg">Curate, manage, and explore your collection with precision. A pristine, distraction-free environment designed for collectors, researchers, and avid readers.</p>
          <div className="flex gap-4">
            <button className="bg-blue-800 text-white px-8 py-3 rounded">Start Archiving</button>
            <button className="border border-gray-300 px-8 py-3 rounded">Explore Features</button>
          </div>
        </div>
        <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
         
        </div>
      </header>

      

      
    
    </div>
  );
};

export default LandingPage;