import { ChartLineInteractive } from '@/components/ChartLineInteractive'
import LatestInquiriesTable from '@/components/LatestInquiriesTable'
import { TopPerformingLocations } from '@/components/TopPerformingLocations'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import UrgentDeadlinesCard from '@/components/UrgentDeadlinesCard'
import React from 'react'

const Homepage = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4 p-4">
      
      {/* 📊 Stats Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4 col-span-1 lg:col-span-2 2xl:col-span-4">
        <Card className="shadow-sm border rounded-xl bg-gradient-to-t from-orange-50 to-white">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl sm:text-2xl font-bold">4</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border rounded-xl bg-gradient-to-t from-orange-50 to-white">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Inquiries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl sm:text-2xl font-bold">99</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border rounded-xl bg-gradient-to-t from-orange-50 to-white">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Locations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl sm:text-2xl font-bold">50</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border rounded-xl bg-gradient-to-t from-orange-50 to-white">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Reservations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl sm:text-2xl font-bold">3</p>
          </CardContent>
        </Card>
      </div>

      {/* 📈 Chart */}
      <div className="bg-primary-foreground p-4 rounded-lg 2xl:col-span-4 lg:col-span-2 border-2">
        <ChartLineInteractive />
      </div>

      {/* 🧩 Other Sections */}
    

      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2 border-2"><UrgentDeadlinesCard/></div>
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2 border-2"><LatestInquiriesTable/></div>
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 border-2"><TopPerformingLocations/></div>
    </div>
  )
}

export default Homepage