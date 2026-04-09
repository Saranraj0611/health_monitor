import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Sparkles, Sunrise, Sun, Sunset, Moon, Info, RefreshCw, Activity, TrendingUp, TrendingDown } from 'lucide-react';

const DietPlan = () => {
  const { user } = useContext(AuthContext);

  const [selectedPlanType, setSelectedPlanType] = useState('Maintenance');

  useEffect(() => {
    if (user?.goal === 'Weight Loss') setSelectedPlanType('Weight Loss');
    else if (user?.goal === 'Weight Gain') setSelectedPlanType('Weight Gain');
    else setSelectedPlanType('Maintenance');
  }, [user?.goal]);

  // We maintain independent swap states for each index
  const [swaps, setSwaps] = useState({ 0: 0, 1: 0, 2: 0, 3: 0 });
  const [expanded, setExpanded] = useState(null);

  const target = selectedPlanType === 'Weight Loss' ? 1500 : selectedPlanType === 'Weight Gain' ? 2500 : 2000;

  const getPlanData = (type) => {
    if (type === 'Weight Loss') {
      return [
        { 
          type: 'Morning', icon: <Sunrise size={24} />, time: '08:00 AM', baseCal: 350,
          options: [
            { title: 'Lite Oats', items: [{name: 'Oats (1/2 cup)', cal: 150, p: 5, c: 27, f: 3}, {name: 'Skim Milk', cal: 80, p: 8, c: 12, f: 0}] },
            { title: 'Egg Whites', items: [{name: '4 Egg Whites', cal: 68, p: 14, c: 1, f: 0}, {name: 'Spinach', cal: 15, p: 2, c: 2, f: 0}] },
          ]
        },
        { 
          type: 'Afternoon', icon: <Sun size={24} />, time: '01:30 PM', baseCal: 450,
          options: [
            { title: 'Grilled Chicken Salad', items: [{name: 'Chicken Breast (150g)', cal: 240, p: 45, c: 0, f: 5}, {name: 'Mixed Salad', cal: 50, p: 2, c: 10, f: 0}] },
            { title: 'Lentil Soup', items: [{name: 'Lentil Soup (1 bowl)', cal: 220, p: 15, c: 35, f: 2}, {name: 'Cucumber Salad', cal: 30, p: 1, c: 6, f: 0}] },
          ]
        },
        { 
          type: 'Evening', icon: <Sunset size={24} />, time: '05:00 PM', baseCal: 200,
          options: [
            { title: 'Green Tea & Almonds', items: [{name: 'Green Tea', cal: 0, p: 0, c: 0, f: 0}, {name: 'Almonds (10)', cal: 70, p: 3, c: 3, f: 6}] },
            { title: 'Apple & Peanut Butter', items: [{name: '1 Small Apple', cal: 60, p: 0, c: 15, f: 0}, {name: 'PB (1 tsp)', cal: 31, p: 1, c: 1, f: 3}] },
          ]
        },
        { 
          type: 'Night', icon: <Moon size={24} />, time: '08:30 PM', baseCal: 400,
          options: [
            { title: 'Fish & Veggies', items: [{name: 'Baked Fish', cal: 200, p: 30, c: 0, f: 8}, {name: 'Steamed Broccoli', cal: 50, p: 4, c: 10, f: 0}] },
            { title: 'Paneer Tikka Lite', items: [{name: 'Low Fat Paneer', cal: 180, p: 18, c: 4, f: 10}, {name: 'Capsicum & Onion', cal: 40, p: 1, c: 8, f: 0}] },
          ]
        },
      ];
    } else if (type === 'Weight Gain') {
      return [
        { 
          type: 'Morning', icon: <Sunrise size={24} />, time: '08:00 AM', baseCal: 700,
          options: [
            { title: 'Heavy Breakfast Plate', items: [{name: '4 Whole Eggs', cal: 280, p: 24, c: 2, f: 20}, {name: '2 Slices Toast w/ PB', cal: 350, p: 12, c: 40, f: 16}] },
            { title: 'Mass Gainer Shake', items: [{name: 'Banana, Oats, Milk', cal: 450, p: 15, c: 75, f: 10}, {name: 'Whey Scoop', cal: 120, p: 25, c: 3, f: 1}] },
          ]
        },
        { 
          type: 'Afternoon', icon: <Sun size={24} />, time: '01:30 PM', baseCal: 800,
          options: [
            { title: 'Chicken & Rice Bulk', items: [{name: 'White Rice (2 cups)', cal: 410, p: 8, c: 90, f: 1}, {name: 'Chicken Curry', cal: 350, p: 35, c: 10, f: 18}] },
            { title: 'Beef Pasta', items: [{name: 'Pasta (2 cups)', cal: 440, p: 16, c: 86, f: 2}, {name: 'Lean Beef Sauce', cal: 300, p: 30, c: 10, f: 15}] },
          ]
        },
        { 
          type: 'Evening', icon: <Sunset size={24} />, time: '05:00 PM', baseCal: 400,
          options: [
            { title: 'Nuts & Yogurts', items: [{name: 'Greek Yogurt & Honey', cal: 200, p: 15, c: 30, f: 2}, {name: 'Mixed Nuts (30g)', cal: 170, p: 6, c: 6, f: 14}] },
            { title: 'Paneer Sandwich', items: [{name: '2 Slices Brown Bread', cal: 150, p: 6, c: 26, f: 2}, {name: 'Paneer Filling', cal: 220, p: 12, c: 5, f: 16}] },
          ]
        },
        { 
          type: 'Night', icon: <Moon size={24} />, time: '08:30 PM', baseCal: 600,
          options: [
            { title: 'Dal & Rice Mega', items: [{name: 'Rice & Dal', cal: 450, p: 15, c: 80, f: 5}, {name: 'Ghee (1 tbsp)', cal: 120, p: 0, c: 0, f: 14}] },
            { title: 'Salmon Delight', items: [{name: 'Large Salmon Cooked', cal: 350, p: 35, c: 0, f: 20}, {name: 'Quinoa (1 cup)', cal: 220, p: 8, c: 39, f: 3.5}] },
          ]
        },
      ];
    } else {
      // Maintenance
      return [
        { 
          type: 'Morning', icon: <Sunrise size={24} />, time: '08:00 AM', baseCal: 500,
          options: [
            { title: 'South Indian Classic', items: [{name: '2 Idlis', cal: 80, p: 2.4, c: 16, f: 0.2}, {name: 'Bowl of Sambar', cal: 120, p: 4, c: 18, f: 3}] },
            { title: 'Protein Oatmeal', items: [{name: 'Oats (1 cup)', cal: 158, p: 6, c: 27, f: 3.2}, {name: 'Almonds', cal: 164, p: 6, c: 6, f: 14}] },
          ]
        },
        { 
          type: 'Afternoon', icon: <Sun size={24} />, time: '01:30 PM', baseCal: 650,
          options: [
            { title: 'Brown Rice Plate', items: [{name: 'Brown Rice', cal: 210, p: 5, c: 45, f: 1.5}, {name: 'Mixed Veg Curry', cal: 150, p: 3, c: 15, f: 8}] },
            { title: 'Chicken & Veggies', items: [{name: 'Grilled Chicken', cal: 165, p: 31, c: 0, f: 3.6}, {name: 'Broccoli', cal: 55, p: 3.7, c: 11, f: 0.6}] },
          ]
        },
        { 
          type: 'Evening', icon: <Sunset size={24} />, time: '05:00 PM', baseCal: 250,
          options: [
            { title: 'Fruits & Nuts', items: [{name: 'Apple', cal: 95, p: 0.5, c: 25, f: 0.3}, {name: 'Peanut Butter', cal: 94, p: 4, c: 3, f: 8}] },
            { title: 'Protein Shake', items: [{name: 'Whey Scoop', cal: 110, p: 24, c: 2, f: 1}, {name: 'Banana', cal: 105, p: 1.3, c: 27, f: 0.3}] },
          ]
        },
        { 
          type: 'Night', icon: <Moon size={24} />, time: '08:30 PM', baseCal: 500,
          options: [
            { title: 'Chapathi & Dal', items: [{name: '2 Chapathis', cal: 200, p: 6, c: 44, f: 1}, {name: 'Yellow Dal', cal: 150, p: 9, c: 20, f: 2}] },
            { title: 'Light Salad Bowl', items: [{name: 'Mixed Greens', cal: 50, p: 2, c: 10, f: 0.5}, {name: 'Paneer Cubes', cal: 260, p: 18, c: 12, f: 16}] },
          ]
        },
      ];
    }
  };

  const masterPlan = getPlanData(selectedPlanType);

  const handleSwap = (idx) => {
    const currentOpt = swaps[idx] || 0;
    const maxOpts = masterPlan[idx].options.length;
    setSwaps({...swaps, [idx]: (currentOpt + 1) % maxOpts});
  };

  const planTypes = [
    { id: 'Maintenance', label: 'Maintenance Plan', icon: <Activity className="w-5 h-5 mr-2" /> },
    { id: 'Weight Loss', label: 'Weight Loss Plan', icon: <TrendingDown className="w-5 h-5 mr-2" /> },
    { id: 'Weight Gain', label: 'Weight Gain Plan', icon: <TrendingUp className="w-5 h-5 mr-2" /> },
  ];

  return (
    <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-400 text-sm font-semibold mb-4 shadow-sm shadow-indigo-100 dark:shadow-none">
          <Sparkles size={16} /> AI Generated Plan
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
          Personalized Diet Plans
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto mb-8">
          Explore customized diet options tailored precisely for your overarching health goals. Start maintaining, losing, or bulking.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {planTypes.map((plan) => (
            <button
              key={plan.id}
              onClick={() => {
                setSelectedPlanType(plan.id);
                setSwaps({ 0: 0, 1: 0, 2: 0, 3: 0 }); // reset swaps on plan change
              }}
              className={`flex items-center px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                selectedPlanType === plan.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {plan.icon}
              {plan.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8 flex justify-center">
        <div className="bg-indigo-50 dark:bg-indigo-900/20 px-6 py-4 rounded-2xl border border-indigo-100 dark:border-indigo-800/50 inline-flex flex-col items-center">
          <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-1 uppercase tracking-wider">{selectedPlanType} Target</span>
          <span className="text-3xl font-black text-gray-900 dark:text-white">{target} <span className="text-lg font-medium text-gray-500">kcal/day</span></span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {masterPlan.map((meal, index) => {
          const swapIdx = swaps[index] || 0;
          const currentOption = meal.options[swapIdx];
          const totalCal = currentOption.items.reduce((acc, it) => acc + it.cal, 0);

          return (
            <div key={meal.type} className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-gray-100 dark:border-gray-700 flex flex-col justify-between">
              <div>
                 <div className="flex justify-between items-start mb-6">
                   <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-500 rounded-2xl">
                     {meal.icon}
                   </div>
                   <div className="text-right">
                     <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{meal.time}</span>
                     <p className="text-xl font-bold mt-1 text-indigo-600 dark:text-indigo-400">{totalCal}<span className="text-sm font-normal text-gray-500 dark:text-gray-400 ml-1">kcal</span></p>
                   </div>
                 </div>

                 <h3 className="text-lg font-bold mb-1">{meal.type}</h3>
                 <p className="text-gray-600 dark:text-gray-300 font-medium mb-4 text-sm bg-gray-50 dark:bg-gray-900 p-2 rounded-lg border border-gray-100 dark:border-gray-700">
                   {currentOption.title}
                 </p>

                 <ul className="space-y-3 mb-6">
                   {currentOption.items.map((item, i) => (
                     <li key={i} className="flex flex-col gap-1 text-sm">
                       <div className="flex justify-between items-center text-gray-700 dark:text-gray-300 font-semibold cursor-pointer group" onClick={() => setExpanded(expanded === `${index}-${i}` ? null : `${index}-${i}`)}>
                         <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>{item.name}</span>
                         <span className="flex items-center gap-1 text-gray-400 group-hover:text-indigo-500"><Info size={14}/> {item.cal}</span>
                       </div>
                       
                       {/* Expanded Macro Data */}
                       {expanded === `${index}-${i}` && (
                          <div className="ml-3 mt-1 grid grid-cols-3 gap-2 text-xs font-medium text-center animate-in slide-in-from-top-1">
                             <div className="bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400 rounded p-1">P: {item.p}g</div>
                             <div className="bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400 rounded p-1">C: {item.c}g</div>
                             <div className="bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 rounded p-1">F: {item.f}g</div>
                          </div>
                       )}
                     </li>
                   ))}
                 </ul>
              </div>

              <button onClick={() => handleSwap(index)} className="w-full flex items-center justify-center gap-2 py-3 bg-gray-50 dark:bg-gray-700/50 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-sm font-bold rounded-xl transition-colors cursor-pointer border border-gray-200 dark:border-gray-600">
                <RefreshCw size={14} /> Swap Alternative
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DietPlan;
