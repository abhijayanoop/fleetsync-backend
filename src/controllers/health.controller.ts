import type { Request, Response } from 'express';
import { HealthCheckResponse } from '../types/common.types';
import env from '../config/environment';

export const healthCheck = (_req: Request, res: Response) => {
  const healthResponse: HealthCheckResponse = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: env.NODE_ENV,
  };

  res.status(200).json({ success: 'true', healthResponse });
};
