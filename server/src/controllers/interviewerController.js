import Interviewer from "../models/Interviewer.js";

/* =============================
   Get All Interviewers
============================= */
export const getAllInterviewers = async (req, res) => {
  try {
    const interviewers = await Interviewer.find({ isActive: true }).sort({
      "stats.averageRating": -1,
    });

    res.status(200).json({
      success: true,
      message: "Interviewers retrieved successfully",
      data: interviewers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =============================
   Get Interviewer Detail
============================= */
export const getInterviewerDetail = async (req, res) => {
  try {
    const { interviewerId } = req.params;

    const interviewer = await Interviewer.findById(interviewerId);

    if (!interviewer) {
      return res.status(404).json({
        success: false,
        message: "Interviewer not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Interviewer details retrieved",
      data: interviewer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =============================
   Get Interviewers by Specialty
============================= */
export const getInterviewersBySpecialty = async (req, res) => {
  try {
    const { specialty } = req.params;

    const interviewers = await Interviewer.find({
      isActive: true,
      specialties: specialty,
    });

    res.status(200).json({
      success: true,
      message: "Interviewers retrieved by specialty",
      data: interviewers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =============================
   Rate Interviewer
============================= */
export const rateInterviewer = async (req, res) => {
  try {
    const { interviewerId } = req.params;
    const { rating, comment } = req.body;

    const interviewer = await Interviewer.findById(interviewerId);

    if (!interviewer) {
      return res.status(404).json({
        success: false,
        message: "Interviewer not found",
      });
    }

    interviewer.reviews.push({
      userId: "000000000000000000000000", // Replace with real user ID later
      rating,
      comment,
    });

    const allRatings = interviewer.reviews.map((r) => r.rating);

    interviewer.stats.averageRating = Number(
      (
        allRatings.reduce((a, b) => a + b, 0) / allRatings.length
      ).toFixed(1)
    );

    interviewer.stats.totalReviews = interviewer.reviews.length;

    await interviewer.save();

    res.status(201).json({
      success: true,
      message: "Rating submitted successfully",
      data: interviewer.stats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};