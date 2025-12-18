// src/components/TaskModal.jsx
import React from 'react';
import { Repeat } from 'lucide-react';

const TaskModal = ({ show, onClose, newTask, setNewTask, onSubmit, categories }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Создать задачу</h2>

        <div className="space-y-4">
          {/* Название задачи */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Название задачи
            </label>
            <input
              type="text"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Например: Помощь с переездом"
            />
          </div>

          {/* Описание */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Описание
            </label>
            <textarea
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows="3"
              placeholder="Подробно опишите задачу..."
            />
          </div>

          {/* Категория */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Категория
            </label>
            <select
              value={newTask.category}
              onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {categories.filter(c => c !== 'all').map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Тип оплаты */}
          <div className="border-t pt-4">
            <div className="flex items-center gap-2 mb-3">
              <input
                type="checkbox"
                id="barter"
                checked={newTask.barter}
                onChange={(e) => setNewTask({ ...newTask, barter: e.target.checked })}
                className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <label
                htmlFor="barter"
                className="text-sm font-medium text-gray-700 flex items-center gap-2"
              >
                <Repeat className="w-4 h-4 text-purple-600" />
                Готов обменяться навыками
              </label>
            </div>

            {/* Условное поле в зависимости от типа оплаты */}
            {newTask.barter ? (
              <div>
                <label className="block text-sm font-medium mb-1">
                  Что вы предлагаете взамен <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newTask.barterOffer}
                  onChange={(e) => {
                    const value = e.target.value;
                    // Валидация: обязательно хотя бы 1 символ
                    if (value.length <= 100) {
                      setNewTask({ ...newTask, barterOffer: value });
                    }
                  }}
                  placeholder="Например: помощь с Python, дизайн, математика"
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Цена (c.)
                </label>
                <input
                  type="number"
                  value={newTask.price}
                  onChange={(e) => {
                    const val = e.target.value;
                    // Валидация: только положительные числа
                    if (/^\d*$/.test(val)) {
                      setNewTask({ ...newTask, price: val });
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Например: 2000"
                />
              </div>
            )}

            {/* Адрес */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Адрес (необязательно)
              </label>
              <input
                type="text"
                value={newTask.address}
                onChange={(e) => setNewTask({ ...newTask, address: e.target.value })}
                placeholder="Например: ул. Ленина, 23"
                className="w-full border rounded px-3 py-2"
              />
            </div>

            {/* Дата и время */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Дата и время (необязательно)
              </label>
              <input
                type="datetime-local"
                value={newTask.dueDateTime}
                onChange={(e) => setNewTask({ ...newTask, dueDateTime: e.target.value })}
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>
        </div>

        {/* Кнопки действий */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
          >
            Отмена
          </button>
          <button
            onClick={onSubmit}
            className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Создать
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;