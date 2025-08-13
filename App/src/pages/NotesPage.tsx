import React, { useState } from 'react';
import {
  Upload,
  Search,
  FileText,
  Download,
  Eye,
  Calendar,
  User,
  Plus,
  BookOpen,
} from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

export default function NotesPage() {
  const [activeTab, setActiveTab] = useState<'browse' | 'upload'>('browse');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedNoteType, setSelectedNoteType] = useState('');
  const [uploadForm, setUploadForm] = useState({
    title: '',
    courseCode: '',
    noteType: '',
    description: '',
    file: null as File | null,
  });
  const { showToast } = useToast();

  const notes = [
    {
      id: 1,
      title: 'Linear Algebra - Matrices and Vectors',
      course: 'MATH310',
      type: 'Study Guide',
      uploader: 'Sarah K.',
      uploadDate: '2024-01-15',
      downloads: 47,
      fileType: 'PDF',
      description:
        'Comprehensive study guide covering matrices, vector spaces, and linear transformations.',
    },
    {
      id: 2,
      title: 'Database Design Principles',
      course: 'COMP500',
      type: 'Lecture Notes',
      uploader: 'Mike R.',
      uploadDate: '2024-01-14',
      downloads: 32,
      fileType: 'PDF',
      description: 'Detailed notes from Week 5 lectures on normalization and ER diagrams.',
    },
    {
      id: 3,
      title: 'Physics Lab Report Template',
      course: 'PHYS200',
      type: 'Template',
      uploader: 'Emma L.',
      uploadDate: '2024-01-13',
      downloads: 28,
      fileType: 'DOCX',
      description: 'Professional lab report template with proper formatting and sections.',
    },
  ];

  const courses = ['All Courses', 'MATH310', 'COMP500', 'PHYS200', 'CHEM150', 'ENGL120'];
  const noteTypes = [
    'All Types',
    'Lecture Notes',
    'Study Guide',
    'Template',
    'Past Papers',
    'Assignments',
  ];

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse =
      !selectedCourse || selectedCourse === 'All Courses' || note.course === selectedCourse;
    const matchesType =
      !selectedNoteType || selectedNoteType === 'All Types' || note.type === selectedNoteType;
    return matchesSearch && matchesCourse && matchesType;
  });

  const handleUploadFormChange = (field: string, value: string | File | null) => {
    setUploadForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    handleUploadFormChange('file', file);
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.title || !uploadForm.courseCode || !uploadForm.noteType) {
      showToast('error', 'Please fill in all required fields');
      return;
    }
    if (!uploadForm.file) {
      showToast('error', 'Please select a file to upload');
      return;
    }
    showToast('success', 'Notes uploaded successfully!');
    setUploadForm({ title: '', courseCode: '', noteType: '', description: '', file: null });
    setActiveTab('browse');
  };

  const handleDownload = (noteId: number, title: string) => {
    showToast('success', `Downloading "${title}"...`);
  };

  const handlePreview = (noteId: number, title: string) => {
    showToast('info', `Opening preview for "${title}"`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-4xl font-bold text-transparent">
            Course Notes
          </h1>
          <p className="text-xl text-gray-600">
            Share and discover study materials from your fellow students
          </p>
        </div>

        <div className="mb-8">
          <div className="rounded-2xl border border-white/20 bg-white/80 p-2 shadow-lg backdrop-blur-sm">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('browse')}
                className={`flex flex-1 items-center justify-center space-x-2 rounded-xl px-6 py-4 text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'browse'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>Browse Notes</span>
              </button>
              <button
                onClick={() => setActiveTab('upload')}
                className={`flex flex-1 items-center justify-center space-x-2 rounded-xl px-6 py-4 text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'upload'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Plus className="h-4 w-4" />
                <span>Upload Notes</span>
              </button>
            </nav>
          </div>
        </div>

        {activeTab === 'browse' ? (
          <div>
            <div className="mb-8 rounded-2xl border border-white/20 bg-white/80 p-6 shadow-lg backdrop-blur-sm">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search notes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-blue-500"
                >
                  {courses.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedNoteType}
                  onChange={(e) => setSelectedNoteType(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-blue-500"
                >
                  {noteTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredNotes.map((note) => (
                <div
                  key={note.id}
                  className="rounded-2xl border border-white/20 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <div className="p-6">
                    <div className="mb-3 flex items-start justify-between">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-5 w-5 text-blue-600" />
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                          {note.course}
                        </span>
                      </div>
                      <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-500">
                        {note.fileType}
                      </span>
                    </div>

                    <h3 className="mb-2 line-clamp-2 text-lg font-bold text-gray-900">
                      {note.title}
                    </h3>
                    <p className="mb-4 line-clamp-2 text-sm text-gray-600">{note.description}</p>

                    <div className="mb-4 flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{note.uploader}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(note.uploadDate).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        <Download className="mr-1 inline h-4 w-4" />
                        {note.downloads} downloads
                      </span>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handlePreview(note.id, note.title)}
                          className="rounded-xl p-2 text-gray-400 transition-all duration-300 hover:scale-110 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDownload(note.id, note.title)}
                          className="rounded-xl p-2 text-gray-400 transition-all duration-300 hover:scale-110 hover:bg-emerald-50 hover:text-emerald-600"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Upload Form...
          <></>
        )}
      </div>
    </div>
  );
}
