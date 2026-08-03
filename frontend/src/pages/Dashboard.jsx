import { useState, useEffect } from "react";
import StatsCard from "../components/StatsCard";
import MyClassCard from "../components/MyClassCard";
import JoinedClassCard from "../components/JoinedClassCard";
import api from "../axios";
import {
    Users,
    School,
    Video,
    BookOpen
} from "lucide-react";

function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    classesTaken: 0,
    videosUploaded: 0,
    videosWatched: 0,
    joinedClasses: 0,
  });

  const [myClasses, setMyClasses] = useState([]);
  const [joinedClasses, setJoinedClasses] = useState([]);

  const [createClassModalOpen, setCreateClassModalOpen] = useState(false);
  const [joinClassModalOpen, setJoinClassModalOpen] = useState(false);

  const [className, setClassName] = useState("");
  const [classCode, setClassCode] = useState("");

  const token = localStorage.getItem("token");

  const fetchDashboard = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [statsRes, myRes, joinedRes] = await Promise.all([
        api.get("/dashboard/stats", { headers }),
        api.get("/dashboard/my-classes", { headers }),
        api.get("/dashboard/joined-classes", { headers }),
      ]);

      setStats(statsRes.data);
      setMyClasses(myRes.data);
      setJoinedClasses(joinedRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const createClass = async () => {
    try {
      await api.post(
        "class/create-class",
        {
          name: className,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setClassName("");
      setCreateClassModalOpen(false);
      fetchDashboard();
    } catch (err) {
      console.error(err);
    }
  };

  const joinClass = async () => {
    try {
      await api.post(
        "class/join-class",
        {
          code: classCode,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setClassCode("");
      setJoinClassModalOpen(false);
      fetchDashboard();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAVBAR */}

      <nav className="border-b border-blue-100 bg-white shadow-[0_12px_30px_-20px_rgba(37,99,235,0.35)]">

        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

          <div>

            <h1 className="text-3xl font-semibold uppercase tracking-[0.3em] text-blue-700">
            SmartLearn
        </h1>

            <p className="text-slate-500 text-sm">
              Learn. Teach. Grow.
            </p>

          </div>

          <div className="flex items-center gap-4">

            <div className="text-right">

              <p className="font-semibold text-slate-700">
                Welcome Back
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl text-white shadow-md">
              👤
            </div>

          </div>

        </div>

      </nav>

      <div className="max-w-7xl mx-auto p-8">

        <div className="flex justify-between items-center mb-8">

          <div>

            <h2 className="text-4xl font-semibold tracking-tight text-slate-900">
              Dashboard
            </h2>

            <p className="text-slate-500 mt-2">
              Manage your classes and monitor your learning progress.
            </p>

          </div>

        </div>

        {/* STATS */}

        <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2 gap-6">

          <StatsCard
            title="Students"
            value={stats.totalStudents}
            icon={Users}
          />

          <StatsCard
            title="Classes"
            value={stats.classesTaken}
            icon={School}
          />

          <StatsCard
            title="Videos"
            value={stats.videosUploaded}
            icon={Video}
          />

          

          <StatsCard
            title="Joined"
            value={stats.joinedClasses}
            icon={BookOpen}
          />

        </div>

        {/* MY CLASSES */}

        <div className="mt-12 flex justify-between items-center">

          <h2 className="text-3xl font-bold text-slate-800">
            My Classes
          </h2>

          <button
            onClick={() => setCreateClassModalOpen(true)}
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-[0_10px_20px_-10px_rgba(37,99,235,0.45)] transition hover:bg-blue-700 hover:shadow-[0_12px_24px_-10px_rgba(37,99,235,0.55)]"
          >
            + Create Class
          </button>

        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 mt-6">

          {myClasses.length === 0 ? (

            <div className="col-span-full rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

              <h3 className="text-xl font-semibold">
                No classes created
              </h3>

              <p className="text-gray-500 mt-2">
                Click "Create Class" to get started.
              </p>

            </div>

          ) : (

            myClasses.map((cls) => (
              <MyClassCard
                id={cls.id}
                name={cls.name}
                Students={cls.totalStudents}
                Videos={cls.totalVideos}
                code={cls.code}
              />
            ))

          )}

        </div>
                {/* JOINED CLASSES */}

        <div className="mt-16 flex justify-between items-center">

          <h2 className="text-3xl font-bold text-slate-800">
            Joined Classes
          </h2>

          <button
            onClick={() => setJoinClassModalOpen(true)}
            className="rounded-xl bg-slate-800 px-6 py-3 font-semibold text-white shadow-[0_10px_20px_-10px_rgba(15,23,42,0.35)] transition hover:bg-slate-900"
          >
            + Join Class
          </button>

        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 mt-6">

          {joinedClasses.length === 0 ? (

            <div className="col-span-full rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

              <h3 className="text-xl font-semibold">
                You haven't joined any classes yet.
              </h3>

              <p className="text-gray-500 mt-2">
                Join a class using its class code.
              </p>

            </div>

          ) : (

            joinedClasses.map((cls) => (
              <JoinedClassCard
                id={cls.id}
                name={cls.name}
                Videos={cls.totalVideos}
                Watched={cls.videosWatched}
              />
            ))

          )}

        </div>

      </div>

      {/* CREATE CLASS MODAL */}

      {createClassModalOpen && (

        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="w-105 rounded-3xl bg-white p-8 shadow-2xl animate-[fadeIn_.2s_ease]">

            <h2 className="text-2xl font-bold text-slate-800">
              Create New Class
            </h2>

            <p className="text-gray-500 mt-2">
              Give your classroom a meaningful name.
            </p>

            <input
              type="text"
              placeholder="e.g. Data Structures"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="mt-6 w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <div className="flex justify-end gap-3 mt-8">

              <button
                onClick={() => {
                  setCreateClassModalOpen(false);
                  setClassName("");
                }}
                className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 transition"
              >
                Cancel
              </button>

              <button
                onClick={createClass}
                className="rounded-xl bg-blue-600 px-6 py-2 font-semibold text-white transition hover:bg-blue-700"
              >
                Create
              </button>

            </div>

          </div>

        </div>

      )}

      {/* JOIN CLASS MODAL */}

      {joinClassModalOpen && (

        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="w-105 rounded-3xl bg-white p-8 shadow-2xl">

            <h2 className="text-2xl font-bold text-slate-800">
              Join a Class
            </h2>

            <p className="text-gray-500 mt-2">
              Enter the class code provided by your teacher.
            </p>

            <input
              type="text"
              placeholder="Class Code"
              value={classCode}
              onChange={(e) => setClassCode(e.target.value)}
              className="mt-6 w-full border border-gray-300 rounded-xl px-4 py-3 uppercase tracking-widest text-center font-semibold focus:ring-2 focus:ring-emerald-500 outline-none"
            />

            <div className="flex justify-end gap-3 mt-8">

              <button
                onClick={() => {
                  setJoinClassModalOpen(false);
                  setClassCode("");
                }}
                className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 transition"
              >
                Cancel
              </button>

              <button
                onClick={joinClass}
                className="rounded-xl bg-slate-800 px-6 py-2 font-semibold text-white transition hover:bg-slate-900"
              >
                Join
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Dashboard;