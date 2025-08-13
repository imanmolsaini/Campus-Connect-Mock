import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, FileText, Star, Users, TrendingUp, Clock, Award, ArrowRight, Sparkles } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  const quickActions = [
    {
      name: 'Upload Notes',
      description: 'Share your study materials',
      icon: FileText,
      path: '/notes',
      color: 'from-blue-600 to-indigo-600',
      bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50',
      hoverColor: 'hover:from-blue-700 hover:to-indigo-700',
    },
    {
      name: 'Browse Courses',
      description: 'Explore course materials',
      icon: BookOpen,
      path: '/courses',
      color: 'from-emerald-600 to-teal-600',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-teal-50',
      hoverColor: 'hover:from-emerald-700 hover:to-teal-700',
    },
    {
      name: 'Write Reviews',
      description: 'Review lecturers & courses',
      icon: Star,
      path: '/reviews',
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-gradient-to-br from-amber-50 to-orange-50',
      hoverColor: 'hover:from-amber-600 hover:to-orange-600',
    },
  ];

  const stats = [
    { name: 'Notes Shared', value: '247', icon: FileText, change: '+12%', color: 'text-blue-600' },
    { name: 'Active Courses', value: '8', icon: BookOpen, change: '+2', color: 'text-emerald-600' },
    { name: 'Reviews Written', value: '15', icon: Star, change: '+5', color: 'text-amber-600' },
    { name: 'Study Hours', value: '142', icon: Clock, change: '+8%', color: 'text-purple-600' },
  ];

  const recentActivity = [
    { action: 'Uploaded notes for COMP500', time: '2 hours ago', type: 'upload' },
    { action: 'Reviewed Dr. Smith (MATH310)', time: '1 day ago', type: 'review' },
    { action: 'Downloaded PHYS200 study guide', time: '2 days ago', type: 'download' },
    { action: 'Joined Software Engineering course', time: '1 week ago', type: 'join' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Header */}
      <div className="mb-12 text-center">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
          <Sparkles className="w-8 h-8 text-blue-600" />
          <h1 className="text-4xl font-bold">
          Welcome back, {user?.user_metadata?.full_name?.split(' ')[0] || 'Student'}! 👋
          </h1>
        </div>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Ready to collaborate and share knowledge with your AUT community?
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-sm text-emerald-600 font-semibold">{stat.change}</p>
                </div>
                <div className={`w-14 h-14 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center shadow-inner`}>
                  <Icon className={`w-7 h-7 ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Quick Actions */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-white/20">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Quick Actions</span>
          </h2>
          <div className="space-y-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.name}
                  to={action.path}
                  className="flex items-center justify-between p-6 rounded-2xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 transition-all duration-300 group border border-gray-100 hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-14 h-14 ${action.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-sm`}>
                      <Icon className={`w-7 h-7 bg-gradient-to-r ${action.color} bg-clip-text text-transparent`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                        {action.name}
                      </h3>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </div>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-5 h-5 text-blue-600" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-white/20">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Recent Activity</span>
          </h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-emerald-50 transition-all duration-300 border border-gray-100 hover:border-emerald-200">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                  {activity.type === 'upload' && <FileText className="w-4 h-4 text-white" />}
                  {activity.type === 'review' && <Star className="w-4 h-4 text-white" />}
                  {activity.type === 'download' && <BookOpen className="w-4 h-4 text-white" />}
                  {activity.type === 'join' && <Users className="w-4 h-4 text-white" />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-gray-200">
            <button className="text-sm text-emerald-600 hover:text-emerald-700 font-semibold transition-colors flex items-center space-x-1">
              <span>View all activity</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Achievement Banner */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 rounded-2xl p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Knowledge Sharer 🏆</h3>
              <p className="text-purple-100 text-lg">
                You've helped 50+ students with your shared notes. Keep up the great work!
              </p>
            </div>
          </div>
          <div className="hidden md:block">
            <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 backdrop-blur-sm border border-white border-opacity-20">
              View all activity →
            </button>
          </div>
        </div>
      </div>

      </div>
    </div>
  );
}