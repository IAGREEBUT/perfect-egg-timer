'use client';

import React from 'react';
import { useState } from 'react';
import { Button } from '@/shared/components/Button/Button';

const countries = [
  {
    id: 1,
    name: 'Australia',
    image: 'https://flagcdn.com/au.svg',
  },
  {
    id: 2,
    name: 'Brazil',
    image: 'https://flagcdn.com/br.svg',
  },
  {
    id: 3,
    name: 'Canada',
    image: 'https://flagcdn.com/ca.svg',
  },
  {
    id: 4,
    name: 'Europe',
    image: 'https://flagcdn.com/eu.svg',
  },
  {
    id: 5,
    name: 'Japan',
    image: 'https://flagcdn.com/jp.svg',
  },
  {
    id: 6,
    name: 'Korea',
    image: 'https://flagcdn.com/kr.svg',
  },
  {
    id: 7,
    name: 'South Africa',
    image: 'https://flagcdn.com/za.svg',
  },
  {
    id: 8,
    name: 'Thailand',
    image: 'https://flagcdn.com/th.svg',
  },
  {
    id: 9,
    name: 'US',
    image: 'https://flagcdn.com/us.svg',
  },
  {
    id: 10,
    name: 'Others',
    image: '',
  },
];

function Block({
  title,
  image,
  selected,
  handleClick,
}: {
  title: string;
  image: string;
  selected: boolean;
  handleClick: () => void;
}) {
  return (
    <button
      className={`flex flex-col items-center justify-center gap-1 rounded-lg shadow-md hover:bg-black/4 transition-colors ${
        selected
          ? 'border-2 border-warning/50 bg-warning/4'
          : 'border-none bg-white'
      }`}
      style={{ aspectRatio: '1 / 1' }}
      onClick={handleClick}
    >
      {image === '' ? (
        <div className="w-1/3 aspect-square rounded-full bg-gray-300" />
      ) : (
        <img
          src={image}
          alt={title}
          className="w-1/3 aspect-square rounded-full object-cover"
        />
      )}
      <h2 className="text-md font-medium text-center">{title}</h2>
    </button>
  );
}

export default function Setting() {
  const [selectedCountry, setSelectedCountry] = useState<string>('');

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="h-20 flex items-center justify-center border-b">
        <h1 className="text-2xl font-bold">Setting</h1>
      </header>
      <main className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-3 gap-2">
          {countries.map(country => (
            <Block
              key={country.id}
              title={country.name}
              image={country.image}
              selected={selectedCountry === country.name}
              handleClick={() => setSelectedCountry(country.name)}
            />
          ))}
        </div>
      </main>
      <nav className="h-22 flex items-center justify-around border-t p-3">
        {selectedCountry && (
          <Button
            variant="contained"
            size="large"
            color="warning"
            label="Next"
            className="w-full h-full"
          />
        )}
      </nav>
    </div>
  );
}
