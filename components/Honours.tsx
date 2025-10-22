import React from 'react';
import { Achievement } from '../types';
import { TrophyIcon } from './icons/TrophyIcon';

interface HonoursProps {
  achievements: Achievement[];
}

const Honours: React.FC<HonoursProps> = ({ achievements }) => {
  return (
    <section className="mb-12">
      <h2 className="text-3xl font-bold mb-6">Honours & Achievements</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement, index) => (
          <div key={index} className="bg-bolavision-grey rounded-lg p-6 flex items-center space-x-4 shadow-lg">
            <TrophyIcon className="w-10 h-10 text-bolavision-gold flex-shrink-0" />
            <div>
              <p className="font-bold text-lg">{achievement.title}</p>
              <p className="text-gray-400">{achievement.year}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Honours;
