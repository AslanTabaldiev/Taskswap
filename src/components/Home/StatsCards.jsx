// src/components/StatsCards.jsx
import React from 'react';
import { DollarSign, Repeat, Users } from 'lucide-react';

const StatsCards = ({ tasks }) => {
  const barterCount = tasks.filter(t => t.barter).length;
  
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      {/* Активные задачи */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-green-100 p-3 rounded-lg">
            <DollarSign className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">{tasks.length}</div>
            <div className="text-sm text-gray-500">Активных задач</div>
          </div>
        </div>
      </div>
      
      {/* Обмен навыками */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-purple-100 p-3 rounded-lg">
            <Repeat className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">{barterCount}</div>
            <div className="text-sm text-gray-500">Обмен навыками</div>
          </div>
        </div>
      </div>
      
      {/* Студентов онлайн */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">247</div>
            <div className="text-sm text-gray-500">Студентов онлайн</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;