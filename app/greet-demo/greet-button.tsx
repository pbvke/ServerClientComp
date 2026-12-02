'use client';

import { useState } from 'react';
import { greet } from '../actions';

export default function GreetButton() {
  const [message, setMessage] = useState('');

  return (
    <>
      <button onClick={async () => setMessage(await greet('Студент'))}>Поздороваться</button>
      <p>{message}</p>
    </>
  );
}
