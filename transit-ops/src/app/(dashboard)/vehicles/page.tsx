import { getVehicles, createVehicle } from "@/app/actions/vehicle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default async function VehiclesPage() {
  const vehicles = await getVehicles();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Vehicle Registry</h1>
        
        <Sheet>
          <SheetTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" /> Add Vehicle
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Add New Vehicle</SheetTitle>
              <SheetDescription>
                Register a new vehicle in the system.
              </SheetDescription>
            </SheetHeader>
            <form action={createVehicle} className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="registrationNumber">Registration Number</Label>
                <Input id="registrationNumber" name="registrationNumber" placeholder="e.g. VAN-05" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Name / Model</Label>
                <Input id="name" name="name" placeholder="Ford Transit" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Input id="type" name="type" placeholder="Van" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxLoadCapacity">Max Load Capacity (kg)</Label>
                <Input id="maxLoadCapacity" name="maxLoadCapacity" type="number" step="0.1" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="acquisitionCost">Acquisition Cost</Label>
                <Input id="acquisitionCost" name="acquisitionCost" type="number" step="0.01" required />
              </div>
              <Button type="submit" className="w-full">Save Vehicle</Button>
            </form>
          </SheetContent>
        </Sheet>
      </div>

      <div className="rounded-md border bg-white dark:bg-zinc-950">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Registration</TableHead>
              <TableHead>Model</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Capacity</TableHead>
              <TableHead>Odometer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vehicles.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-6 text-gray-500">
                  No vehicles found. Add one to get started.
                </TableCell>
              </TableRow>
            ) : (
              vehicles.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell className="font-medium">{vehicle.registrationNumber}</TableCell>
                  <TableCell>{vehicle.name}</TableCell>
                  <TableCell>{vehicle.type}</TableCell>
                  <TableCell>{vehicle.maxLoadCapacity} kg</TableCell>
                  <TableCell>{vehicle.odometer} km</TableCell>
                  <TableCell>
                    <Badge variant={
                      vehicle.status === 'Available' ? 'default' :
                      vehicle.status === 'On Trip' ? 'secondary' :
                      vehicle.status === 'In Shop' ? 'destructive' : 'outline'
                    } className={
                      vehicle.status === 'Available' ? 'bg-green-500 hover:bg-green-600' :
                      vehicle.status === 'On Trip' ? 'bg-blue-500 hover:bg-blue-600' :
                      vehicle.status === 'In Shop' ? 'bg-orange-500 hover:bg-orange-600' : ''
                    }>
                      {vehicle.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <form action={async () => {
                      "use server";
                      const { deleteVehicle } = await import("@/app/actions/vehicle");
                      await deleteVehicle(vehicle.id);
                    }}>
                      <Button type="submit" variant="ghost" size="icon" className="text-red-500 hover:text-red-700">
                         <span className="sr-only">Delete</span>
                         <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                      </Button>
                    </form>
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
