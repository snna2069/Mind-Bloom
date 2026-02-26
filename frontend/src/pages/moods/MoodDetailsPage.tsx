// src/pages/moods/MoodDetailsPage.tsx

import { useEffect, useState } from 'react';
import { journalAPI } from '@/api/index';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const moods = [
  { name: 'Happy', color: 'bg-yellow-400', text: 'text-yellow-900' },
  { name: 'Relaxed', color: 'bg-green-400', text: 'text-green-900' },
  { name: 'Confident', color: 'bg-blue-400', text: 'text-blue-900' },
  { name: 'Calm', color: 'bg-gray-400', text: 'text-gray-900' },
  { name: 'Content', color: 'bg-orange-400', text: 'text-orange-900' },
  { name: 'Reflective', color: 'bg-purple-400', text: 'text-purple-900' },
  { name: 'Sad', color: 'bg-blue-600', text: 'text-white' },
  { name: 'Anxious', color: 'bg-red-500', text: 'text-white' },
  { name: 'Frustrated', color: 'bg-red-700', text: 'text-white' },
  { name: 'Bittersweet', color: 'bg-pink-500', text: 'text-white' },
  { name: 'Nostalgic', color: 'bg-indigo-500', text: 'text-white' },
  { name: 'Conflicted', color: 'bg-gray-700', text: 'text-white' },
];

export default function MoodDetailsPage() {
  const [journalEntriesByMood, setJournalEntriesByMood] = useState<{ [mood: string]: any[] }>({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const allEntries = await journalAPI.getAllEntries();
        const moodMap: { [mood: string]: any[] } = {};

        moods.forEach((mood) => {
          moodMap[mood.name] = allEntries.filter((entry) => entry.mood === mood.name);
        });

        setJournalEntriesByMood(moodMap);
      } catch (error) {
        console.error('Error loading journal entries', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-6">
      {/* BACK BUTTON */}
      <div className="flex justify-start mb-6">
        <Button
          className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded shadow"
          onClick={() => navigate('/home')}
        >
          ← Back to Home
        </Button>
      </div>

      {/* PAGE TITLE */}
      <h1 className="text-3xl font-bold mb-8 text-center">Mood Details</h1>

      {/* MOOD CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {moods.map((mood) => (
          <div
            key={mood.name}
            className="p-6 rounded-lg shadow-md bg-white transform transition-transform duration-300 hover:scale-105 hover:shadow-lg"
          >
            {/* Mood Icon */}
            <div
              className={`rounded-full w-20 h-20 flex items-center justify-center text-center font-bold mx-auto ${mood.color} ${mood.text}`}
              style={{
                padding: '6px',
                overflow: 'hidden',
                fontSize: '12px',
                lineHeight: '1.1',
              }}
            >
              {mood.name}
            </div>

            {/* Journal Entries */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2 text-center">Journal Entries</h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-2">
                {journalEntriesByMood[mood.name]?.length ? (
                  journalEntriesByMood[mood.name].map((entry) => (
                    <li key={entry.id}>
                      <div>✏️ {entry.content}</div>
                      {entry.affirmation_content && (
                        <div className="ml-4 text-gray-500 italic text-xs">
                          💬 Affirmation: {entry.affirmation_content}
                        </div>
                      )}
                    </li>
                  ))
                ) : (
                  <li className="italic">No entries yet.</li>
                )}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
