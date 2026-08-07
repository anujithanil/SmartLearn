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
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)]">
      <nav className="border-b border-[#B0EDF9]/80 bg-white/80 backdrop-blur-sm shadow-[0_14px_40px_-26px_rgba(4,52,76,0.35)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
          <div>
            <h1 className="text-3xl font-semibold uppercase tracking-[0.3em] text-[#04344C]">
              SmartLearn
            </h1>
            <p className="text-sm text-[#5b8092]">
              Learn. Teach. Grow.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleLogout}
              className="rounded-lg bg-[#04344C] px-4 py-2 text-white transition hover:bg-[#0a5876]"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight text-[#04344C]">
              Dashboard
            </h2>
            <p className="mt-2 text-[#5b8092]">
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

        <div className="mt-12 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-[#04344C]">
            My Classes
          </h2>

          <button
            onClick={() => setCreateClassModalOpen(true)}
            className="rounded-xl bg-[#04344C] px-6 py-3 font-semibold text-white shadow-[0_10px_24px_-12px_rgba(4,52,76,0.45)] transition hover:bg-[#0a5876]"
          >
            + Create Class
          </button>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 mt-6">

          {myClasses.length === 0 ? (

            <div className="col-span-full rounded-[24px] border border-[#B0EDF9]/80 bg-white/90 p-10 text-center shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)]">
              <h3 className="text-xl font-semibold text-[#04344C]">
                No classes created
              </h3>

              <p className="mt-2 text-[#5b8092]">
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

        <div className="mt-16 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-[#04344C]">
            Joined Classes
          </h2>

          <button
            onClick={() => setJoinClassModalOpen(true)}
            className="rounded-xl bg-[#0d607a] px-6 py-3 font-semibold text-white shadow-[0_10px_24px_-12px_rgba(4,52,76,0.45)] transition hover:bg-[#0b4f61]"
          >
            + Join Class
          </button>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 mt-6">

          {joinedClasses.length === 0 ? (

            <div className="col-span-full rounded-[24px] border border-[#B0EDF9]/80 bg-white/90 p-10 text-center shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)]">
              <h3 className="text-xl font-semibold text-[#04344C]">
                You haven't joined any classes yet.
              </h3>

              <p className="mt-2 text-[#5b8092]">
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

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-105 rounded-[28px] border border-[#B0EDF9]/80 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(4,52,76,0.4)]">
            <h2 className="text-2xl font-bold text-[#04344C]">
              Create New Class
            </h2>

            <p className="mt-2 text-[#5b8092]">
              Give your classroom a meaningful name.
            </p>

            <input
              type="text"
              placeholder="e.g. Data Structures"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="mt-6 w-full rounded-xl border border-[#B0EDF9] bg-[#f7fcfe] px-4 py-3 text-[#04344C] outline-none"
            />

            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={() => {
                  setCreateClassModalOpen(false);
                  setClassName("");
                }}
                className="rounded-xl bg-[#eafcff] px-5 py-2 text-[#04344C] transition hover:bg-[#d7f8ff]"
              >
                Cancel
              </button>

              <button
                onClick={createClass}
                className="rounded-xl bg-[#04344C] px-6 py-2 font-semibold text-white transition hover:bg-[#0a5876]"
              >
                Create
              </button>
            </div>
          </div>
        </div>

      )}

      {/* JOIN CLASS MODAL */}

      {joinClassModalOpen && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-105 rounded-[28px] border border-[#B0EDF9]/80 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(4,52,76,0.4)]">
            <h2 className="text-2xl font-bold text-[#04344C]">
              Join a Class
            </h2>

            <p className="mt-2 text-[#5b8092]">
              Enter the class code provided by your teacher.
            </p>

            <input
              type="text"
              placeholder="Class Code"
              value={classCode}
              onChange={(e) => setClassCode(e.target.value)}
              className="mt-6 w-full rounded-xl border border-[#B0EDF9] bg-[#f7fcfe] px-4 py-3 text-center font-semibold uppercase tracking-[0.3em] text-[#04344C] outline-none"
            />

            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={() => {
                  setJoinClassModalOpen(false);
                  setClassCode("");
                }}
                className="rounded-xl bg-[#eafcff] px-5 py-2 text-[#04344C] transition hover:bg-[#d7f8ff]"
              >
                Cancel
              </button>

              <button
                onClick={joinClass}
                className="rounded-xl bg-[#0d607a] px-6 py-2 font-semibold text-white transition hover:bg-[#0b4f61]"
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