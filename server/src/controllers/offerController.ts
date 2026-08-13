import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { Offer } from '../models/Offer';
import { Vendor } from '../models/Vendor';
import { EwasteItem } from '../models/EwasteItem';
import { Notification } from '../models/Notification';
import { Transaction } from '../models/Transaction';

export const createOffer = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { ewasteId, offeredAmount, message } = req.body;

    const vendor = await Vendor.findOne({ userId: req.user._id });
    if (!vendor) return res.status(403).json({ success: false, message: 'Only verified vendors can place offers' });

    const ewaste = await EwasteItem.findById(ewasteId);
    if (!ewaste) return res.status(404).json({ success: false, message: 'E-Waste item not found' });

    const offer = new Offer({
      ewasteId,
      userId: ewaste.userId,
      vendorId: vendor._id,
      vendorName: vendor.businessName,
      offeredAmount,
      message,
    });

    await offer.save();

    // Send notification to item owner
    await Notification.create({
      recipientId: ewaste.userId,
      type: 'OFFER_RECEIVED',
      title: 'New Offer Received! 💰',
      message: `${vendor.businessName} offered ₹${offeredAmount} for your ${ewaste.productName}`,
      referenceId: offer._id.toString(),
    });

    res.status(201).json({ success: true, data: offer });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getOffersForEwaste = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { ewasteId } = req.params;
    const offers = await Offer.find({ ewasteId }).populate('vendorId', 'businessName rating ownerName phone');
    res.json({ success: true, data: offers });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const respondToOffer = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { action } = req.body; // ACCEPTED or REJECTED

    const offer = await Offer.findById(id).populate('ewasteId');
    if (!offer) return res.status(404).json({ success: false, message: 'Offer not found' });

    offer.status = action;
    await offer.save();

    if (action === 'ACCEPTED' && offer.ewasteId) {
      const ewaste = await EwasteItem.findById(offer.ewasteId._id);
      if (ewaste) {
        ewaste.status = 'MATCHED';
        ewaste.assignedVendorId = offer.vendorId;
        ewaste.assignedVendorName = offer.vendorName;
        ewaste.acceptedOfferAmount = offer.offeredAmount;
        await ewaste.save();

        // Create transaction record
        await Transaction.create({
          ewasteId: ewaste._id,
          userId: ewaste.userId,
          vendorId: offer.vendorId,
          amount: offer.offeredAmount,
          transactionType: ewaste.listingType === 'DONATE' ? 'DONATION' : 'SALE',
          status: 'COMPLETED',
        });
      }
    }

    res.json({ success: true, data: offer });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
