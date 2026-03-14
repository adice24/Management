const Intern = require('../models/Intern');

// @desc    Get all interns
exports.getInterns = async (req, res, next) => {
  try {
    let query;
    const reqQuery = { ...req.query };
    const removeFields = ['select', 'sort', 'page', 'limit'];
    removeFields.forEach(param => delete reqQuery[param]);

    let queryStr = JSON.stringify(reqQuery);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);
    
    query = Intern.find(JSON.parse(queryStr));

    if (req.query.select) {
      const fields = req.query.select.split(',').join(' ');
      query = query.select(fields);
    }

    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const total = await Intern.countDocuments(JSON.parse(queryStr));

    query = query.skip(startIndex).limit(limit);

    const interns = await query;

    res.status(200).json({
      success: true,
      count: interns.length,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit)
      },
      data: interns
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single intern
exports.getIntern = async (req, res, next) => {
  try {
    const intern = await Intern.findById(req.params.id);
    if (!intern) return res.status(404).json({ success: false, message: 'Intern not found' });
    res.status(200).json({ success: true, data: intern });
  } catch (err) {
    next(err);
  }
};

// @desc    Create intern
exports.createIntern = async (req, res, next) => {
  try {
    const intern = await Intern.create(req.body);
    res.status(201).json({ success: true, data: intern });
  } catch (err) {
    next(err);
  }
};

// @desc    Update intern
exports.updateIntern = async (req, res, next) => {
  try {
    const intern = await Intern.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!intern) return res.status(404).json({ success: false, message: 'Intern not found' });
    res.status(200).json({ success: true, data: intern });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete intern
exports.deleteIntern = async (req, res, next) => {
  try {
    const intern = await Intern.findByIdAndDelete(req.params.id);
    if (!intern) return res.status(404).json({ success: false, message: 'Intern not found' });
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    next(err);
  }
};

// @desc    Get analytics
exports.getAnalytics = async (req, res, next) => {
  try {
    const totalInterns = await Intern.countDocuments();
    const activeInterns = await Intern.countDocuments({ status: 'Active' });
    const completedInterns = await Intern.countDocuments({ status: 'Completed' });
    const terminatedInterns = await Intern.countDocuments({ status: 'Terminated' });

    const stats = await Intern.aggregate([
      {
        $group: {
          _id: null,
          avgPerformance: { $avg: '$performanceScore' },
          avgTaskRate: { 
            $avg: { 
              $cond: [ { $eq: ['$tasksAssigned', 0] }, 0, { $divide: ['$tasksCompleted', '$tasksAssigned'] } ] 
            } 
          }
        }
      }
    ]);

    const topPerformers = await Intern.find().sort('-performanceScore').limit(5).select('name performanceScore department');
    const worstPerformers = await Intern.find().sort('performanceScore').limit(5).select('name performanceScore department');

    const departmentBreakdown = await Intern.aggregate([
      {
        $group: {
          _id: '$department',
          count: { $sum: 1 },
          avgScore: { $avg: '$performanceScore' }
        }
      }
    ]);

    const monthlyJoins = await Intern.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m", date: "$startDate" } },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } },
      { $limit: 12 }
    ]);

    const recentInterns = await Intern.find().sort('-createdAt').limit(5);

    res.status(200).json({
      success: true,
      data: {
        totalInterns,
        activeInterns,
        completedInterns,
        terminatedInterns,
        avgPerformanceScore: stats[0]?.avgPerformance || 0,
        avgTaskRate: (stats[0]?.avgTaskRate || 0) * 100,
        topPerformers,
        worstPerformers,
        departmentBreakdown,
        monthlyJoins: monthlyJoins.map(m => ({ month: m._id, count: m.count })),
        recentInterns
      }
    });
  } catch (err) {
    next(err);
  }
};
