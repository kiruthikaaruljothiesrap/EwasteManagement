import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { Transaction } from '../models/Transaction';
import { Vendor } from '../models/Vendor';

export const getMyTransactions = async (req: AuthenticatedRequest, res: Response) => {
  try {
    let filter: any = {};
    if (req.user.role === 'USER') {
      filter.userId = req.user._id;
    } else if (req.user.role === 'VENDOR') {
      const vendor = await Vendor.findOne({ userId: req.user._id });
      if (vendor) filter.vendorId = vendor._id;
    }

    const txs = await Transaction.find(filter)
      .populate('ewasteId', 'productName category ewasteIdStr listingType')
      .populate('userId', 'name email')
      .populate('vendorId', 'businessName ownerName')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: txs });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
