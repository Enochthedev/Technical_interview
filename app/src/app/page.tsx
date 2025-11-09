'use client';

import { useState, useEffect } from 'react';
import { RefreshCw, Clock, User, Zap } from 'lucide-react';
import { JobHistoryEntry } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [jobHistory, setJobHistory] = useState<JobHistoryEntry[]>([]);

  const fetchJobHistory = async () => {
    try {
      const res = await fetch('/api/jobs');
      if (res.ok) {
        const data = await res.json();
        setJobHistory(data);
      }
    } catch (error) {
      console.error('Failed to fetch job history:', error);
    }
  };

  useEffect(() => {
    fetchJobHistory();
    const interval = setInterval(fetchJobHistory, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleFetchWeather = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const res = await fetch('/api/job', {
        method: 'POST',
      });
      
      if (res.ok) {
        setMessage('success');
        fetchJobHistory();
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('error');
      }
    } catch (error) {
      setMessage('error');
    } finally {
      setLoading(false);
    }
  };

  const manualJobs = jobHistory.filter(j => j.source === 'manual').length;
  const scheduledJobs = jobHistory.filter(j => j.source === 'scheduler').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Monitor and trigger weather data fetching jobs</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
            <Zap className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{jobHistory.length}</div>
            <p className="text-xs text-gray-600">All time job executions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Manual Triggers</CardTitle>
            <User className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{manualJobs}</div>
            <p className="text-xs text-gray-600">User-initiated jobs</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled Jobs</CardTitle>
            <Clock className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scheduledJobs}</div>
            <p className="text-xs text-gray-600">Auto-triggered every 60s</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Manual Job Trigger</CardTitle>
          <CardDescription>
            Manually enqueue a weather fetching job for all cities (London, New York, Tokyo, Cairo)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Button onClick={handleFetchWeather} disabled={loading}>
              <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Enqueueing...' : 'Fetch Weather Now'}
            </Button>
            {message === 'success' && (
              <Badge variant="success">Job enqueued successfully!</Badge>
            )}
            {message === 'error' && (
              <Badge variant="warning">Failed to enqueue job</Badge>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Job History</CardTitle>
          <CardDescription>
            Track all weather fetching jobs (manual and scheduled). Updates every 5 seconds.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Job ID</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Created At</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobHistory.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center text-gray-600">
                    No jobs yet. Click "Fetch Weather Now" or wait for the scheduler.
                  </TableCell>
                </TableRow>
              ) : (
                jobHistory.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell className="font-medium">#{job.id}</TableCell>
                    <TableCell>
                      <Badge variant={job.source === 'manual' ? 'default' : 'success'}>
                        {job.source === 'manual' ? (
                          <><User className="mr-1 h-3 w-3 inline" />Manual</>
                        ) : (
                          <><Clock className="mr-1 h-3 w-3 inline" />Scheduled</>
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell>{new Date(job.created_at).toLocaleString()}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
