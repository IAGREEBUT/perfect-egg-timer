import React from 'react';

export default function Page() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="h-14 flex items-center justify-center border-b">
        Header
      </header>
      <main className="flex-1 overflow-y-auto p-4">Content</main>
      <nav className="h-16 flex items-center justify-around border-t">
        Bottom Nav
      </nav>
    </div>
  );
}
