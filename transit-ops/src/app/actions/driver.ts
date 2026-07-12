"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getDrivers() {
  return await prisma.driver.findMany({
    orderBy: { createdAt: 'desc' }
  });
}

export async function createDriver(formData: FormData) {
  const name = formData.get("name") as string;
  const licenseNumber = formData.get("licenseNumber") as string;
  const licenseCategory = formData.get("licenseCategory") as string;
  const licenseExpiryDate = new Date(formData.get("licenseExpiryDate") as string);
  const contactNumber = formData.get("contactNumber") as string;

  if (!name || !licenseNumber || !licenseCategory || !contactNumber || isNaN(licenseExpiryDate.getTime())) {
    throw new Error("Missing or invalid required fields");
  }

  await prisma.driver.create({
    data: {
      name,
      licenseNumber,
      licenseCategory,
      licenseExpiryDate,
      contactNumber,
      status: "Available"
    }
  });

  revalidatePath("/drivers");
}

export async function updateDriverStatus(id: string, status: string) {
  await prisma.driver.update({
    where: { id },
    data: { status }
  });
  
  revalidatePath("/drivers");
}

export async function deleteDriver(id: string) {
  // Cascading trips
  await prisma.$transaction([
    prisma.trip.deleteMany({ where: { driverId: id } }),
    prisma.driver.delete({ where: { id } })
  ]);
  revalidatePath("/drivers");
}
