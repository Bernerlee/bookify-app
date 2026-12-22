import { getAdminDashboardStats } from "../services/adminService.js";

// Get admin dashboard statistics
export const getAdminDashboardController = async (req, res, next) => {
  try {
    const stats = await getAdminDashboardStats();

    return res.status(200).json({
      success: true,
      message: "Admin dashboard statistics retrieved successfully",
      stats,
    });
  } catch (error) {
    next(error);
  }
};
