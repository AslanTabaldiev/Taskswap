import React from 'react';
import { Star, MessageCircle, Repeat, X } from 'lucide-react';

const TaskList = ({ tasks, onRespondClick, myResponses = [], onUnpin }) => {
  if (!tasks || tasks.length === 0) return (
    <div className="bg-white rounded-xl p-8 text-center shadow-sm">
      <div className="text-gray-400 text-4xl mb-2">🔍</div>
      <p className="text-gray-500">Задачи не найдены</p>
    </div>
  );

  return (
    <div className="space-y-4">
      {tasks.map(task => {
        const myResponse = myResponses.find(r => r.taskId === task.id);

        return (
          <div key={task.id} className={`bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition ${myResponse ? "border-4 border-indigo-500" : ""}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3 flex-1">
                <div className="text-3xl">{task.avatar}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-800 mb-1">{task.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                  {task.address && (
                    <div className="text-sm text-gray-500 mt-1">Адрес: {task.address}</div>
                  )}
                  {task.due_date_time && (
                    <div className="text-sm text-gray-500 mt-1">
                      Время: {new Date(task.due_date_time).toLocaleString(undefined, {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: false
                      })}
                    </div>
                  )}
                  <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                    <span>{task.author}</span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      {task.rating}
                    </span>
                    <span className="bg-gray-100 px-2 py-1 rounded">{task.category}</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                {task.payment_type === "barter" ? (
                  <div className="bg-purple-50 px-4 py-2 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-2 text-purple-700 font-semibold mb-1">
                      <Repeat className="w-4 h-4" /> Обмен навыками
                    </div>
                    <div className="text-xs text-purple-600">{task.barter_offer || "Навык не указан"}</div>
                  </div>
                ) : (
                  <div className="bg-green-50 px-4 py-2 rounded-lg border border-green-200">
                    <div className="text-2xl font-bold text-green-700">{task.price} с.</div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MessageCircle className="w-4 h-4" />
                <span>{task.responses} откликов</span>
              </div>

              {myResponse ? (
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded bg-gray-200 text-gray-700 text-sm">{myResponse.status}</span>
                  <button onClick={() => onUnpin(task.id)} className="text-gray-500 hover:text-gray-800 p-1 rounded">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => onRespondClick(task.id)}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition text-sm"
                >
                  Откликнуться
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskList;