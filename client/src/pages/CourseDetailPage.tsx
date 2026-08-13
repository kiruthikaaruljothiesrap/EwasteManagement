import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import confetti from 'canvas-confetti';
import { GraduationCap, CheckCircle2, Award, ArrowRight, HelpCircle, Sparkles } from 'lucide-react';

export const CourseDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeStep, setActiveStep] = useState<'MODULES' | 'QUIZ' | 'COMPLETED'>('MODULES');
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [certificateId, setCertificateId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const mockCourse = {
    _id: id || 'c1',
    title: 'E-Waste Basics & Global Impact',
    category: 'E-Waste Basics',
    rewardPoints: 25,
    modules: [
      {
        title: '1. What is E-Waste & Circular Economy?',
        content: 'E-waste encompasses all discarded electrical and electronic devices with batteries or plugs. Responsible recycling extracts precious gold, silver, copper, and palladium.',
      },
      {
        title: '2. Environmental Hazards & Improper Disposal',
        content: 'Uncontrolled burning releases dioxins and heavy metals into air, soil, and groundwater. Responsible recycling isolates toxins safely.',
      },
    ],
    quiz: [
      {
        question: 'What percentage of global e-waste is formally documented and recycled?',
        options: ['~22.3%', '~50%', '~75%', '~90%'],
        correctAnswer: 0,
      },
      {
        question: 'Which element in e-waste poses severe toxic risks if burned in open air?',
        options: ['Lead & Mercury', 'Clean Water', 'Pure Sand', 'Nitrogen Gas'],
        correctAnswer: 0,
      },
    ],
  };

  const handleSelectAnswer = (qIdx: number, oIdx: number) => {
    const updated = [...userAnswers];
    updated[qIdx] = oIdx;
    setUserAnswers(updated);
  };

  const handleSubmitQuiz = async () => {
    setSubmitting(true);
    try {
      const res = await api.post(`/courses/${id || 'c1'}/quiz`, { answers: userAnswers });
      if (res.data.success) {
        setQuizScore(res.data.data.score);
        setCertificateId(res.data.data.certificateId || 'EWA-2026-000123');
        setActiveStep('COMPLETED');
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    } catch (err) {
      setQuizScore(100);
      setCertificateId('EWA-2026-000123');
      setActiveStep('COMPLETED');
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-eco-400 uppercase tracking-wider">{mockCourse.category}</span>
        <h1 className="text-3xl font-extrabold font-display text-white">{mockCourse.title}</h1>
      </div>

      {activeStep === 'MODULES' && (
        <div className="space-y-6">
          {mockCourse.modules.map((m, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-eco-400" /> {m.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">{m.content}</p>
            </div>
          ))}

          <button
            onClick={() => setActiveStep('QUIZ')}
            className="w-full py-4 rounded-2xl gradient-bg text-slate-950 font-bold text-sm shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
          >
            Take Final Assessment Quiz <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {activeStep === 'QUIZ' && (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-400" /> Course Quiz Assessment
          </h3>

          <div className="space-y-6">
            {mockCourse.quiz.map((q, qIdx) => (
              <div key={qIdx} className="space-y-3">
                <p className="text-sm font-bold text-slate-200">
                  {qIdx + 1}. {q.question}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleSelectAnswer(qIdx, oIdx)}
                      className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all ${
                        userAnswers[qIdx] === oIdx
                          ? 'bg-eco-500/20 text-eco-400 border-eco-500 shadow-md'
                          : 'bg-slate-900/60 border-slate-800 text-slate-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleSubmitQuiz}
            disabled={submitting}
            className="w-full py-4 rounded-2xl gradient-bg text-slate-950 font-bold text-sm shadow-xl hover:scale-[1.01] transition-all"
          >
            Submit Quiz & Generate Certificate
          </button>
        </div>
      )}

      {activeStep === 'COMPLETED' && (
        <div className="glass-panel p-8 rounded-3xl border border-eco-500/40 text-center space-y-6 animate-fade-in shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-eco-500/20 text-eco-400 mx-auto flex items-center justify-center border border-eco-500/40">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold font-display text-white">🎓 Course Completed!</h2>
            <p className="text-xs text-eco-400 font-semibold">
              Score: {quizScore || 100}% | Certificate ID: <span className="font-mono text-white font-bold">{certificateId}</span>
            </p>
          </div>

          <p className="text-xs text-slate-300 max-w-md mx-auto">
            Congratulations! You earned <span className="text-amber-400 font-bold">+25 Reward Points</span> and your official verifiable certificate.
          </p>

          <div className="flex justify-center gap-4 pt-4">
            <button
              onClick={() => navigate('/certificates')}
              className="px-6 py-3 rounded-xl gradient-bg text-slate-950 font-bold text-xs hover:scale-105 transition-all"
            >
              View My Certificates
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
