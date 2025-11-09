import { getWeatherData } from '@/lib/db';
import { WeatherData } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Thermometer, Wind, Clock, MapPin } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function WeatherPage() {
  const weatherData: WeatherData[] = await getWeatherData();
  
  const lastSync = weatherData.length > 0
    ? new Date(Math.max(...weatherData.map(w => new Date(w.updated_at).getTime())))
    : null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Weather Data</h1>
        <p className="mt-2 text-gray-600">Current weather information for monitored cities</p>
      </div>

      {weatherData.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-gray-600 py-8">
              <Clock className="mx-auto h-12 w-12 mb-4 text-gray-400" />
              <p className="text-lg">No weather data available yet</p>
              <p className="text-sm mt-2">Waiting for the first job to complete...</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {weatherData.map((data) => (
              <Card key={data.city}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-blue-600" />
                    {data.city}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Thermometer className="h-4 w-4 text-red-500" />
                    <span className="text-2xl font-bold">{data.temperature}°C</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Wind className="h-4 w-4" />
                    <span>{data.wind_speed} km/h</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600 pt-2 border-t">
                    <Clock className="h-3 w-3" />
                    <span>{new Date(data.updated_at).toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Detailed Weather Information</CardTitle>
              <CardDescription>
                Complete weather data table for all monitored cities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>City</TableHead>
                    <TableHead>Temperature (°C)</TableHead>
                    <TableHead>Wind Speed (km/h)</TableHead>
                    <TableHead>Last Updated</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {weatherData.map((data) => (
                    <TableRow key={data.city}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-blue-600" />
                          {data.city}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Thermometer className="h-4 w-4 text-red-500" />
                          {data.temperature}°C
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Wind className="h-4 w-4 text-gray-500" />
                          {data.wind_speed} km/h
                        </div>
                      </TableCell>
                      <TableCell>{new Date(data.updated_at).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {lastSync && (
                <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>Last sync at {lastSync.toLocaleString()}</span>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
