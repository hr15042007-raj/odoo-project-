"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getFuelLogs() {
  return await prisma.fuelLog.findMany({
    include: {
      vehicle: true,
    },
    orderBy: { date: 'desc' }
  });
}

export async function createFuelLog(formData: FormData) {
  const liters = parseFloat(formData.get("liters") as string);
  const cost = parseFloat(formData.get("cost") as string);
  const date = new Date(formData.get("date") as string);
  const vehicleId = formData.get("vehicleId") as string;

  if (isNaN(liters) || isNaN(cost) || isNaN(date.getTime()) || !vehicleId) {
    throw new Error("Missing or invalid required fields");
  }

  await prisma.fuelLog.create({
    data: {
      liters,
      cost,
      date,
      vehicleId
    }
  });

  revalidatePath("/expenses");
}
