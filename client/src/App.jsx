import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';

import Navbar from './components/Navbar'

import Home from "./pages/Home"
import Courses from './pages/Courses';
import Lesson from './pages/Lesson';
import Quiz from './pages/Quiz';
import Profile from './pages/Profile';
import AdminPanel from './pages/AdminPanel';
// import Login from './pages/Login';
// import Register from './pages/Register';

function App() {
  useEffect(() => {
  // Проверим, работает ли бэкенд
  fetch('http://localhost:5000/')
    .then(r => r.text())
    .then(html => console.log('Backend ответил:', html));

  // Проверим, можем ли писать в MongoDB
  fetch('http://localhost:5000/api/test', {
    method: 'POST',
  })
    .then(r => r.json())
    .then(data => console.log('Успех с MongoDB!', data))
    .catch(err => console.log('Ошибка:', err));
}, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/lesson/:lessonId" element={<Lesson />} />
          <Route path="/quiz/:quizId" element={<Quiz />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<AdminPanel />} />
          {/* <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
