import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { Vendor } from '../models/Vendor';
import { User } from '../models/User';
import { EwasteItem } from '../models/EwasteItem';

export const getNearbyVendors = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { city, category, lat, lng } = req.query;
    let query: any = { verificationStatus: 'VERIFIED' };

    if (city) query['serviceArea.city'] = new RegExp(String(city), 'i');
    if (category) query.acceptedCategories = category;

    let vendors = await Vendor.find(query).populate('userId', 'name email avatar phone');

    res.json({ success: true, data: vendors });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getAllVendorsAdmin = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const vendors = await Vendor.find().populate('userId', 'name email phone avatar createdAt').sort({ createdAt: -1 });
    res.json({ success: true, data: vendors });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateVendorVerification = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const vendor = await Vendor.findById(id);
    if (!vendor) return res.status(404).json({ success: false, message: 'Vendor not found' });

    vendor.verificationStatus = status;
    await vendor.save();

    res.json({ success: true, data: vendor });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateVendorProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    let vendor = await Vendor.findOne({ userId: req.user._id });
    if (!vendor) return res.status(404).json({ success: false, message: 'Vendor profile not found' });

    const { businessName, ownerName, phone, businessAddress, serviceArea, acceptedCategories } = req.body;

    if (businessName) vendor.businessName = businessName;
    if (ownerName) vendor.ownerName = ownerName;
    if (phone) vendor.phone = phone;
    if (businessAddress) vendor.businessAddress = { ...vendor.businessAddress, ...businessAddress };
    if (serviceArea) vendor.serviceArea = { ...vendor.serviceArea, ...serviceArea };
    if (acceptedCategories) vendor.acceptedCategories = acceptedCategories;

    await vendor.save();
    res.json({ success: true, data: vendor });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
