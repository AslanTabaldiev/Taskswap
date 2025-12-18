// src/components/Home/Header.jsx
import React from "react";
import { Users, Star, TrendingUp } from "lucide-react";

export default function Header({ user, onLoginClick, onRegisterClick, onProfileClick }) {
  const isLoggedIn = Boolean(user);

  const goTo = (path) => {
    window.history.pushState({}, "", path);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* Логотип */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => goTo("/")}
        >
          <div className="bg-indigo-600 text-white p-2 rounded-xl shadow-sm">
            <Users className="w-6 h-6" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-800">TaskSwap</h1>
            <p className="text-xs text-gray-500">Студенческая биржа задач</p>
          </div>
        </div>

        {/* Если НЕ авторизован */}
        {!isLoggedIn ? (
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                goTo("/login");
                onLoginClick();
              }}
              className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Войти
            </button>

            <button
              onClick={() => {
                goTo("/register");
                onRegisterClick();
              }}
              className="px-4 py-2 text-sm font-medium border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition"
            >
              Регистрация
            </button>
          </div>
        ) : (
          <div
            className="flex items-center gap-4 cursor-pointer hover:bg-gray-100 p-2 rounded transition"
            onClick={onProfileClick}          >
            <div className="text-right leading-5">
              <div className="text-sm font-semibold text-gray-800">
                {user.name}
              </div>
              <div className="flex items-center gap-2 text-xs text-indigo-600">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span>{user.rating}</span>
                <span className="text-gray-400">|</span>
                <TrendingUp className="w-3 h-3" />
                <span>{user.skillPoints} SP</span>
              </div>
            </div>

            <div className="text-3xl w-10 h-10 flex items-center justify-center bg-indigo-50 rounded-full border border-indigo-100">
              {user.avatar}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}