export default async function ServerDemo() {
  const time = new Date().toISOString();
  console.log('Время страницы:', time);

  return (
    <main>
      <h1>Server Component</h1>
      <p>Время на сервере: {time}</p>
    </main>
  );
}
