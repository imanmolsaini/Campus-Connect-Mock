import React, { useState } from 'react';
import { Search, BookOpen, Users, Calendar, Star } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { Link } from 'react-router-dom';

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState('');
  const { showToast } = useToast();

  const courses = [
    {
      id: 1,
      code: 'COMP500',
      name: 'Database Systems',
      faculty: 'Design & Creative Technologies',
      semester: 'Semester 1, 2024',
      credits: 15,
      lecturer: 'Dr. Sarah Johnson',
      students: 87,
      rating: 4.5,
      description: 'Comprehensive introduction to database design, implementation, and management.',
      prerequisites: ['COMP200', 'MATH150'],
      notes: 23,
      reviews: 18,
    },
    {
      id: 2,
      code: 'MATH310',
      name: 'Linear Algebra',
      faculty: 'Engineering, Computer & Mathematical Sciences',
      semester: 'Semester 1, 2024',
      credits: 15,
      lecturer: 'Prof. Michael Chen',
      students: 124,
      rating: 4.2,
      description: 'Vector spaces, linear transformations, matrices, eigenvalues and eigenvectors.',
      prerequisites: ['MATH200'],
      notes: 45,
      reviews: 31,
    },
    {
      id: 3,
      code: 'PHYS200',
      name: 'Mechanics & Thermodynamics',
      faculty: 'Engineering, Computer & Mathematical Sciences',
      semester: 'Semester 2, 2024',
      credits: 15,
      lecturer: 'Dr. Emma Wilson',
      students: 95,
      rating: 3.8,
      description: 'Classical mechanics, waves, and thermodynamics.',
      prerequisites: ['PHYS100', 'MATH150'],
      notes: 32,
      reviews: 22,
    },
    {
      id: 4,
      code: 'CHEM150',
      name: 'General Chemistry',
      faculty: 'Health & Environmental Sciences',
      semester: 'Semester 1, 2024',
      credits: 15,
      lecturer: 'Dr. James Lee',
      students: 156,
      rating: 4.0,
      description: 'Atomic structure, bonding, reactions, and stoichiometry.',
      prerequisites: [],
      notes: 28,
      reviews: 25,
    },
  ];

  const faculties = [
    'All Faculties',
    'Design & Creative Technologies',
    'Engineering, Computer & Mathematical Sciences',
    'Health & Environmental Sciences',
    'Business, Economics & Law',
    'Culture & Society',
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.lecturer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFaculty =
      !selectedFaculty || selectedFaculty === 'All Faculties' || course.faculty === selectedFaculty;
    return matchesSearch && matchesFaculty;
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'fill-current text-yellow-400'
            : i < rating
              ? 'fill-current text-yellow-400 opacity-50'
              : 'text-gray-300'
        }`}
      />
    ));
  };

  const handleViewNotes = (courseCode: string) => {
    showToast('success', `Viewing notes for ${courseCode}`);
  };

  const handleViewReviews = (courseCode: string) => {
    showToast('success', `Viewing reviews for ${courseCode}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-4xl font-bold text-transparent">
            Course Directory
          </h1>
          <p className="text-xl text-gray-600">
            Explore courses, access notes, and connect with fellow students
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-white/20 bg-white/80 p-6 shadow-lg backdrop-blur-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
              <input
                type="text"
                placeholder="Search courses, lecturers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <select
              value={selectedFaculty}
              onChange={(e) => setSelectedFaculty(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-teal-500"
            >
              {faculties.map((faculty) => (
                <option key={faculty} value={faculty}>
                  {faculty}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="rounded-2xl border border-white/20 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="p-8">
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <div className="mb-2 flex items-center space-x-2">
                      <span className="text-xl font-bold text-teal-600">{course.code}</span>
                      <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-600">
                        {course.credits} Credits
                      </span>
                    </div>
                    <h3 className="mb-1 text-2xl font-bold text-gray-900">{course.name}</h3>
                    <p className="text-sm text-gray-600">{course.faculty}</p>
                  </div>
                  <div className="text-right">
                    <div className="mb-1 flex items-center space-x-1">
                      {renderStars(course.rating)}
                    </div>
                    <span className="text-sm font-medium text-gray-600">{course.rating}/5</span>
                  </div>
                </div>

                <p className="mb-6 line-clamp-2 leading-relaxed text-gray-700">
                  {course.description}
                </p>

                <div className="mb-4 grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>{course.students} students</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{course.semester}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <BookOpen className="h-4 w-4" />
                    <span>{course.notes} notes</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Star className="h-4 w-4" />
                    <span>{course.reviews} reviews</span>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="mb-1 text-sm text-gray-600">
                    <span className="font-medium">Lecturer:</span> {course.lecturer}
                  </p>
                  {course.prerequisites.length > 0 && (
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Prerequisites:</span>{' '}
                      {course.prerequisites.join(', ')}
                    </p>
                  )}
                </div>

                <div className="flex space-x-4">
                  <Link
                    to="/notes"
                    onClick={() => handleViewNotes(course.code)}
                    className="flex flex-1 items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-4 py-3 text-center font-semibold text-white shadow-lg transition-all duration-300 hover:from-teal-700 hover:to-emerald-700 hover:shadow-xl"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>View Notes</span>
                  </Link>
                  <Link
                    to="/reviews"
                    onClick={() => handleViewReviews(course.code)}
                    className="flex flex-1 items-center justify-center space-x-2 rounded-xl border-2 border-teal-600 px-4 py-3 text-center font-semibold text-teal-600 transition-all duration-300 hover:bg-teal-50"
                  >
                    <Star className="h-4 w-4" />
                    <span>Read Reviews</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="py-16 text-center">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-gray-100">
              <BookOpen className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="mb-2 text-2xl font-bold text-gray-900">No courses found</h3>
            <p className="text-lg text-gray-600">
              Try adjusting your search criteria or browse all courses.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
