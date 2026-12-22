import prisma from "../lib/prisma.js";

// Get admin dashboard statistics
export const getAdminDashboardStats = async () => {
  // Run database queries concurrently
  const [
    totalCustomers,
    totalServices,
    totalAppointments,
    pendingAppointments,
    confirmedAppointments,
    completedAppointments,
    cancelledAppointments,
    recentAppointments,
  ] = await Promise.all([
    prisma.customer.count(),

    prisma.service.count(),

    prisma.appointment.count(),

    prisma.appointment.count({
      where: { status: "PENDING" },
    }),

    prisma.appointment.count({
      where: { status: "CONFIRMED" },
    }),

    prisma.appointment.count({
      where: { status: "COMPLETED" },
    }),

    prisma.appointment.count({
      where: { status: "CANCELLED" },
    }),

    prisma.appointment.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
      include: {
        customer: true,
        service: true,
        staff: true,
      },
    }),
  ]);

  return {
    totalCustomers,
    totalServices,
    totalAppointments,
    pendingAppointments,
    confirmedAppointments,
    completedAppointments,
    cancelledAppointments,
    recentAppointments,
  };
};
