"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerAnalyticsRoutes = void 0;
const prisma_1 = require("../lib/prisma");
// Requires authentication in real use — here it's open
const registerAnalyticsRoutes = (app) => {
    app.get('/api/analytics/mood-summary', async (req, res) => {
        try {
            const moodCounts = await prisma_1.prisma.journalEntry.groupBy({
                by: ['mood'],
                _count: { mood: true },
            });
            const data = moodCounts.map(entry => ({
                mood: entry.mood,
                count: entry._count.mood,
            }));
            res.json({ success: true, data });
        }
        catch (error) {
            console.error('Error fetching mood summary:', error);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    });
};
exports.registerAnalyticsRoutes = registerAnalyticsRoutes;