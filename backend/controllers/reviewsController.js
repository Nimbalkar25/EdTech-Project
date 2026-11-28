const RatingAndReview = require("../models/ratingAndReviewsModel");

exports.addReview = async (req, res) => {
    try {

        const studentId = req.user.id;

        if (!studentId) {
            res.status(400).json({
                success: false,
                message: `Student not found`
            })
        }
        const { courseId, rating, review } = req.body;

        if (!courseId || !rating || !review) {
            res.status(400).json({
                success: false,
                message: `Please enter courseId,rating,review. `
            })
        }


        const newReview = await RatingAndReview.create({
            course: courseId,
            user: studentId,
            rating: rating,
            review: review

        })

        res.status(201).json({
            success: true,
            message: `Review Added Successfully.`,
            data: newReview
        })



    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Something went wrong while adding review..`,
            error: error.message
        })
    }
}

exports.fetchReviews = async (req, res) => {
  try {
    const { courseId, limit } = req.query;

    // Filter by courseId if provided; otherwise fetch all reviews for the application
    const filter = courseId ? { course: courseId } : {};

    let query = RatingAndReview.find(filter)
      .sort({ createdAt: -1 }) // Latest reviews first
      .populate({
        path: 'user',
        select: 'firstName lastName email avatar',
      })
      .populate({
        path: 'course',
        select: 'courseTitle',
      });

    // Apply limit if passed from frontend (e.g., ?limit=5), otherwise return all
    if (limit) {
      query = query.limit(Number(limit));
    }

    const reviews = await query;

    return res.status(200).json({
      success: true,
      message: 'Reviews fetched successfully',
      data: reviews,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch reviews',
      error: error.message,
    });
  }
};