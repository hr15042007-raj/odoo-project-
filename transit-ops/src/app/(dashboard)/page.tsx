import prisma from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Map, Users, Wrench, AlertTriangle, DollarSign } from "lucide-react";
import { DashboardChart } from "@/components/dashboard-chart";

export default async function DashboardPage() {
  const [
    totalVehicles,
    availableVehicles,
    inShopVehicles,
    activeTrips,
    pendingTrips,
    availableDrivers,
    totalDrivers,
    allTrips,
    allFuel,
    allMaintenance,
    allVehiclesList
  ] = await Promise.all([
    prisma.vehicle.count(),
    prisma.vehicle.count({ where: { status: "Available" } }),
    prisma.vehicle.count({ where: { status: "In Shop" } }),
    prisma.trip.count({ where: { status: "Dispatched" } }),
    prisma.trip.count({ where: { status: "Draft" } }),
    prisma.driver.count({ where: { status: "Available" } }),
    prisma.driver.count(),
    prisma.trip.findMany(),
    prisma.fuelLog.findMany(),
    prisma.maintenanceLog.findMany(),
    prisma.vehicle.findMany()
  ]);

  const utilizationPercentage = totalVehicles > 0 
    ? Math.round(((totalVehicles - availableVehicles - inShopVehicles) / totalVehicles) * 100) 
    : 0;

  // ROI Calculation
  const totalRevenue = allTrips.reduce((sum, trip) => sum + trip.revenue, 0);
  const totalFuelCost = allFuel.reduce((sum, log) => sum + log.cost, 0);
  const totalMaintenanceCost = allMaintenance.reduce((sum, log) => sum + log.cost, 0);
  const totalAcquisitionCost = allVehiclesList.reduce((sum, v) => sum + v.acquisitionCost, 0);

  const vehicleROI = totalAcquisitionCost > 0 
    ? (((totalRevenue - (totalMaintenanceCost + totalFuelCost)) / totalAcquisitionCost) * 100).toFixed(2)
    : "0.00";

  // Chart Data preparation (Revenue vs Expenses)
  const chartData = [
    { name: "Revenue", value: totalRevenue },
    { name: "Fuel Costs", value: totalFuelCost },
    { name: "Maintenance", value: totalMaintenanceCost },
    { name: "Net Profit", value: totalRevenue - totalFuelCost - totalMaintenanceCost }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card className="bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-blue-800 dark:text-blue-200">
              Active Trips
            </CardTitle>
            <Map className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">{activeTrips}</div>
            <p className="text-xs text-blue-700 dark:text-blue-300">
              {pendingTrips} pending drafts
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-800 dark:text-green-200">
              Available Vehicles
            </CardTitle>
            <Truck className="h-4 w-4 text-green-600 dark:text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900 dark:text-green-100">{availableVehicles}</div>
            <p className="text-xs text-green-700 dark:text-green-300">
              Out of {totalVehicles} total fleet
            </p>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-200 dark:bg-orange-950 dark:border-orange-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-800 dark:text-orange-200">
              In Maintenance
            </CardTitle>
            <Wrench className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">{inShopVehicles}</div>
            <p className="text-xs text-orange-700 dark:text-orange-300">
              Currently in shop
            </p>
          </CardContent>
        </Card>

        <Card className="bg-purple-50 border-purple-200 dark:bg-purple-950 dark:border-purple-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-800 dark:text-purple-200">
              Fleet Utilization
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">{utilizationPercentage}%</div>
            <p className="text-xs text-purple-700 dark:text-purple-300">
              Active fleet on duty
            </p>
          </CardContent>
        </Card>

        <Card className="bg-yellow-50 border-yellow-200 dark:bg-yellow-950 dark:border-yellow-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
              Vehicle ROI
            </CardTitle>
            <DollarSign className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{vehicleROI}%</div>
            <p className="text-xs text-yellow-700 dark:text-yellow-300">
              Return on investment
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 dark:bg-zinc-900">
          <CardHeader>
            <CardTitle>Financial Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
             <div className="pt-4">
                <DashboardChart data={chartData} />
             </div>
          </CardContent>
        </Card>
        <Card className="col-span-3 dark:bg-zinc-900">
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              <div className="flex items-center">
                <Users className="h-9 w-9 text-indigo-500 bg-indigo-100 dark:bg-indigo-950 p-2 rounded-full" />
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">Drivers On Duty</p>
                  <p className="text-sm text-muted-foreground">
                    {totalDrivers - availableDrivers} out of {totalDrivers} drivers are assigned to trips.
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <Truck className="h-9 w-9 text-emerald-500 bg-emerald-100 dark:bg-emerald-950 p-2 rounded-full" />
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">Active Vehicles</p>
                  <p className="text-sm text-muted-foreground">
                    {totalVehicles - availableVehicles - inShopVehicles} vehicles currently dispatched.
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <DollarSign className="h-9 w-9 text-rose-500 bg-rose-100 dark:bg-rose-950 p-2 rounded-full" />
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">Total Operational Cost</p>
                  <p className="text-sm text-muted-foreground">
                    ${(totalFuelCost + totalMaintenanceCost).toFixed(2)} total spent on maintenance & fuel.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
