// src/pages/analytics/MoodSummary.tsx
import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MoodProvider } from '@/context/MoodContext';

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7f7f', '#66b3ff', '#cc66ff'];

export default function MoodSummary() {
  const [data, setData] = useState<{ mood: string; count: number }[]>([]);

  useEffect(() => {
    axios
      .get('http://localhost:8080/api/analytics/mood-summary')
      .then((res) => setData(res.data.data))
      .catch((err) => console.error('Failed to fetch mood data:', err));
  }, []);

  const getTopMood = (data: { mood: string; count: number }[]) => {
    if (!data || data.length === 0) return '';
    const top = [...data].sort((a, b) => b.count - a.count)[0];
    return top?.mood || '';
  };

  const renderContent = () => {
    if (data.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center h-80">
          <div className="w-48 h-48 rounded-full border-4 border-dashed border-gray-300 flex items-center justify-center text-center text-gray-500">
            No mood entries yet!<br />Start Journaling
          </div>
        </div>
      );
    }

    return (
      <motion.div
        className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-xl"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex justify-center">
          <PieChart width={400} height={300}>
            <Pie
              data={data}
              dataKey="count"
              nameKey="mood"
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#8884d8"
              label
              isAnimationActive={true}
              animationDuration={800}
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>

        <div className="mt-6 text-center">
          <p className="text-lg font-medium text-gray-700">
            You have been feeling{' '}
            <span className="text-blue-500 font-semibold">
              {getTopMood(data)}
            </span>{' '}
            lately.
          </p>
          <p className="text-md mt-2 italic text-gray-600">
            "You are capable of handling whatever this week throws at you."
          </p>
        </div>
      </motion.div>
    );
  };

  return (
    <MoodProvider>
      <motion.div
        className="flex flex-col items-center justify-center min-h-screen bg-green-100 p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <h2 className="text-2xl font-bold mb-6 text-green-900">
          Mind-Bloom Mood Chart
        </h2>
        {renderContent()}
        <Link to="/home">
          <Button className="mt-6">Back to Home</Button>
        </Link>
      </motion.div>
    </MoodProvider>
  );
}