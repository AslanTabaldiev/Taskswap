import React, { useState, useEffect } from "react";
import Header from "./components/Home/Header";
import StatsCards from "./components/Home/StatsCards";
import SearchFilters from "./components/Home/SearchFilters";
import TaskList from "./components/Home/TaskList";
import TaskModal from "./components/Home/TaskModal";
import Profile from "./components/Profile/Profile";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import RespondModal from "./components/Responses/RespondModal";

import { tasksAPI } from "./services/tasksAPI";
import { profileAPI } from "./services/profileAPI";

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");
  const [tasks, setTasks] = useState([]);
  const [myTasks, setMyTasks] = useState([]);
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [respondTaskId, setRespondTaskId] = useState(null);
  const [myResponses, setMyResponses] = useState([]); // прикреплённые отклики
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    category: "Физическая помощь",
    price: "",
    barter: false,
    barterOffer: "",
    address: "",
    dueDateTime: "",
  });

  const categories = [
    "all",
    "Физическая помощь",
    "Обучение",
    "Бытовые услуги",
    "IT услуги",
    "Творчество",
  ];

  // ====== Загрузка всех задач ======
  useEffect(() => {
    if (page === "home") {
      tasksAPI.getAll()
        .then(setTasks)
        .catch(console.error);
    }
  }, [page]);

  // ====== Загрузка своих задач ======
  useEffect(() => {
    if (page === "profile" && user) {
      profileAPI.getMyTasks()
        .then(setMyTasks)
        .catch(console.error);
    }
  }, [page, user]);

  // ====== Загрузка данных пользователя ======
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      profileAPI.get()
        .then(setUser)
        .catch(() => localStorage.removeItem("token"));
    }
  }, []);

  // ====== Создание задачи ======
  const handleCreateTask = async () => {
    // Проверка обязательных полей
    if (!newTask.title || !newTask.description) {
      alert("Заполните название и описание!");
      return;
    }

    if (newTask.barter) {
      if (!newTask.barterOffer.trim()) {
        alert("При обмене навыками необходимо указать, что вы предлагаете");
        return;
      }
      // Проверка длины и наличия хотя бы одного символа кроме пробелов
      if (newTask.barterOffer.trim().length === 0) {
        alert("Поле 'Что вы предлагаете взамен' не может быть пустым");
        return;
      }
    } else {
      // Проверка цены
      const priceNum = Number(newTask.price);
      if (isNaN(priceNum) || priceNum <= 0) {
        alert("Введите корректную цену больше 0");
        return;
      }
    }

    try {
      const taskToSend = {
        title: newTask.title,
        description: newTask.description,
        category: newTask.category,
        price: newTask.barter ? 0 : Number(newTask.price),
        payment_type: newTask.barter ? "barter" : "money",
        barter_offer: newTask.barter ? newTask.barterOffer : null,
        address: newTask.address || null,             // если пустое, отправляем null
        due_date_time: newTask.dueDateTime || null,
      };

      const created = await tasksAPI.create(taskToSend);
      setTasks([created, ...tasks]);
      setShowNewTaskModal(false);

      setNewTask({
        title: "",
        description: "",
        category: "Физическая помощь",
        price: "",
        barter: false,
        barterOffer: "",
      });
    } catch (err) {
      console.error("Ошибка создания задачи:", err.message);
      alert(err.message);
    }
  };

  // ====== Удаление задачи ======
  const handleDeleteTask = async (taskId) => {
    try {
      await tasksAPI.delete(taskId);
      setTasks(tasks.filter(t => t.id !== taskId));
      setMyTasks(myTasks.filter(t => t.id !== taskId));
    } catch (err) {
      console.error(err);
    }
  };

  // ====== Логика отклика на задачу ======
  const handleRespond = (task, comment) => {
    if (myResponses.length >= 2) return alert("Можно откликнуться максимум на 2 задачи");
    if (myResponses.find(r => r.taskId === task.id)) return;

    tasksAPI.respond(task.id, comment).then(() => {
      setMyResponses([
        ...myResponses,
        { taskId: task.id, task, comment, status: "Ожидание" }
      ]);
      setRespondTaskId(null);
    });
  };

  const handleUnpin = (taskId) => {
    setMyResponses(myResponses.filter(r => r.taskId !== taskId));
  };

  // ====== Фильтрация задач ======
  const filteredTasks = tasks.filter(task => {
    const matchCategory = filterCategory === "all" || task.category === filterCategory;
    const matchType =
      filterType === "all" ||
      (filterType === "money" && task.payment_type === "money") ||
      (filterType === "barter" && task.payment_type === "barter");
    const matchSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchType && matchSearch;
  });

  // ====== Отсортировать список задач: сначала прикрепленные отклики ======
  const tasksWithResponsesFirst = [
    ...myResponses.map(r => r.task),
    ...filteredTasks.filter(t => !myResponses.find(r => r.taskId === t.id))
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header
        user={user}
        onLoginClick={() => setPage("login")}
        onRegisterClick={() => setPage("register")}
        onProfileClick={() => user && setPage("profile")}
      />

      {page === "home" && (
        <main className="max-w-6xl mx-auto px-4 py-6">
          <StatsCards tasks={tasks} />
          <SearchFilters
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filterCategory={filterCategory}
            setFilterCategory={setFilterCategory}
            filterType={filterType}
            setFilterType={setFilterType}
            onCreateTask={() => !user ? setPage("login") : setShowNewTaskModal(true)}
            categories={categories}
          />

          <TaskList
            tasks={tasksWithResponsesFirst}
            onRespondClick={(taskId) => !user ? setPage("login") : setRespondTaskId(taskId)}
            myResponses={myResponses}
            onUnpin={handleUnpin}
          />

          {respondTaskId && (
            <RespondModal
              taskId={respondTaskId}
              tasks={tasks} // <-- обязательно передаём массив задач
              onClose={() => setRespondTaskId(null)}
              onRespond={handleRespond}
            />
          )}
        </main>
      )}

      {page === "login" && (
        <Login
          onLogin={(u) => { setUser(u); setPage("home"); }}
          onSwitchToRegister={() => setPage("register")}
          onClose={() => setPage("home")}
        />
      )}

      {page === "register" && (
        <Register
          onRegister={(u) => { setUser(u); setPage("home"); }}
          onSwitchToLogin={() => setPage("login")}
          onClose={() => setPage("home")}
        />
      )}

      {page === "profile" && user && (
        <Profile
          user={user}
          tasks={myTasks}
          onBack={() => setPage("home")}
          onDelete={handleDeleteTask}
        />
      )}

      <TaskModal
        show={showNewTaskModal}
        onClose={() => setShowNewTaskModal(false)}
        newTask={newTask}
        setNewTask={setNewTask}
        onSubmit={handleCreateTask}
        categories={categories.filter(c => c !== "all")}
      />
    </div>
  );
}