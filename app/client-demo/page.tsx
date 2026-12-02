'use client';

import { useState } from 'react';

export default function ClientDemo() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <h1>Client Component</h1>
      <button onClick={() => setCount(count + 1)}>Кликов: {count}</button>
    </main>
  );
}
