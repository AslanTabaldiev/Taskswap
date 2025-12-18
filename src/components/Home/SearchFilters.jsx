// src/components/SearchFilters.jsx
import React from 'react';
import { Search, Plus, DollarSign, Repeat } from 'lucide-react';

const SearchFilters = ({ 
  searchQuery, 
  setSearchQuery, 
  filterCategory, 
  setFilterCategory, 
  filterType, 
  setFilterType, 
  onCreateTask,
  categories 
}) => {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
      {/* Строка поиска и кнопка создания */}
      <div className="flex gap-3 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Поиск задач..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button
          onClick={onCreateTask}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Создать задачу
        </button>
      </div>

      {/* Фильтр по категориям */}
      <div className="flex gap-2 flex-wrap">
        <div className="text-sm text-gray-600 mr-2">Категория:</div>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1 rounded-full text-sm transition ${
              filterCategory === cat
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {cat === 'all' ? 'Все' : cat}
          </button>
        ))}
      </div>

      {/* Фильтр по типу оплаты */}
      <div className="flex gap-2 mt-3">
        <div className="text-sm text-gray-600 mr-2">Тип оплаты:</div>
        <button
          onClick={() => setFilterType('all')}
          className={`px-3 py-1 rounded-full text-sm transition ${
            filterType === 'all'
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Все
        </button>
        <button
          onClick={() => setFilterType('money')}
          className={`px-3 py-1 rounded-full text-sm transition flex items-center gap-1 ${
            filterType === 'money'
              ? 'bg-green-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <DollarSign className="w-3 h-3" />
          За деньги
        </button>
        <button
          onClick={() => setFilterType('barter')}
          className={`px-3 py-1 rounded-full text-sm transition flex items-center gap-1 ${
            filterType === 'barter'
              ? 'bg-purple-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Repeat className="w-3 h-3" />
          Обмен навыками
        </button>
      </div>
    </div>
  );
};

export default SearchFilters;