import { Express } from 'express';
import { prisma } from '../lib/prisma';

// Requires authentication in real use — here it's open
export const registerAnalyticsRoutes = (app: Express) => {
  app.get('/api/analytics/mood-summary', async (req, res) => {
    try {
      const moodCounts = await prisma.journalEntry.groupBy({
        by: ['mood'],
        _count: { mood: true },
      });

      const data = moodCounts.map(entry => ({
        mood: entry.mood,
        count: entry._count.mood,
      }));

      res.json({ success: true, data });
    } catch (error) {
      console.error('Error fetching mood summary:', error);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  });
};