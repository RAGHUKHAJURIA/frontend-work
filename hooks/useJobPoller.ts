'use client';

import { useState, useEffect, useRef } from 'react';
import { getJobStatus } from '@/lib/api';
import type { QueueJobResult, JobStatus } from '@/types';

export function useJobPoller(jobId: string | null) {
  const [status, setStatus] = useState<JobStatus | 'pending'>('pending');
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!jobId) {
      setStatus('pending');
      setResult(null);
      setError(null);
      return;
    }

    const poll = async () => {
      try {
        const job = await getJobStatus(jobId);
        setStatus(job.status);
        
        if (job.status === 'completed') {
          setResult(job.result);
          if (intervalRef.current) clearInterval(intervalRef.current);
        } else if (job.status === 'failed') {
          setError(job.failReason || 'Job failed');
          if (intervalRef.current) clearInterval(intervalRef.current);
        }
      } catch (err: any) {
        setError(err.message || 'Error polling job status');
        if (intervalRef.current) clearInterval(intervalRef.current);
      }
    };

    // Initial poll
    poll();

    // Start interval
    intervalRef.current = setInterval(poll, 2000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [jobId]);

  return { status, result, error };
}
