import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { User } from '../models/User';

export const getLeaderboard = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { district, state } = req.query;
    let query: any = { role: 'USER', isActive: true };

    if (district) query['address.district'] = new RegExp(String(district), 'i');
    if (state) query['address.state'] = new RegExp(String(state), 'i');

    const leaderboard = await User.find(query)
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
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
