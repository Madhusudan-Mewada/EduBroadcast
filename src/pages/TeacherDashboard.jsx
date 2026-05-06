import React, { useEffect, useState, useMemo } from "react";
import { getContent } from "../services/content.service";
import { Loader } from "../components/UI/Loader";
import { Video, CheckCircle, Clock, XCircle, TrendingUp, Calendar } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/UI/Button";
import { isBefore, isAfter } from "date-fns";

export default function TeacherDashboard() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await getContent();
        setData(res);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchContent();
  }, []);

  const stats = useMemo(() => {
    return {
      total: data.length,
      approved: data.filter((item) => item.status === "approved").length,
      pending: data.filter((item) => item.status === "pending").length,
      rejected: data.filter((item) => item.status === "rejected").length,
    };
  }, [data]);

  const recentUploads = useMemo(() => {
    return data.slice(0, 5);
  }, [data]);

  if (isLoading) return <Loader fullScreen />;

  const StatCard = ({ title, value, icon: Icon, colorClass, bgClass }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center transition-transform hover:-translate-y-1 duration-300">
      <div className={`p-4 rounded-xl ${bgClass} ${colorClass} mr-4`}>
        <Icon className="w-8 h-8" />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome back, Teacher!</h1>
        <p className="mt-2 text-gray-600">Here's an overview of your broadcast content.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Content" value={stats.total} icon={Video} colorClass="text-indigo-600" bgClass="bg-indigo-50" />
        <StatCard title="Approved" value={stats.approved} icon={CheckCircle} colorClass="text-green-600" bgClass="bg-green-50" />
        <StatCard title="Pending Review" value={stats.pending} icon={Clock} colorClass="text-amber-600" bgClass="bg-amber-50" />
        <StatCard title="Rejected" value={stats.rejected} icon={XCircle} colorClass="text-red-600" bgClass="bg-red-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-indigo-500" />
              Recent Uploads
            </h2>
            <Link to="/teacher/my-content" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
              View all &rarr;
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {recentUploads.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No content uploaded yet.</div>
            ) : (
              recentUploads.map((item) => (
                <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors flex items-start space-x-4">
                  <div className="flex-shrink-0 w-32 h-20 bg-gray-200 rounded-lg overflow-hidden border border-gray-200 relative group">
                     {item.thumbnail ? (
                       <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300" />
                     ) : (
                       <div className="w-full h-full flex items-center justify-center bg-indigo-50 text-indigo-300">
                         <Video className="w-8 h-8" />
                       </div>
                     )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-medium text-gray-900 truncate">{item.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{item.subject}</p>
                    <div className="flex items-center mt-2 space-x-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                        ${item.status === 'approved' ? 'bg-green-100 text-green-800' : 
                          item.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
            <Video className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Broadcast Ready?</h3>
          <p className="text-gray-500 text-sm">Upload new educational content to broadcast to your students.</p>
          <Button className="mt-4 w-full" onClick={() => navigate("/teacher/upload")}>
            Upload Content
          </Button>
        </div>
      </div>
    </div>
  );
}