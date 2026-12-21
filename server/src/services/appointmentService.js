import prisma from "../lib/prisma.js";

// Create an appointment
export const createAppointment = async (appointmentData) => {
  const appointment = await prisma.appointment.create({
    data: appointmentData,
    include: {
      customer: true,
      service: true,
      staff: true,
    },
  });

  return appointment;
};

// Get all appointments
export const getAllAppointments = async () => {
  const appointments = await prisma.appointment.findMany({
    include: {
      customer: true,
      service: true,
      staff: true,
    },
    orderBy: {
      appointmentDate: "asc",
    },
  });

  return appointments;
};

// Get an appointment by ID
export const getAppointmentById = async (id) => {
  const appointment = await prisma.appointment.findUnique({
    where: { id },
    include: {
      customer: true,
      service: true,
      staff: true,
    },
  });

  return appointment;
};

// Update an appointment
export const updateAppointment = async (id, appointmentData) => {
  const existingAppointment = await prisma.appointment.findUnique({
    where: { id },
  });

  if (!existingAppointment) {
    return null;
  }

  const updatedAppointment = await prisma.appointment.update({
    where: { id },
    data: appointmentData,
    include: {
      customer: true,
      service: true,
      staff: true,
    },
  });

  return updatedAppointment;
};

// Delete an appointment
export const deleteAppointment = async (id) => {
  const existingAppointment = await prisma.appointment.findUnique({
    where: { id },
  });

  if (!existingAppointment) {
    return null;
  }

  const deletedAppointment = await prisma.appointment.delete({
    where: { id },
  });

  return deletedAppointment;
};

// Get appointments belonging to a specific customer
export const getCustomerAppointments = async (userId) => {
  // Find the customer profile linked to the authenticated user
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      customer: {
        select: {
          id: true,
        },
      },
    },
  });

  if (!user?.customer) {
    return null;
  }

  // Retrieve only this customer's appointments
  const appointments = await prisma.appointment.findMany({
    where: {
      customerId: user.customer.id,
    },
    include: {
      service: true,
      staff: true,
    },
    orderBy: {
      appointmentDate: "asc",
    },
  });

  return appointments;
};

// Create an appointment for the authenticated customer
export const createCustomerAppointment = async (userId, appointmentData) => {
  // Find the customer profile linked to the logged-in user
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      customer: {
        select: {
          id: true,
        },
      },
    },
  });

  if (!user?.customer) {
    return null;
  }

  // Create appointment using the customer's database ID
  const appointment = await prisma.appointment.create({
    data: {
      ...appointmentData,
      customerId: user.customer.id,
      status: "PENDING",
    },
    include: {
      customer: true,
      service: true,
      staff: true,
    },
  });

  return appointment;
};
