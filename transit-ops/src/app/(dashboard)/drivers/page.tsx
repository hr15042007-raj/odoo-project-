import { getDrivers, createDriver } from "@/app/actions/driver";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default async function DriversPage() {
  const drivers = await getDrivers();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Drivers & Safety Profiles</h1>
        
        <Sheet>
          <SheetTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" /> Add Driver
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Add New Driver</SheetTitle>
              <SheetDescription>
                Register a new driver profile.
              </SheetDescription>
            </SheetHeader>
            <form action={createDriver} className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" placeholder="Alex Johnson" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="licenseNumber">License Number</Label>
                <Input id="licenseNumber" name="licenseNumber" placeholder="DL-12345678" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="licenseCategory">License Category</Label>
                <Input id="licenseCategory" name="licenseCategory" placeholder="Class C" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="licenseExpiryDate">License Expiry Date</Label>
                <Input id="licenseExpiryDate" name="licenseExpiryDate" type="date" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactNumber">Contact Number</Label>
                <Input id="contactNumber" name="contactNumber" type="tel" required />
              </div>
              <Button type="submit" className="w-full">Save Driver</Button>
            </form>
          </SheetContent>
        </Sheet>
      </div>

      <div className="rounded-md border bg-white dark:bg-zinc-950">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>License #</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Expiry</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {drivers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-6 text-gray-500">
                  No drivers found. Add one to get started.
                </TableCell>
              </TableRow>
            ) : (
              drivers.map((driver) => {
                const isExpired = new Date() > driver.licenseExpiryDate;
                
                return (
                <TableRow key={driver.id}>
                  <TableCell className="font-medium">{driver.name}</TableCell>
                  <TableCell>{driver.licenseNumber}</TableCell>
                  <TableCell>{driver.licenseCategory}</TableCell>
                  <TableCell className={isExpired ? "text-red-500 font-semibold" : ""}>
                    {driver.licenseExpiryDate.toLocaleDateString()}
                    {isExpired && " (Expired)"}
                  </TableCell>
                  <TableCell>{driver.contactNumber}</TableCell>
                  <TableCell>
                    <Badge variant={
                      driver.status === 'Available' ? 'default' :
                      driver.status === 'On Trip' ? 'secondary' :
                      driver.status === 'Suspended' ? 'destructive' : 'outline'
                    } className={
                      driver.status === 'Available' ? 'bg-green-500 hover:bg-green-600' :
                      driver.status === 'On Trip' ? 'bg-blue-500 hover:bg-blue-600' :
                      driver.status === 'Suspended' ? 'bg-red-500 hover:bg-red-600' : ''
                    }>
                      {driver.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <form action={async () => {
                      "use server";
                      const { deleteDriver } = await import("@/app/actions/driver");
                      await deleteDriver(driver.id);
                    }}>
                      <Button type="submit" variant="ghost" size="icon" className="text-red-500 hover:text-red-700">
                         <span className="sr-only">Delete</span>
                         <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                      </Button>
                    </form>
                  </TableCell>
                </TableRow>
              )})
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
