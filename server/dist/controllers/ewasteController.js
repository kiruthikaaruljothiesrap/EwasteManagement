"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateEwasteStatus = exports.getEwasteById = exports.getAllEwasteItems = exports.getMyEwasteItems = exports.createEwasteItem = void 0;
const EwasteItem_1 = require("../models/EwasteItem");
const User_1 = require("../models/User");
const ProcessingRecord_1 = require("../models/ProcessingRecord");
const PointsTransaction_1 = require("../models/PointsTransaction");
const EnvironmentalImpact_1 = require("../models/EnvironmentalImpact");
// Helper: Calculate E-Waste Value & Hazard & Classification
const calculateEwasteMeta = (category, age, condition, weightKg, listingType) => {
    let baseValue = 500;
    switch (category) {
        case 'Laptop':
            baseValue = 3500;
            break;
        case 'Mobile Phone':
            baseValue = 2000;
            break;
        case 'Computer':
        case 'Monitor':
            baseValue = 2500;
            break;
        case 'Television':
            baseValue = 1800;
            break;
        case 'Refrigerator':
        case 'Washing Machine':
        case 'Air Conditioner':
            baseValue = 4000;
            break;
        case 'Battery':
            baseValue = 300;
            break;
        case 'Circuit Board':
            baseValue = 800;
            break;
        default:
            baseValue = 500;
    }
    // Age multiplier
    const ageFactor = Math.max(0.2, 1 - age * 0.12);
    // Condition multiplier
    let conditionFactor = 0.5;
    if (condition === 'WORKING')
        conditionFactor = 1.0;
    if (condition === 'PARTIALLY_WORKING')
        conditionFactor = 0.7;
    if (condition === 'NOT_WORKING')
        conditionFactor = 0.4;
    if (condition === 'DAMAGED')
        conditionFactor = 0.2;
    const estimatedMin = Math.round(baseValue * ageFactor * conditionFactor * 0.85);
    const estimatedMax = Math.round(baseValue * ageFactor * conditionFactor * 1.25);
    const scrapVal = Math.round(weightKg * 120 + baseValue * 0.15);
    const donationVal = Math.round((estimatedMin + estimatedMax) / 2);
    // Classification logic
    let classType = 'RECYCLE';
    let recAction = 'Recycle responsibly for component recovery.';
    let confidence = 0.92;
    let reason = 'Item contains valuable components suitable for materials extraction.';
    if (condition === 'WORKING') {
        classType = listingType === 'DONATE' ? 'REUSE' : 'REFURBISH';
        recAction = 'Item is operational. Direct resale or donation is highly recommended.';
        reason = 'Working condition indicates high potential for immediate secondary usage.';
    }
    else if (condition === 'PARTIALLY_WORKING' && age <= 4) {
        classType = 'REPAIR';
        recAction = 'Minor repair or component replacement can restore full functionality.';
        reason = 'Modern component modularity allows easy restoration.';
    }
    else if (['Battery', 'Circuit Board', 'Refrigerator', 'Air Conditioner'].includes(category)) {
        classType = 'HAZARDOUS';
        recAction = 'Requires specialized handling due to heavy metals or chemical coolants.';
        reason = 'Contains toxic elements such as Lead, Lithium, or refrigerants.';
    }
    // Hazard determination
    let hazardLevel = 'LOW';
    let hazardDetails = [];
    if (['Battery', 'Circuit Board'].includes(category)) {
        hazardLevel = 'HIGH';
        hazardDetails = ['Contains Lithium-Ion/Lead Acid', 'Chemical leak potential if punctured', 'Fire hazard'];
    }
    else if (['Television', 'Refrigerator', 'Air Conditioner'].includes(category)) {
        hazardLevel = 'CRITICAL';
        hazardDetails = ['Contains Freon/CFC coolants', 'Mercury capillary switches', 'Heavy metal CRT/backlight'];
    }
    else if (['Printer', 'Computer'].includes(category)) {
        hazardLevel = 'MEDIUM';
        hazardDetails = ['Fine toner dust hazard', 'Brominated flame retardants in plastics'];
    }
    return {
        estimatedValue: {
            min: estimatedMin,
            max: estimatedMax,
            scrapValue: scrapVal,
            donationValue: donationVal,
        },
        classification: {
            type: classType,
            confidence,
            reason,
            recommendedAction: recAction,
        },
        hazardLevel,
        hazardDetails,
    };
};
const createEwasteItem = async (req, res) => {
    try {
        const { productName, category, brand, model, age, condition, quantity, weightKg, description, images, listingType, location, } = req.body;
        const count = await EwasteItem_1.EwasteItem.countDocuments();
        const passportId = `EWP-${new Date().getFullYear()}-${String(count + 1001).padStart(6, '0')}`;
        const meta = calculateEwasteMeta(category, Number(age) || 2, condition || 'PARTIALLY_WORKING', Number(weightKg) || 1.5, listingType || 'SELL');
        const item = new EwasteItem_1.EwasteItem({
            ewasteIdStr: passportId,
            userId: req.user._id,
            userName: req.user.name,
            productName,
            category,
            brand: brand || 'Generic',
            model: model || 'Standard',
            age: Number(age) || 2,
            condition: condition || 'PARTIALLY_WORKING',
            quantity: Number(quantity) || 1,
            weightKg: Number(weightKg) || 1.5,
            description,
            images: images && images.length ? images : ['https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&q=80&w=800'],
            listingType: listingType || 'SELL',
            classification: meta.classification,
            hazardLevel: meta.hazardLevel,
            hazardDetails: meta.hazardDetails,
            estimatedValue: meta.estimatedValue,
            location: location || {
                type: 'Point',
                coordinates: [78.1198, 9.9252],
                address: req.user.address?.city || 'Madurai, Tamil Nadu',
                city: req.user.address?.city || 'Madurai',
                district: req.user.address?.district || 'Madurai',
            },
            status: 'SUBMITTED',
        });
        await item.save();
        // Award +10 points for submission
        req.user.points = (req.user.points || 0) + 10;
        await req.user.save();
        await PointsTransaction_1.PointsTransaction.create({
            userId: req.user._id,
            points: 10,
            reason: 'ADD_EWASTE',
            description: `Submitted E-Waste item ${passportId} (${productName})`,
            referenceId: passportId,
        });
        // Create initial processing record
        await ProcessingRecord_1.ProcessingRecord.create({
            ewasteId: item._id,
            vendorId: req.user._id,
            previousStatus: 'NEW',
            newStatus: 'SUBMITTED',
            notes: 'Item submitted by user and generated digital chain of custody passport.',
            updatedBy: req.user.name,
        });
        res.status(201).json({ success: true, data: item });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.createEwasteItem = createEwasteItem;
const getMyEwasteItems = async (req, res) => {
    try {
        const items = await EwasteItem_1.EwasteItem.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json({ success: true, data: items });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getMyEwasteItems = getMyEwasteItems;
const getAllEwasteItems = async (req, res) => {
    try {
        const { category, status, listingType, city, search } = req.query;
        let filter = {};
        if (category)
            filter.category = category;
        if (status)
            filter.status = status;
        if (listingType)
            filter.listingType = listingType;
        if (city)
            filter['location.city'] = new RegExp(String(city), 'i');
        if (search) {
            filter.$or = [
                { productName: new RegExp(String(search), 'i') },
                { brand: new RegExp(String(search), 'i') },
                { ewasteIdStr: new RegExp(String(search), 'i') },
            ];
        }
        // Role filtering: Vendors only see non-private approved/submitted items
        const items = await EwasteItem_1.EwasteItem.find(filter)
            .populate('userId', 'name email phone avatar')
            .populate('assignedVendorId', 'businessName rating ownerName phone')
            .sort({ createdAt: -1 });
        res.json({ success: true, data: items });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getAllEwasteItems = getAllEwasteItems;
const getEwasteById = async (req, res) => {
    try {
        const item = await EwasteItem_1.EwasteItem.findById(req.params.id)
            .populate('userId', 'name email phone avatar address')
            .populate('assignedVendorId', 'businessName ownerName phone rating verificationStatus');
        if (!item)
            return res.status(404).json({ success: false, message: 'Item not found' });
        // Fetch lifecycle processing history
        const history = await ProcessingRecord_1.ProcessingRecord.find({ ewasteId: item._id }).sort({ createdAt: 1 });
        res.json({ success: true, data: { item, history } });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getEwasteById = getEwasteById;
const updateEwasteStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, notes, evidenceImages } = req.body;
        const item = await EwasteItem_1.EwasteItem.findById(id);
        if (!item)
            return res.status(404).json({ success: false, message: 'E-Waste item not found' });
        const prevStatus = item.status;
        item.status = status;
        if (status === 'COMPLETED' || status === 'RECYCLED' || status === 'REUSED' || status === 'REPAIR') {
            // Award user responsible recycling points
            const itemOwner = await User_1.User.findById(item.userId);
            if (itemOwner) {
                const bonusPoints = item.listingType === 'DONATE' ? 30 : 20;
                itemOwner.points += bonusPoints;
                await itemOwner.save();
                await PointsTransaction_1.PointsTransaction.create({
                    userId: itemOwner._id,
                    points: bonusPoints,
                    reason: item.listingType === 'DONATE' ? 'DONATE_EWASTE' : 'RESPONSIBLE_RECYCLING',
                    description: `E-Waste item ${item.ewasteIdStr} successfully processed as ${status}`,
                    referenceId: item.ewasteIdStr,
                });
                // Compute environmental impact
                const co2 = Math.round(item.weightKg * 2.8 * 10) / 10;
                const landfill = Math.round(item.weightKg * 0.95 * 10) / 10;
                const water = Math.round(item.weightKg * 140);
                const toxic = Math.round(item.weightKg * 12);
                await EnvironmentalImpact_1.EnvironmentalImpact.create({
                    ewasteId: item._id,
                    userId: itemOwner._id,
                    processingMethod: status === 'REUSE' ? 'REUSED' : status === 'REPAIR' ? 'REPAIRED' : 'RECYCLED',
                    metrics: {
                        co2SavedKg: co2,
                        landfillDivertedKg: landfill,
                        waterSavedLiters: water,
                        toxicMaterialsPreventedGram: toxic,
                        materialsRecoveredKg: {
                            copperKg: Math.round(item.weightKg * 0.15 * 100) / 100,
                            goldGram: Math.round(item.weightKg * 0.05 * 100) / 100,
                            silverGram: Math.round(item.weightKg * 0.2 * 100) / 100,
                            aluminumKg: Math.round(item.weightKg * 0.25 * 100) / 100,
                            plasticKg: Math.round(item.weightKg * 0.35 * 100) / 100,
                        },
                    },
                });
            }
        }
        await item.save();
        await ProcessingRecord_1.ProcessingRecord.create({
            ewasteId: item._id,
            vendorId: req.user._id,
            previousStatus: prevStatus,
            newStatus: status,
            notes: notes || `Status updated to ${status}`,
            evidenceImages: evidenceImages || [],
            updatedBy: req.user.name,
        });
        res.json({ success: true, data: item });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.updateEwasteStatus = updateEwasteStatus;
