// src/components/Profile/Profile.jsx
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Star, TrendingUp, Trash2, Mail } from 'lucide-react';
import { profileAPI } from '../../services/profileAPI';
import { tasksAPI } from '../../services/tasksAPI';
import { authAPI } from '../../services/authAPI';
import ResponsesModal from "../Responses/ResponsesModal";

const Profile = ({ user, onBack }) => {
    const [myTasks, setMyTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedTaskId, setSelectedTaskId] = useState(null);

    useEffect(() => {
        loadMyTasks();
    }, []);

    const loadMyTasks = async () => {
        try {
            const tasks = await profileAPI.getMyTasks();
            setMyTasks(tasks);
        } catch (error) {
            console.error('Ошибка загрузки задач:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (taskId) => {
        if (!window.confirm('Удалить эту задачу?')) return;

        try {
            await tasksAPI.delete(taskId);
            setMyTasks(myTasks.filter(task => task.id !== taskId));
        } catch (error) {
            alert('Ошибка удаления');
        }
    };

    const handleLogout = () => {
        authAPI.logout();
        window.location.reload();
    };

    const getPaymentLabel = (task) => {
        if (task.payment_type === 'money') return `💰 ${task.price} c.`;
        if (task.payment_type === 'barter') return '🔄 Обмен навыками';
        return `🔀 Гибрид: ${task.price} c.`;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="max-w-4xl mx-auto px-4 py-6">
                <div className="flex items-center justify-between mb-6">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Назад к задачам
                    </button>
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                        Выйти
                    </button>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="text-6xl">{user.avatar}</div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Mail className="w-4 h-4" />
                                <span>{user.email}</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-yellow-50 p-4 rounded-lg">
                            <div className="flex items-center gap-2 text-yellow-700 mb-1">
                                <Star className="w-5 h-5 fill-yellow-400" />
                                <span className="font-semibold">Рейтинг</span>
                            </div>
                            <div className="text-3xl font-bold text-yellow-800">{user.rating}</div>
                        </div>

                        <div className="bg-purple-50 p-4 rounded-lg">
                            <div className="flex items-center gap-2 text-purple-700 mb-1">
                                <TrendingUp className="w-5 h-5" />
                                <span className="font-semibold">Skill Points</span>
                            </div>
                            <div className="text-3xl font-bold text-purple-800">{user.skill_points}</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                        Мои задачи ({myTasks.length})
                    </h3>

                    {loading ? (
                        <div className="text-center py-8 text-gray-500">Загрузка...</div>
                    ) : myTasks.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">У вас пока нет задач</div>
                    ) : (
                        <div className="space-y-4">
                            {myTasks.map(task => (
                                <div key={task.id} className="border border-gray-200 rounded-lg p-4">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <h4 className="font-semibold text-lg text-gray-800 mb-1">{task.title}</h4>
                                            <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                                            <div className="flex items-center gap-3 text-xs text-gray-500">
                                                <span className="bg-gray-100 px-2 py-1 rounded">{task.category}</span>
                                                <button
                                                    onClick={() => setSelectedTaskId(task.id)}
                                                    className="text-indigo-600 hover:underline text-sm"
                                                >
                                                    Отклики: {task.responses}
                                                </button>
                                                <span>{getPaymentLabel(task)}</span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleDelete(task.id)}
                                            className="text-red-500 hover:text-red-700 p-2"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            {selectedTaskId && (
                <ResponsesModal
                    taskId={selectedTaskId}
                    onClose={() => setSelectedTaskId(null)}
                />
            )}
        </div>
    );
};

export default Profile;