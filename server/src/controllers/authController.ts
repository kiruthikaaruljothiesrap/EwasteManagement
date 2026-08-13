import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { User } from '../models/User';
import { Vendor } from '../models/Vendor';

export const getProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    let vendorProfile = null;
    if (user.role === 'VENDOR') {
      vendorProfile = await Vendor.findOne({ userId: user._id });
    }

    res.json({
      success: true,
      data: {
        user,
        vendor: vendorProfile,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const syncUser = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { name, email, role, phone, address, businessName, acceptedCategories } = req.body;
    const firebaseUid = req.firebaseUid || req.body.firebaseUid;

    let user = await User.findOne({ firebaseUid });

    if (!user) {
      user = new User({
        firebaseUid,
        name: name || 'User',
        email,
        role: role || 'USER',
        phone,
        address,
      });
    } else {
      if (name) user.name = name;
      if (phone) user.phone = phone;
      if (role && ['USER', 'VENDOR', 'ADMIN'].includes(role)) user.role = role;
      if (address) user.address = { ...user.address, ...address };
    }

    await user.save();

    let vendor = null;
    if (user.role === 'VENDOR') {
      vendor = await Vendor.findOne({ userId: user._id });
      if (!vendor) {
        vendor = await Vendor.create({
          firebaseUid: user.firebaseUid,
          userId: user._id,
          businessName: businessName || `${user.name} Recycling`,
          ownerName: user.name,
          email: user.email,
          phone: user.phone || '9876543210',
          acceptedCategories: acceptedCategories || ['Mobile Phone', 'Laptop', 'Computer', 'Battery'],
          verificationStatus: 'VERIFIED',
        });
      }
    }

    res.json({ success: true, data: { user, vendor } });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
