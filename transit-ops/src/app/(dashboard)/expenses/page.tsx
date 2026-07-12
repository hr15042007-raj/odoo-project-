import { getFuelLogs, createFuelLog } from "@/app/actions/expense";
import { getVehicles } from "@/app/actions/vehicle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Plus, Fuel } from "lucide-react";

import { ExportButton } from "@/components/export-button";

export default async function ExpensesPage() {
  const logs = await getFuelLogs();
  const allVehicles = await getVehicles();

  const exportData = logs.map(l => ({
    id: l.id,
    date: new Date(l.date).toLocaleDateString(),
    vehicle: l.vehicle.registrationNumber,
    liters: l.liters,
    cost: l.cost
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Fuel & Expense Management</h1>
        
        <div className="flex items-center space-x-2">
          <ExportButton data={exportData} filename="fuel_expenses_export" />
          <Sheet>
          <SheetTrigger asChild>
            <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
              <Plus className="mr-2 h-4 w-4" /> Log Fuel
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Add Fuel Log</SheetTitle>
              <SheetDescription>
                Record fuel consumption for a vehicle.
              </SheetDescription>
            </SheetHeader>
            <form action={createFuelLog} className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input id="date" name="date" type="date" required defaultValue={new Date().toISOString().split('T')[0]} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vehicleId">Vehicle</Label>
                <select id="vehicleId" name="vehicleId" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option value="">Select vehicle...</option>
                  {allVehicles.map(v => (
                    <option key={v.id} value={v.id}>
                      {v.registrationNumber} - {v.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="liters">Fuel (Liters)</Label>
                <Input id="liters" name="liters" type="number" step="0.1" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cost">Total Cost ($)</Label>
                <Input id="cost" name="cost" type="number" step="0.01" required />
              </div>
              <Button type="submit" className="w-full bg-yellow-600 hover:bg-yellow-700 text-white">Save Log</Button>
            </form>
          </SheetContent>
        </Sheet>
        </div>
      </div>

      <div className="rounded-md border bg-white dark:bg-zinc-950">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead>Liters</TableHead>
              <TableHead>Cost</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-6 text-gray-500">
                  No fuel logs found.
                </TableCell>
              </TableRow>
            ) : (
              logs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>{new Date(log.date).toLocaleDateString()}</TableCell>
                  <TableCell>{log.vehicle.registrationNumber}</TableCell>
                  <TableCell>{log.liters.toFixed(1)} L</TableCell>
                  <TableCell className="font-medium text-red-600">-${log.cost.toFixed(2)}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
