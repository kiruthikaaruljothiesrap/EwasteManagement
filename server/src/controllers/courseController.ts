import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { Course } from '../models/Course';
import { CourseProgress } from '../models/CourseProgress';
import { Certificate } from '../models/Certificate';
import { PointsTransaction } from '../models/PointsTransaction';

export const getCourses = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const courses = await Course.find({ isPublished: true }).sort({ createdAt: -1 });
    res.json({ success: true, data: courses });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getCourseById = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });

    let progress = null;
    if (req.user) {
      progress = await CourseProgress.findOne({ userId: req.user._id, courseId: course._id });
    }

    res.json({ success: true, data: { course, progress } });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createCourseAdmin = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json({ success: true, data: course });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const submitCourseQuiz = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { courseId } = req.params;
    const { answers } = req.body; // array of answer indices

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });

    let score = 0;
    course.quiz.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) {
        score += 1;
      }
    });

    const passPercentage = (score / course.quiz.length) * 100;
    const isPassed = passPercentage >= 60;

    let progress = await CourseProgress.findOne({ userId: req.user._id, courseId: course._id });
    if (!progress) {
      progress = new CourseProgress({
        userId: req.user._id,
        courseId: course._id,
        completedModules: course.modules.map((_, i) => i),
      });
    }

    progress.quizScore = Math.round(passPercentage);

    if (isPassed && !progress.isCompleted) {
      progress.isCompleted = true;
      progress.completedAt = new Date();

      // Generate Certificate ID
      const certCount = await Certificate.countDocuments();
      const certId = `EWA-${new Date().getFullYear()}-${String(certCount + 101).padStart(6, '0')}`;

      const certificate = await Certificate.create({
        certificateId: certId,
        userId: req.user._id,
        userName: req.user.name,
        courseId: course._id,
        courseTitle: course.title,
        verificationUrl: `/verify-certificate/${certId}`,
      });

      progress.certificateId = certId;

      // Award Points
      req.user.points = (req.user.points || 0) + (course.rewardPoints || 25);
      await req.user.save();

      await PointsTransaction.create({
        userId: req.user._id,
        points: course.rewardPoints || 25,
        reason: 'COMPLETE_COURSE',
        description: `Completed awareness course "${course.title}" with score ${Math.round(passPercentage)}%`,
        referenceId: certId,
      });
    }

    await progress.save();

    res.json({
      success: true,
      data: {
        score: Math.round(passPercentage),
        isPassed,
        certificateId: progress.certificateId,
        progress,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getMyCertificates = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const certs = await Certificate.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: certs });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const verifyCertificate = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { certId } = req.params;
    const cert = await Certificate.findOne({ certificateId: certId }).populate('userId', 'name email');
    if (!cert) return res.status(404).json({ success: false, message: 'Certificate not found or invalid ID' });

    res.json({ success: true, data: cert });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
