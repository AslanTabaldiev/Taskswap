// src/components/Responses/RespondModal.jsx
import React, { useState, useEffect } from "react";

const RespondModal = ({ taskId, tasks = [], onClose, onRespond }) => {
  const [task, setTask] = useState(null);
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (taskId && tasks.length > 0) {
      const found = tasks.find(t => t.id === taskId);
      setTask(found || null);
    }
  }, [taskId, tasks]);

  if (!task) return null;

  const handleSubmit = () => {
    if (!comment.trim()) {
      alert("Комментарий обязателен");
      return;
    }

    onRespond(task, comment.trim());
    setComment("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">
        <h3 className="text-xl font-bold mb-4">Напишите комментарий...</h3>

        <textarea
          className="w-full border rounded p-2 resize-none h-20"
          value={comment}
          onChange={e => setComment(e.target.value)}
          placeholder="Кратко опишите, почему вы подходите для этой задачи"
          maxLength={100} // примерно 4 строки
        />

        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
          >
            Отмена
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Отправить
          </button>
        </div>
      </div>
    </div>
  );
};

export default RespondModal;