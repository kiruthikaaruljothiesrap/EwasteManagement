"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLeaderboard = void 0;
const User_1 = require("../models/User");
const getLeaderboard = async (req, res) => {
    try {
        const { district, state } = req.query;
        let query = { role: 'USER', isActive: true };
        if (district)
            query['address.district'] = new RegExp(String(district), 'i');
        if (state)
            query['address.state'] = new RegExp(String(state), 'i');
        const leaderboard = await User_1.User.find(query)
            .select('name points avatar address createdAt')
            .sort({ points: -1 })
            .limit(50);
        const formatted = leaderboard.map((u, idx) => ({
            rank: idx + 1,
            id: u._id,
            name: u.name,
            points: u.points || 0,
            avatar: u.avatar,
            city: u.address?.city || 'Madurai',
            district: u.address?.district || 'Madurai',
        }));
        res.json({ success: true, data: formatted });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getLeaderboard = getLeaderboard;
