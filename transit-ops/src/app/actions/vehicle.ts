"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getVehicles() {
  return await prisma.vehicle.findMany({
    orderBy: { createdAt: 'desc' }
  });
}

export async function createVehicle(formData: FormData) {
  const registrationNumber = formData.get("registrationNumber") as string;
  const name = formData.get("name") as string;
  const type = formData.get("type") as string;
  const maxLoadCapacity = parseFloat(formData.get("maxLoadCapacity") as string);
  const acquisitionCost = parseFloat(formData.get("acquisitionCost") as string);

  if (!registrationNumber || !name || !type || isNaN(maxLoadCapacity) || isNaN(acquisitionCost)) {
    throw new Error("Missing required fields");
  }

  await prisma.vehicle.create({
    data: {
      registrationNumber,
      name,
      type,
      maxLoadCapacity,
      acquisitionCost,
      status: "Available"
    }
  });

  revalidatePath("/vehicles");
}

export async function updateVehicleStatus(id: string, status: string) {
  await prisma.vehicle.update({
    where: { id },
    data: { status }
  });
  
  revalidatePath("/vehicles");
}

export async function deleteVehicle(id: string) {
  // Check if vehicle has active dependencies before deleting
  const vehicle = await prisma.vehicle.findUnique({
    where: { id },
    include: { trips: true, maintenanceLogs: true, fuelLogs: true }
  });

  if (!vehicle) throw new Error("Vehicle not found");

  // In a real app we might soft-delete or cascade delete. For now, we'll cascade delete trips/logs manually or rely on foreign keys if configured.
  await prisma.$transaction([
    prisma.trip.deleteMany({ where: { vehicleId: id } }),
    prisma.maintenanceLog.deleteMany({ where: { vehicleId: id } }),
    prisma.fuelLog.deleteMany({ where: { vehicleId: id } }),
    prisma.vehicle.delete({ where: { id } })
  ]);

  revalidatePath("/vehicles");
}
