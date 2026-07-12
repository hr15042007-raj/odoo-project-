"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getMaintenanceLogs() {
  return await prisma.maintenanceLog.findMany({
    include: {
      vehicle: true,
    },
    orderBy: { createdAt: 'desc' }
  });
}

export async function createMaintenanceLog(formData: FormData) {
  const description = formData.get("description") as string;
  const cost = parseFloat(formData.get("cost") as string);
  const vehicleId = formData.get("vehicleId") as string;

  if (!description || isNaN(cost) || !vehicleId) {
    throw new Error("Missing required fields");
  }

  const vehicle = await prisma.vehicle.findUnique({ where: { id: vehicleId } });
  if (!vehicle) throw new Error("Vehicle not found.");

  await prisma.$transaction([
    prisma.maintenanceLog.create({
      data: {
        description,
        cost,
        status: "Open",
        vehicleId
      }
    }),
    prisma.vehicle.update({
      where: { id: vehicleId },
      data: { status: "In Shop" }
    })
  ]);

  revalidatePath("/maintenance");
  revalidatePath("/vehicles");
}

export async function closeMaintenanceLog(logId: string) {
  const log = await prisma.maintenanceLog.findUnique({ where: { id: logId } });
  if (!log) throw new Error("Log not found");

  await prisma.$transaction([
    prisma.maintenanceLog.update({
      where: { id: logId },
      data: { status: "Closed" }
    }),
    prisma.vehicle.update({
      where: { id: log.vehicleId },
      data: { status: "Available" }
    })
  ]);

  revalidatePath("/maintenance");
  revalidatePath("/vehicles");
}
