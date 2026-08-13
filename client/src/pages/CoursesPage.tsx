import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { GraduationCap, Award, Clock, Sparkles, BookOpen, CheckCircle2 } from 'lucide-react';

export const CoursesPage: React.FC = () => {
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses');
        if (res.data.success) {
          setCourses(res.data.data);
        }
      } catch (err) {
        console.warn('Using fallback courses:', err);
        setCourses([
          {
            _id: 'c1',
            title: 'E-Waste Basics & Global Impact',
            description: 'Understand what electronic waste is, why it is growing 3x faster than municipal waste, and how circular economy saves our planet.',
            category: 'E-Waste Basics',
            level: 'BEGINNER',
            durationMinutes: 15,
            rewardPoints: 25,
            thumbnail: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800',
          },
          {
            _id: 'c2',
            title: 'Safe Battery Disposal & Handling',
            description: 'Learn how to store, discharge, and responsibly hand over Lithium-Ion and Lead Acid batteries.',
            category: 'Battery Safety',
            level: 'INTERMEDIATE',
            durationMinutes: 20,
            rewardPoints: 30,
            thumbnail: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=800',
          },
        ]);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/20 text-eco-400 text-xs font-bold uppercase tracking-wider">
          <GraduationCap className="w-4 h-4" /> E-Waste Awareness Academy
        </div>
        <h1 className="text-3xl font-extrabold font-display text-white">Educational Courses & Certification</h1>
        <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto">
          Complete courses, pass interactive quizzes, earn reward points, and receive official certificates.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div key={course._id} className="glass-card rounded-2xl border border-slate-800 overflow-hidden space-y-4">
            <div className="h-44 relative">
              <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-eco-400 text-[10px] font-bold uppercase border border-eco-500/30">
                {course.category}
              </span>
              <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-amber-500/20 backdrop-blur-md text-amber-400 text-[10px] font-bold border border-amber-500/40">
                +{course.rewardPoints || 25} PTS
              </span>
            </div>

            <div className="p-6 space-y-3">
              <h3 className="text-lg font-bold text-white">{course.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{course.description}</p>

              <div className="flex justify-between items-center pt-2 text-xs text-slate-400 border-t border-slate-800">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-500" /> {course.durationMinutes} mins
                </span>

                <Link
                  to={`/courses/${course._id}`}
                  className="px-4 py-2 rounded-xl gradient-bg text-slate-950 font-bold text-xs hover:scale-105 transition-all flex items-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5" /> Start Course
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
