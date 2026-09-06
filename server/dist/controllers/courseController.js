"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyCertificate = exports.getMyCertificates = exports.submitCourseQuiz = exports.createCourseAdmin = exports.getCourseById = exports.getCourses = void 0;
const Course_1 = require("../models/Course");
const CourseProgress_1 = require("../models/CourseProgress");
const Certificate_1 = require("../models/Certificate");
const PointsTransaction_1 = require("../models/PointsTransaction");
const getCourses = async (req, res) => {
    try {
        const courses = await Course_1.Course.find({ isPublished: true }).sort({ createdAt: -1 });
        res.json({ success: true, data: courses });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getCourses = getCourses;
const getCourseById = async (req, res) => {
    try {
        const course = await Course_1.Course.findById(req.params.id);
        if (!course)
            return res.status(404).json({ success: false, message: 'Course not found' });
        let progress = null;
        if (req.user) {
            progress = await CourseProgress_1.CourseProgress.findOne({ userId: req.user._id, courseId: course._id });
        }
        res.json({ success: true, data: { course, progress } });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getCourseById = getCourseById;
const createCourseAdmin = async (req, res) => {
    try {
        const course = new Course_1.Course(req.body);
        await course.save();
        res.status(201).json({ success: true, data: course });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.createCourseAdmin = createCourseAdmin;
const submitCourseQuiz = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { answers } = req.body; // array of answer indices
        const course = await Course_1.Course.findById(courseId);
        if (!course)
            return res.status(404).json({ success: false, message: 'Course not found' });
        let score = 0;
        course.quiz.forEach((q, idx) => {
            if (answers[idx] === q.correctAnswer) {
                score += 1;
            }
        });
        const passPercentage = (score / course.quiz.length) * 100;
        const isPassed = passPercentage >= 60;
        let progress = await CourseProgress_1.CourseProgress.findOne({ userId: req.user._id, courseId: course._id });
        if (!progress) {
            progress = new CourseProgress_1.CourseProgress({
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
            const certCount = await Certificate_1.Certificate.countDocuments();
            const certId = `EWA-${new Date().getFullYear()}-${String(certCount + 101).padStart(6, '0')}`;
            const certificate = await Certificate_1.Certificate.create({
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
            await PointsTransaction_1.PointsTransaction.create({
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
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.submitCourseQuiz = submitCourseQuiz;
const getMyCertificates = async (req, res) => {
    try {
        const certs = await Certificate_1.Certificate.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json({ success: true, data: certs });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getMyCertificates = getMyCertificates;
const verifyCertificate = async (req, res) => {
    try {
        const { certId } = req.params;
        const cert = await Certificate_1.Certificate.findOne({ certificateId: certId }).populate('userId', 'name email');
        if (!cert)
            return res.status(404).json({ success: false, message: 'Certificate not found or invalid ID' });
        res.json({ success: true, data: cert });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.verifyCertificate = verifyCertificate;
