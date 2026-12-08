import type { Request, Response } from 'express';
import { createApp } from '../server.ts';

const appPromise = createApp();

export default async function handler(req: Request, res: Response): Promise<void> {
  const route = req.query.route;
  if (typeof route !== 'string' || !route.startsWith('/api/')) {
    res.status(404).json({ error: 'API route not found.' });
    return;
  }

  req.url = route;
  const app = await appPromise;
  app(req, res);
}
