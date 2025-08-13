import React, { useState } from 'react';
import {
  Star,
  Search,
  User,
  Calendar,
  ThumbsUp,
  MessageCircle,
  Plus,
  BookOpen,
} from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

export default function ReviewsPage() {
  const [activeTab, setActiveTab] = useState<'browse' | 'write'>('browse');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [reviewForm, setReviewForm] = useState({
    type: '',
    name: '',
    courseCode: '',
    rating: 0,
    review: '',
    tags: '',
    anonymous: false,
  });
  const { showToast } = useToast();

  const reviews = [
    {
      id: 1,
      type: 'lecturer',
      name: 'Dr. Sarah Johnson',
      course: 'COMP500 - Database Systems',
      rating: 4.5,
      reviewText:
        'Excellent lecturer with clear explanations. Makes complex database concepts easy to understand. Always available for help during office hours.',
      reviewer: 'Anonymous',
      date: '2024-01-15',
      helpful: 23,
      replies: 5,
      tags: ['Clear Explanations', 'Helpful', 'Available'],
    },
    {
      id: 2,
      type: 'course',
      name: 'Linear Algebra',
      course: 'MATH310',
      rating: 4.0,
      reviewText:
        'Challenging but rewarding course. The assignments really help solidify the concepts. Heavy workload but worth it for the learning.',
      reviewer: 'Mike R.',
      date: '2024-01-14',
      helpful: 18,
      replies: 3,
      tags: ['Challenging', 'Good Assignments', 'Heavy Workload'],
    },
    {
      id: 3,
      type: 'lecturer',
      name: 'Prof. David Chen',
      course: 'PHYS200 - Mechanics',
      rating: 3.5,
      reviewText:
        'Knowledgeable but lectures can be hard to follow. Recommend reading the textbook before class. Fair grading.',
      reviewer: 'Anonymous',
      date: '2024-01-13',
      helpful: 12,
      replies: 2,
      tags: ['Knowledgeable', 'Hard to Follow', 'Fair Grading'],
    },
  ];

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

  const renderInteractiveStars = (rating: number, onRatingChange: (rating: number) => void) => {
    return Array.from({ length: 5 }, (_, i) => (
      <button
        key={i}
        type="button"
        onClick={() => onRatingChange(i + 1)}
        className={`h-8 w-8 transition-all duration-200 hover:scale-110 ${
          i < rating ? 'fill-current text-yellow-400' : 'text-gray-300 hover:text-yellow-300'
        }`}
      >
        <Star className="h-full w-full" />
      </button>
    ));
  };

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || review.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const handleReviewFormChange = (field: string, value: string | number | boolean) => {
    setReviewForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !reviewForm.type ||
      !reviewForm.name ||
      !reviewForm.courseCode ||
      !reviewForm.rating ||
      !reviewForm.review
    ) {
      showToast('error', 'Please fill in all required fields');
      return;
    }
    showToast('success', 'Review submitted successfully!');
    setReviewForm({
      type: '',
      name: '',
      courseCode: '',
      rating: 0,
      review: '',
      tags: '',
      anonymous: false,
    });
    setActiveTab('browse');
  };

  const handleHelpful = (reviewId: number) => {
    showToast('success', 'Marked as helpful!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-amber-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-4xl font-bold text-transparent">
            Lecturer & Course Reviews
          </h1>
          <p className="text-xl text-gray-600">
            Share your experiences and help other students make informed decisions
          </p>
        </div>

        <div className="mb-8">
          <div className="rounded-2xl border border-white/20 bg-white/80 p-2 shadow-lg backdrop-blur-sm">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('browse')}
                className={`flex flex-1 items-center justify-center space-x-2 rounded-xl px-6 py-4 text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'browse'
                    ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>Browse Reviews</span>
              </button>
              <button
                onClick={() => setActiveTab('write')}
                className={`flex flex-1 items-center justify-center space-x-2 rounded-xl px-6 py-4 text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'write'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Plus className="h-4 w-4" />
                <span>Write Review</span>
              </button>
            </nav>
          </div>
        </div>

        {/* CONTENT OMITTED FOR BREVITY */}
        {/* PLACE YOUR BROWSE + WRITE UI HERE AS YOU ALREADY DID */}
      </div>
    </div>
  );
}
