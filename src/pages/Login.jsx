import React, { useState, useContext } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { login } from "../services/auth.service";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Navigate } from "react-router-dom";
import { Input } from "../components/UI/Input";
import { Button } from "../components/UI/Button";
import toast from "react-hot-toast";
import { Video, Mail, Lock, Sparkles } from "lucide-react";

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });
  const { loginUser, user } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  if (user) {
    return <Navigate to={user.role === "teacher" ? "/teacher/dashboard" : "/principal/dashboard"} replace />;
  }

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      const res = await login(data);
      if (res.token) {
        loginUser(res);
        toast.success(`Welcome back! Logged in as ${res.role}.`);
        navigate(res.role === "teacher" ? "/teacher/dashboard" : "/principal/dashboard");
      } else {
        toast.error("Login failed. Please check your credentials.");
      }
    } catch (error) {
      toast.error("An error occurred during login. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'#4f46e5\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in-95 duration-500">
        
        <div className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-xl border border-white/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles className="w-24 h-24 text-indigo-600" />
          </div>
          
          <div className="relative z-10 flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-200 mb-6 transform -rotate-6 transition-transform hover:rotate-0 duration-300">
              <Video className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 text-center">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">EduCast</span>
            </h2>
            <p className="mt-2 text-sm text-gray-500 text-center">
              The premier content broadcasting platform for educators.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
            <div className="space-y-5">
              <Input
                icon={Mail}
                label="Email Address"
                type="email"
                placeholder="teacher@example.com"
                {...register("email")}
                error={errors.email?.message}
              />
              <Input
                icon={Lock}
                label="Password"
                type="password"
                placeholder="••••••••"
                {...register("password")}
                error={errors.password?.message}
              />
            </div>

            <div className="flex items-center justify-between mt-2 mb-6">
              <div className="text-sm">
                <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
                  Forgot your password?
                </a>
              </div>
            </div>

            <Button type="submit" className="w-full h-12 text-base font-semibold shadow-lg shadow-indigo-200" isLoading={isLoading}>
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>
          </form>
          
          <div className="mt-8 pt-6 border-t border-gray-100 relative z-10 space-y-6">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-3">Are you a student?</p>
              <Button 
                type="button" 
                variant="outline" 
                className="w-full h-12 text-base font-semibold border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                onClick={() => navigate('/live')}
              >
                Join Live Class Broadcast
              </Button>
            </div>

            <div className="bg-blue-50/50 rounded-xl p-4 text-xs text-blue-800 space-y-2 border border-blue-100">
              <p className="font-semibold flex items-center"><Sparkles className="w-3 h-3 mr-1"/> Test Credentials</p>
              <div className="flex justify-between"><span>Teacher:</span> <span className="font-mono bg-white px-1 rounded border border-blue-100">teacher@example.com</span></div>
              <div className="flex justify-between"><span>Principal:</span> <span className="font-mono bg-white px-1 rounded border border-blue-100">principal@example.com</span></div>
              <div className="flex justify-between"><span>Password:</span> <span className="font-mono bg-white px-1 rounded border border-blue-100">password</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}