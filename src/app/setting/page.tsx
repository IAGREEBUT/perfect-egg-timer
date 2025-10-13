import React from 'react';

function Block({ title, image }: { title: string; image: string }) {
  return (
    <div
      className="flex flex-col bg-white rounded-lg shadow-md items-center justify-center gap-1"
      style={{ aspectRatio: '1 / 1' }}
    >
      <img
        src={image}
        alt={title}
        className="w-8 h-8 rounded-full object-cover"
      />
      <h2 className="text-md font-medium text-center">{title}</h2>
    </div>
  );
}

export default function Setting() {
  const countries = [
    {
      id: 1,
      name: 'US',
      image: 'https://flagcdn.com/us.svg',
    },
    {
      id: 2,
      name: 'Canada',
      image: 'https://flagcdn.com/ca.svg',
    },
    {
      id: 3,
      name: 'Europe',
      image: 'https://flagcdn.com/eu.svg',
    },
    {
      id: 4,
      name: 'Australia',
      image: 'https://flagcdn.com/au.svg',
    },
    {
      id: 5,
      name: 'Brazil',
      image: 'https://flagcdn.com/br.svg',
    },
    {
      id: 6,
      name: 'Thailand',
      image: 'https://flagcdn.com/th.svg',
    },
    {
      id: 7,
      name: 'Japan',
      image: 'https://flagcdn.com/jp.svg',
    },
    {
      id: 8,
      name: 'Korea',
      image: 'https://flagcdn.com/kr.svg',
    },
    {
      id: 9,
      name: 'South Africa',
      image: 'https://flagcdn.com/za.svg',
    },
  ];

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
            />
          ))}
        </div>
      </main>
      <nav className="h-16 flex items-center justify-around border-t">
        Bottom Nav
      </nav>
    </div>
  );
}
