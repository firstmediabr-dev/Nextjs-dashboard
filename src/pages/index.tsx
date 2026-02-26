import type { NextPage } from 'next'
import Head from 'next/head'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const chartData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 200 },
  { name: 'Apr', value: 278 },
  { name: 'May', value: 189 },
  { name: 'Jun', value: 239 },
]

const pieData = [
  { name: 'A', value: 400 },
  { name: 'B', value: 300 },
  { name: 'C', value: 300 },
  { name: 'D', value: 200 },
]

const gaugeData = [
  { name: 'Value', value: 75 }, // Example value for gauge (0-100)
  { name: 'Remaining', value: 25 },
]

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b']

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>NexaVerse Dashboard</title>
        <meta name="description" content="Dashboard da NexaVerse" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900">NexaVerse Dashboard</h1>
            <p className="text-slate-600 mt-2">Bem-vindo ao seu dashboard de análise em tempo real</p>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { title: 'Total Revenue', value: '$45.231', growth: '+20.1%' },
              { title: 'Active Users', value: '8.450', growth: '+12.5%' },
              { title: 'Conversion', value: '3.24%', growth: '+8.1%' },
              { title: 'Transactions', value: '1.250', growth: '+5.2%' },
            ].map((metric, i) => (
              <Card key={i}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600">{metric.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <Badge className="mt-2" variant="secondary">{metric.growth}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
            {/* Bar Chart */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
                <CardDescription>Monthly revenue overview</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Gauge Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Meter</CardTitle>
                <CardDescription>Current performance level</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <defs>
                      <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#1e40af" />
                      </linearGradient>
                    </defs>
                    <Pie
                      data={gaugeData}
                      cx="50%"
                      cy="80%"
                      startAngle={180}
                      endAngle={0}
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={0}
                      dataKey="value"
                    >
                      <Cell fill="url(#gaugeGradient)" />
                      <Cell fill="#e5e7eb" />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="text-center mt-4">
                  <p className="text-2xl font-bold text-primary">75%</p>
                  <p className="text-sm text-muted-foreground">Performance Score</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="flex gap-4">
              <Button>Export Data</Button>
              <Button variant="outline">Generate Report</Button>
              <Button variant="secondary">View Details</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}

export default Home
