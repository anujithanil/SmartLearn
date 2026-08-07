import { Link, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ClassView from "./pages/ClassViews";
import LecturePlayer from "./pages/LecturePlayer";
import StudentQuiz from "./pages/StudentQuiz";
import QuizResult from "./pages/QuizResult";
import ReviewQuiz from "./pages/ReviewQuiz";
import ManageQuiz from "./pages/ManageQuiz";
import Summary from "./pages/Summary";
import ReportsPage from "./pages/ReportsPage";

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)]">
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/class/:id" element={<ClassView/>} />
        <Route path="/lecture/:id" element={<LecturePlayer />}/>
        <Route path="/summary/:id" element={<Summary />}/>
        <Route path="/quiz/:id" element={<StudentQuiz/>}/>
        <Route path="/quiz-result" element={<QuizResult/>}/>
        <Route path="/quiz/:id/review" element={<ReviewQuiz />}/>
        <Route path="/quiz/:id/manage" element={<ManageQuiz />}/>
        <Route path="/classrooms/:id/report" element={<ReportsPage />} />
      </Routes>
    </div>
  );
}

export default App;