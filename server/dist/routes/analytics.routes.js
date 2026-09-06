"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const analyticsController_1 = require("../controllers/analyticsController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.get('/admin', auth_1.verifyAuth, (0, auth_1.requireRole)(['ADMIN']), analyticsController_1.getAdminAnalytics);
router.get('/vendor', auth_1.verifyAuth, (0, auth_1.requireRole)(['VENDOR']), analyticsController_1.getVendorAnalytics);
exports.default = router;
