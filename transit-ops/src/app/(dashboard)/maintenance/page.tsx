import { getMaintenanceLogs, createMaintenanceLog, closeMaintenanceLog } from "@/app/actions/maintenance";
import { getVehicles } from "@/app/actions/vehicle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Plus, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default async function MaintenancePage() {
  const logs = await getMaintenanceLogs();
  const allVehicles = await getVehicles();

  // Allow maintenance for Available or On Trip vehicles (assuming we can recall them, but let's restrict to Available to be safe)
  const availableVehicles = allVehicles.filter(v => v.status === "Available" || v.status === "On Trip");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Maintenance Logs</h1>
        
        <Sheet>
          <SheetTrigger asChild>
            <Button className="bg-orange-600 hover:bg-orange-700 text-white">
              <Plus className="mr-2 h-4 w-4" /> Add Record
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Log Maintenance</SheetTitle>
              <SheetDescription>
                Record service for a vehicle. This will set its status to "In Shop".
              </SheetDescription>
            </SheetHeader>
            <form action={createMaintenanceLog} className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="vehicleId">Vehicle</Label>
                <select id="vehicleId" name="vehicleId" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option value="">Select vehicle...</option>
                  {availableVehicles.map(v => (
                    <option key={v.id} value={v.id}>
                      {v.registrationNumber} - {v.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Service Description</Label>
                <Input id="description" name="description" placeholder="e.g. Oil Change" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cost">Cost ($)</Label>
                <Input id="cost" name="cost" type="number" step="0.01" required />
              </div>
              <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white">Submit Record</Button>
            </form>
          </SheetContent>
        </Sheet>
      </div>

      <div className="rounded-md border bg-white dark:bg-zinc-950">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Cost</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-6 text-gray-500">
                  No maintenance records found.
                </TableCell>
              </TableRow>
            ) : (
              logs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>{log.createdAt.toLocaleDateString()}</TableCell>
                  <TableCell>{log.vehicle.registrationNumber}</TableCell>
                  <TableCell>{log.description}</TableCell>
                  <TableCell>${log.cost.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge variant={
                      log.status === 'Closed' ? 'default' : 'outline'
                    } className={
                      log.status === 'Closed' ? 'bg-green-500 hover:bg-green-600' : 'text-orange-600 border-orange-600'
                    }>
                      {log.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {log.status === "Open" && (
                      <form action={async () => {
                        "use server";
                        await closeMaintenanceLog(log.id);
                      }}>
                        <Button type="submit" size="sm" variant="outline" className="h-8">
                          <Wrench className="mr-2 h-4 w-4 text-orange-500" />
                          Close Ticket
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
