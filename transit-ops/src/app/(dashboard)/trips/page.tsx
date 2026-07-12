import { getTrips, createTrip, completeTrip } from "@/app/actions/trip";
import { getVehicles } from "@/app/actions/vehicle";
import { getDrivers } from "@/app/actions/driver";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Plus, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import { ExportButton } from "@/components/export-button";

export default async function TripsPage() {
  const trips = await getTrips();
  const allVehicles = await getVehicles();
  const allDrivers = await getDrivers();

  const availableVehicles = allVehicles.filter(v => v.status === "Available");
  const availableDrivers = allDrivers.filter(d => d.status === "Available" && new Date() <= d.licenseExpiryDate);

  // Prep export data
  const exportData = trips.map(t => ({
    id: t.id,
    route: `${t.source} to ${t.destination}`,
    vehicle: t.vehicle.registrationNumber,
    driver: t.driver.name,
    status: t.status,
    cargoWeight: t.cargoWeight,
    revenue: t.revenue
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Trip Dispatcher</h1>
        
        <div className="flex items-center space-x-2">
          <ExportButton data={exportData} filename="trips_export" />
          <Sheet>
          <SheetTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" /> Dispatch Trip
            </Button>
          </SheetTrigger>
          <SheetContent className="overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Create & Dispatch Trip</SheetTitle>
              <SheetDescription>
                Assign an available vehicle and driver to a new route.
              </SheetDescription>
            </SheetHeader>
            <form action={createTrip} className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="source">Source Location</Label>
                <Input id="source" name="source" placeholder="Warehouse A" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="destination">Destination Location</Label>
                <Input id="destination" name="destination" placeholder="Client B" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cargoWeight">Cargo Weight (kg)</Label>
                <Input id="cargoWeight" name="cargoWeight" type="number" step="0.1" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="plannedDistance">Planned Distance (km)</Label>
                <Input id="plannedDistance" name="plannedDistance" type="number" step="0.1" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="revenue">Expected Revenue ($)</Label>
                <Input id="revenue" name="revenue" type="number" step="0.01" required />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="vehicleId">Assign Vehicle</Label>
                <select id="vehicleId" name="vehicleId" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option value="">Select an available vehicle...</option>
                  {availableVehicles.map(v => (
                    <option key={v.id} value={v.id}>
                      {v.registrationNumber} - {v.name} (Max: {v.maxLoadCapacity}kg)
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="driverId">Assign Driver</Label>
                <select id="driverId" name="driverId" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option value="">Select an available driver...</option>
                  {availableDrivers.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.name} (License: {d.licenseNumber})
                    </option>
                  ))}
                </select>
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">Dispatch Now</Button>
            </form>
          </SheetContent>
        </Sheet>
        </div>
      </div>

      <div className="rounded-md border bg-white dark:bg-zinc-950">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Route</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead>Driver</TableHead>
              <TableHead>Cargo (kg)</TableHead>
              <TableHead>Distance (km)</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {trips.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-6 text-gray-500">
                  No trips found. Create one to get started.
                </TableCell>
              </TableRow>
            ) : (
              trips.map((trip) => (
                <TableRow key={trip.id}>
                  <TableCell className="font-medium">
                    {trip.source} → {trip.destination}
                  </TableCell>
                  <TableCell>{trip.vehicle.registrationNumber}</TableCell>
                  <TableCell>{trip.driver.name}</TableCell>
                  <TableCell>{trip.cargoWeight}</TableCell>
                  <TableCell>{trip.plannedDistance}</TableCell>
                  <TableCell>
                    <Badge variant={
                      trip.status === 'Completed' ? 'default' :
                      trip.status === 'Dispatched' ? 'secondary' : 'outline'
                    } className={
                      trip.status === 'Completed' ? 'bg-green-500 hover:bg-green-600' :
                      trip.status === 'Dispatched' ? 'bg-blue-500 hover:bg-blue-600' : ''
                    }>
                      {trip.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {trip.status === "Dispatched" && (
                      <form action={async () => {
                        "use server";
                        await completeTrip(trip.id);
                      }}>
                        <Button type="submit" size="sm" variant="outline" className="h-8">
                          <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                          Complete
                        </Button>
                      </form>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
