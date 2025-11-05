
import React, { useState, useCallback } from 'react';
import { MedicineData } from './types';
import { fetchPriceData } from './services/geminiService';
import SearchBar from './components/SearchBar';
import PriceComparisonCard from './components/PriceComparisonCard';
import PriceHistoryCard from './components/PriceHistoryCard';
import Loader from './components/Loader';
import { ApolloIcon, NetmedsIcon, Tata1mgIcon } from './components/icons/PharmacyIcons';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [medicineData, setMedicineData] = useState<MedicineData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [initialLoad, setInitialLoad] = useState<boolean>(true);
  
  const handleSearch = useCallback(async (query: string) => {
    if (!query.trim()) {
      setError('Please enter a medicine name.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setMedicineData(null);
    setInitialLoad(false);

    try {
      const data = await fetchPriceData(query);
      if(data) {
          setMedicineData(data);
      } else {
          setError('Could not fetch price data. The model may have returned an invalid format.');
      }
    } catch (e) {
      console.error(e);
      setError('An error occurred while fetching data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const WelcomeScreen = () => (
    <div className="text-center p-8">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4">Welcome to Pharma Price Tracker</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-6">
            Enter the name of a pharmaceutical product in the search bar above to compare prices from India's top online pharmacies and view historical price trends.
        </p>
        <div className="flex justify-center items-center gap-8 mt-8">
            <div className="flex flex-col items-center gap-2">
                <Tata1mgIcon className="h-10 w-auto"/>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Tata 1mg</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <NetmedsIcon className="h-10 w-auto"/>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Netmeds</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <ApolloIcon className="h-10 w-auto"/>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Apollo Pharmacy</span>
            </div>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
      <header className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">Pharma Price Tracker</h1>
          <div className="w-full sm:max-w-md">
            <SearchBar
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onSearch={() => handleSearch(searchTerm)}
              isLoading={isLoading}
            />
          </div>
        </div>
      </header>
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading && <Loader />}
        {error && !isLoading && <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/20 p-4 rounded-lg">{error}</div>}
        {initialLoad && !isLoading && !error && <WelcomeScreen />}
        
        {!isLoading && !error && medicineData && (
          <div className="animate-fade-in">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg mb-8 flex flex-col md:flex-row items-start gap-6 border border-slate-200 dark:border-slate-700">
              <img src={medicineData.imageUrl} alt={medicineData.name} className="w-full md:w-32 h-32 object-cover rounded-lg" />
              <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 mb-2">{medicineData.name}</h2>
                <p className="text-slate-600 dark:text-slate-400">{medicineData.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <PriceComparisonCard data={medicineData.currentPrices} />
              <PriceHistoryCard data={medicineData.priceHistory} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
