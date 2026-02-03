import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.15),_transparent_50%)]"></div>
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(168,85,247,0.1),_transparent_50%)]"></div>

      <nav className="relative w-full px-8 py-4 flex justify-between items-center shadow-lg bg-gradient-to-r from-indigo-700 via-purple-700 to-violet-700">
        <h1
          className="text-2xl font-bold text-white tracking-wide cursor-pointer hover:text-indigo-100 transition-colors"
          onClick={() => navigate("/")}
        >
          Quiz Application
        </h1>

        <span className="text-xl text-indigo-100 font-medium tracking-wide">
          Learn • Practice • Improve
        </span>
      </nav>

      <main className="relative h-[calc(100vh-72px)] flex items-center justify-center px-6">
        <div className="text-center max-w-4xl space-y-8 z-10">
          <p className="text-indigo-600 font-semibold text-lg tracking-wider uppercase">
            Welcome to Quiz Application
          </p>

          <h1 className="text-xl sm:text-2xl md:text-2xl font-extrabold text-slate-900 leading-tight">
            Challenge your knowledge. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              Uncover your potential.
            </span>
          </h1>

          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Sharpen your skills, explore new concepts, and measure your progress
            with our thoughtfully designed quizzes.
          </p>

          <button
            onClick={() => navigate("/quiz")}
            className="px-10 py-4 rounded-full text-white font-bold text-lg tracking-wide
          bg-gradient-to-r from-indigo-600 to-purple-600
          hover:from-indigo-700 hover:to-purple-700
          shadow-xl shadow-indigo-500/30
          transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
          >
            Get Started
          </button>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
