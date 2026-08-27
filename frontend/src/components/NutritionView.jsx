import React, { useState } from 'react';
import { 
  Utensils, 
  GlassWater, 
  ShoppingBag, 
  Sparkles, 
  CheckCircle2, 
  Plus, 
  Sliders, 
  Leaf,
  Apple,
  Check
} from 'lucide-react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function NutritionView() {
  const { addToast } = useToast() || { addToast: () => {} };
  const [dietPreference, setDietPreference] = useState('Vegetarian');
  const [waterCount, setWaterCount] = useState(6);
  const [showGroceryList, setShowGroceryList] = useState(true);

  // Meal input form state
  const [mealName, setMealName] = useState('');
  const [mealType, setMealType] = useState('Lunch');
  const [mealCals, setMealCals] = useState(350);

  const [meals, setMeals] = useState([
    { id: 1, type: 'Breakfast', name: 'Sprouted Moong & Avocado Toast', cals: 320, sattvic: 'High Prana' },
    { id: 2, type: 'Lunch', name: 'Ayurvedic Kitchari with Ghee & Steamed Veggies', cals: 450, sattvic: 'Tridoshic' },
    { id: 3, type: 'Dinner', name: 'Warm Pumpkin Soup & Roasted Seeds', cals: 280, sattvic: 'Calming' }
  ]);

  // Dynamic Category-based Grocery Lists tailored per Dietary Style
  const groceryDataByStyle = {
    Vegetarian: [
      { category: '🥬 Produce & Fresh Greens', items: ['Organic Baby Spinach & Kale', 'Avocados & Lemon', 'Sweet Potatoes', 'Fresh Ginger & Coriander'] },
      { category: '🌾 Grains & Pulses', items: ['Sprouted Yellow Moong Dal', 'Organic Quinoa', 'Aromatic Basmati Rice', 'Whole Wheat Atta'] },
      { category: '🥛 Dairy & Proteins', items: ['Organic Paneer / Cottage Cheese', 'A2 Vedic Ghee', 'Greek Yogurt', 'Raw Almonds & Walnuts'] },
      { category: '🧂 Ayurvedic Spices', items: ['Organic Turmeric Root', 'Cumin & Coriander Powder', 'Cardamom Pods', 'Himalayan Pink Salt'] }
    ],
    Vegan: [
      { category: '🥬 Produce & Fresh Greens', items: ['Organic Kale & Spinach', 'Avocados & Lime', 'Zucchini & Beetroots', 'Fresh Ginger Root'] },
      { category: '🌾 Grains & Pulses', items: ['Chana Dal & Moong Dal', 'Wild Black Rice', 'Rolled Oats', 'Chia & Flax Seeds'] },
      { category: '🌱 Plant Proteins', items: ['Organic Non-GMO Tofu', 'Unsweetened Almond Milk', 'Nutritional Yeast', 'Pumpkin & Sunflower Seeds'] },
      { category: '🧂 Ayurvedic Spices & Oils', items: ['Virgin Coconut Oil', 'Turmeric & Black Pepper', 'Fennel Seeds', 'Asafoetida (Hing)'] }
    ],
    'Non-Vegetarian': [
      { category: '🥬 Produce & Fresh Greens', items: ['Organic Baby Spinach', 'Avocados', 'Steamed Asparagus', 'Fresh Rosemary & Thyme'] },
      { category: '🌾 Grains & Carbs', items: ['Brown Rice', 'Quinoa', 'Sweet Potatoes'] },
      { category: '🍗 Lean Proteins', items: ['Free-Range Organic Eggs', 'Wild Salmon Fillets', 'Organic Chicken Breast', 'Organic Bone Broth'] },
      { category: '🧂 Healthy Fats & Spices', items: ['Extra Virgin Olive Oil', 'Turmeric Powder', 'Garlic & Ginger', 'Himalayan Salt'] }
    ],
    'Ayurvedic Sattvic': [
      { category: '🥬 Sattvic Produce', items: ['Fresh Bottle Gourd (Lauki)', 'Steamed Spinach & Fenugreek', 'Fresh Coconut Water', 'Pomegranates & Figs'] },
      { category: '🌾 Pranic Grains', items: ['Aged Basmati Rice', 'Yellow Split Moong Dal', 'Amaranth & Ragi'] },
      { category: '🥛 Pure Dairy / Oils', items: ['Pure Vedic A2 Cow Ghee', 'Fresh Warm Milk with Cardamom', 'Almonds (Soaked overnight)'] },
      { category: '✨ Sacred Spices', items: ['Kashmiri Saffron Strands', 'Green Cardamom Pods', 'Dry Ginger Powder (Saunth)', 'Rock Salt (Saindhava)'] }
    ]
  };

  const activeGroceryCategories = groceryDataByStyle[dietPreference] || groceryDataByStyle.Vegetarian;

  const handleAddMeal = (e) => {
    e.preventDefault();
    if (!mealName.trim()) return;

    const newEntry = {
      id: Date.now(),
      type: mealType,
      name: mealName,
      cals: parseInt(mealCals),
      sattvic: 'Nourishing'
    };

    setMeals(prev => [newEntry, ...prev]);
    if (addToast) addToast(`Added ${mealName} (${mealCals} kcal) to ${mealType}`, 'success');
    setMealName('');
  };

  const handleLogWater = async () => {
    const newCount = Math.min(12, waterCount + 1);
    setWaterCount(newCount);
    try {
      await api.logWater(1, newCount);
      if (addToast) addToast(`Water logged: ${newCount}/8 glasses completed (${(newCount * 0.25).toFixed(2)}L)`, 'success');
    } catch (err) {
      if (addToast) addToast('Water logged locally', 'info');
    }
  };

  const totalCalories = meals.reduce((sum, m) => sum + m.cals, 0);

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-card p-8 rounded-3xl space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          <Leaf className="w-3.5 h-3.5 text-emerald-600" />
          <span>Category-Tailored Sattvic Nutrition</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
          Dietary Style & Grocery Generator
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
          Customize your authentic dietary style, auto-generate categorized organic grocery lists, and track daily meals and water intake.
        </p>
      </div>

      {/* Dietary Style Selector & Grocery Action Bar */}
      <div className="glass-card p-6 rounded-3xl space-y-6">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-sand-200 pb-5">
          <div className="space-y-1">
            <h3 className="font-serif font-bold text-lg text-slate-900">Select Dietary Style</h3>
            <p className="text-xs text-slate-500">Auto-configures meal recommendations and categorizes your grocery list</p>
          </div>

          {/* Grocery Toggle */}
          <button
            onClick={() => setShowGroceryList(!showGroceryList)}
            className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{showGroceryList ? 'Hide Grocery List' : 'View Categorized Grocery List'}</span>
          </button>
        </div>

        {/* Dietary Style Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {['Vegetarian', 'Vegan', 'Non-Vegetarian', 'Ayurvedic Sattvic'].map((style) => {
            const isSelected = dietPreference === style;
            return (
              <button
                key={style}
                onClick={() => setDietPreference(style)}
                className={`p-4 rounded-2xl text-left border transition-all ${
                  isSelected
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-md scale-[1.02]'
                    : 'bg-white text-slate-700 border-sand-300 hover:bg-sand-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">{style}</span>
                  {isSelected && <Check className="w-4 h-4 text-emerald-300" />}
                </div>
                <div className={`text-[10px] mt-1 ${isSelected ? 'text-emerald-100' : 'text-slate-400'}`}>
                  {style === 'Vegetarian' ? 'Plant & Dairy Prana' : style === 'Vegan' ? '100% Plant-Based' : style === 'Non-Vegetarian' ? 'Lean Protein Wellness' : 'Vedic Sattvic Foods'}
                </div>
              </button>
            );
          })}
        </div>

      </div>

      {/* Generated Grocery List according to selected category */}
      {showGroceryList && (
        <div className="glass-card p-8 rounded-3xl space-y-6 border-2 border-amber-300 bg-amber-50/70 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[10px] font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                <Sparkles className="w-3 h-3 text-amber-600" />
                <span>DYNAMIC CATEGORY GENERATOR</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-slate-900">
                Categorized Grocery Shopping List ({dietPreference})
              </h3>
            </div>
            <span className="text-xs font-bold text-slate-600 bg-white px-3 py-1.5 rounded-xl border border-amber-200 shadow-xs">
              4 Categories • 16 Items
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeGroceryCategories.map((group, gIdx) => (
              <div key={gIdx} className="p-5 rounded-2xl bg-white border border-sand-200 space-y-3 shadow-xs">
                <h4 className="font-serif font-bold text-sm text-slate-900 border-b border-sand-100 pb-2">
                  {group.category}
                </h4>
                <div className="space-y-2">
                  {group.items.map((item, iIdx) => (
                    <div key={iIdx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Meal Log & Hydration Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Meal Diary List & Add Meal Form (2 Cols) */}
        <div className="lg:col-span-2 glass-card p-8 rounded-3xl space-y-6">
          <div className="flex items-center justify-between border-b border-sand-200 pb-4">
            <div>
              <h2 className="text-xl font-serif font-bold text-slate-900">Today's Meal Journal</h2>
              <p className="text-xs text-slate-500">Track calorie consumption and sattvic nourishment</p>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
              Total: {totalCalories} kcal
            </span>
          </div>

          {/* Add Meal Form */}
          <form onSubmit={handleAddMeal} className="p-4 rounded-2xl bg-sand-50 border border-sand-200 space-y-3">
            <span className="text-xs font-bold text-slate-700 block">Log New Meal</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={mealName}
                onChange={(e) => setMealName(e.target.value)}
                placeholder="Meal name (e.g. Quinoa Salad)..."
                className="sm:col-span-2 bg-white border border-sand-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sage-500"
                required
              />
              <select
                value={mealType}
                onChange={(e) => setMealType(e.target.value)}
                className="bg-white border border-sand-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700"
              >
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snack">Snack</option>
              </select>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-slate-500">Calories:</span>
                <input
                  type="number"
                  value={mealCals}
                  onChange={(e) => setMealCals(e.target.value)}
                  className="w-20 bg-white border border-sand-300 rounded-xl px-2 py-1 text-xs text-center font-bold"
                  min="50"
                  max="1500"
                />
              </div>

              <button
                type="submit"
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log Meal</span>
              </button>
            </div>
          </form>

          {/* Logged Meal Cards */}
          <div className="space-y-3">
            {meals.map((m) => (
              <div key={m.id} className="p-5 rounded-2xl bg-white border border-sand-200 flex items-center justify-between gap-4 hover:bg-sand-50 transition-colors">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      {m.type}
                    </span>
                    <span className="text-xs text-emerald-700 font-bold">• {m.sattvic}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{m.name}</h3>
                </div>
                <div className="text-xs font-bold text-slate-700">{m.cals} kcal</div>
              </div>
            ))}
          </div>
        </div>

        {/* Water Tracker (1 Col) */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-3xl space-y-4 border border-sand-200">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-slate-900 flex items-center gap-2">
                <GlassWater className="w-5 h-5 text-blue-600" />
                <span>Hydration Tracker</span>
              </h3>
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                {waterCount} / 8 Glasses
              </span>
            </div>

            <div className="flex justify-between gap-1 py-2">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
                <div
                  key={idx}
                  className={`h-8 flex-1 rounded-lg border transition-all ${
                    idx <= waterCount ? 'bg-blue-500 border-blue-600 shadow-xs' : 'bg-sand-100 border-sand-200'
                  }`}
                ></div>
              ))}
            </div>

            <button
              onClick={handleLogWater}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all"
            >
              + Log 1 Glass of Water (0.25L)
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
