"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getTrips() {
  return await prisma.trip.findMany({
    include: {
      vehicle: true,
      driver: true,
    },
    orderBy: { createdAt: 'desc' }
  });
}

export async function createTrip(formData: FormData) {
  const source = formData.get("source") as string;
  const destination = formData.get("destination") as string;
  const cargoWeight = parseFloat(formData.get("cargoWeight") as string);
  const plannedDistance = parseFloat(formData.get("plannedDistance") as string);
  const revenue = parseFloat(formData.get("revenue") as string);
  const vehicleId = formData.get("vehicleId") as string;
  const driverId = formData.get("driverId") as string;

  if (!source || !destination || isNaN(cargoWeight) || isNaN(plannedDistance) || isNaN(revenue) || !vehicleId || !driverId) {
    throw new Error("Missing required fields");
  }

  // Business Rules:
  const vehicle = await prisma.vehicle.findUnique({ where: { id: vehicleId } });
  const driver = await prisma.driver.findUnique({ where: { id: driverId } });

  if (!vehicle || vehicle.status !== "Available") throw new Error("Vehicle is not available.");
  if (!driver || driver.status !== "Available") throw new Error("Driver is not available.");
  if (cargoWeight > vehicle.maxLoadCapacity) throw new Error("Cargo weight exceeds vehicle capacity.");
  if (driver.licenseExpiryDate < new Date()) throw new Error("Driver license is expired.");

  // Transaction to create trip and update statuses
  await prisma.$transaction([
    prisma.trip.create({
      data: {
        source,
        destination,
        cargoWeight,
        plannedDistance,
        revenue,
        status: "Dispatched",
        vehicleId,
        driverId
      }
    }),
    prisma.vehicle.update({
      where: { id: vehicleId },
      data: { status: "On Trip" }
    }),
    prisma.driver.update({
      where: { id: driverId },
      data: { status: "On Trip" }
    })
  ]);

  revalidatePath("/trips");
  revalidatePath("/vehicles");
  revalidatePath("/drivers");
}

export async function completeTrip(tripId: string) {
  const trip = await prisma.trip.findUnique({ where: { id: tripId } });
  if (!trip) throw new Error("Trip not found");

  await prisma.$transaction([
    prisma.trip.update({
      where: { id: tripId },
      data: { status: "Completed" }
    }),
    prisma.vehicle.update({
      where: { id: trip.vehicleId },
      data: { status: "Available" }
    }),
    prisma.driver.update({
      where: { id: trip.driverId },
      data: { status: "Available" }
    })
  ]);

  revalidatePath("/trips");
  revalidatePath("/vehicles");
  revalidatePath("/drivers");
}
