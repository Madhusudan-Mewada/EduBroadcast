import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getLiveContent } from "../services/content.service";
import { Loader } from "../components/UI/Loader";
import { Video, Radio, Clock, LayoutDashboard, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/UI/ThemeToggle";

export default function Live() {
  const { teacherId } = useParams();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchContent = async () => {
    try {
      // In a real app, you would pass teacherId to getLiveContent to filter by teacher
      const res = await getLiveContent(teacherId);
      setData(res);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
    // Optional: Polling every 30 seconds
    const interval = setInterval(fetchContent, 30000);
    return () => clearInterval(interval);
  }, [teacherId]);

  if (isLoading) return <Loader fullScreen />;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col transition-colors">
      <header className="bg-white/80 dark:bg-black/50 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.5)]">
              <Radio className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">EduCast Live</h1>
              {teacherId && <p className="text-xs text-gray-500 dark:text-gray-400">Broadcasting ID: {teacherId}</p>}
            </div>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <ThemeToggle />
            <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800/50 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 transition-colors">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
              <span>Live System Active</span>
            </div>
            <Link
              to="/login"
              className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-white bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 sm:px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors"
              title="Staff Login"
            >
              <LogIn className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Staff Login</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {data.length === 0 ? (
          <div className="h-[70vh] flex flex-col items-center justify-center text-center max-w-md mx-auto">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6 shadow-sm dark:shadow-lg border border-gray-200 dark:border-gray-700 transition-colors">
              <Video className="w-10 h-10 text-gray-400 dark:text-gray-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No Active Broadcasts</h2>
            <p className="text-gray-500 dark:text-gray-400">There is currently no live content scheduled for broadcast. Please check back later when classes are in session.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in zoom-in-95 duration-500">
            {data.map((item) => (
              <div key={item.id} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-xl group hover:border-indigo-200 dark:hover:border-gray-600 transition-colors">
                <div className="relative aspect-video bg-gray-100 dark:bg-gray-900 overflow-hidden">
                  {item.thumbnail ? (
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300 dark:text-gray-700">
                      <LayoutDashboard className="w-16 h-16" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex items-center space-x-2 bg-white/80 dark:bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-gray-200/50 dark:border-gray-700/50">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    <span className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider">Live</span>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/80 dark:bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-gray-200/50 dark:border-gray-700/50">
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{item.subject}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{item.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 min-h-[40px] mb-4">{item.description}</p>

                  <div className="flex items-center text-xs text-gray-600 dark:text-gray-500 bg-gray-50 dark:bg-gray-900/50 rounded-lg p-2.5 border border-gray-100 dark:border-gray-700/50 transition-colors">
                    <Clock className="w-4 h-4 mr-2 text-indigo-400" />
                    <span>Ends at {new Date(item.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}