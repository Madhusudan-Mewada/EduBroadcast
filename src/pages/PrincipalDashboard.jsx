import React, { useEffect, useState, useMemo } from "react";
import { getContent } from "../services/content.service";
import { Loader } from "../components/UI/Loader";
import { Video, CheckCircle, Clock, XCircle, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/UI/Button";

export default function PrincipalDashboard() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await getContent();
        setData(res);
      } catch (error) {
        console.error("Failed to fetch content");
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

  const recentPending = useMemo(() => {
    return data.filter(item => item.status === "pending").slice(0, 4);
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
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Principal Overview</h1>
        <p className="mt-2 text-gray-600">Review and manage the educational broadcast system.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Content" value={stats.total} icon={Video} colorClass="text-indigo-600" bgClass="bg-indigo-50" />
        <StatCard title="Pending Approval" value={stats.pending} icon={Clock} colorClass="text-amber-600" bgClass="bg-amber-50" />
        <StatCard title="Approved" value={stats.approved} icon={CheckCircle} colorClass="text-green-600" bgClass="bg-green-50" />
        <StatCard title="Rejected" value={stats.rejected} icon={XCircle} colorClass="text-red-600" bgClass="bg-red-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-amber-500" />
              Recent Pending Reviews
            </h2>
            <Link to="/principal/pending" className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center">
              View all pending <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="divide-y divide-gray-100 flex-1">
            {recentPending.length === 0 ? (
              <div className="p-8 text-center text-gray-500 h-full flex flex-col items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-200 mb-3" />
                <p>All caught up! No pending content.</p>
              </div>
            ) : (
              recentPending.map((item) => (
                <div key={item.id} className="p-5 hover:bg-gray-50 transition-colors flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">{item.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">{item.subject}</p>
                  </div>
                  <Button 
                    variant="soft"
                    size="sm"
                    onClick={() => navigate("/principal/pending")}
                  >
                    Review
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl shadow-md border border-indigo-500 p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Video className="w-32 h-32" />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">Content Directory</h3>
            <p className="text-indigo-100 text-sm mb-8">Access the complete catalog of all broadcasted and archived content across all subjects.</p>
            <Button 
              variant="white"
              className="w-full sm:w-auto shadow-sm"
              onClick={() => navigate("/principal/all-content")}
            >
              View All Content
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}