import { createApp } from './app.js';

const port = process.env.PORT ?? 3000;

createApp().listen(port, (error) => {
  if (error) throw error;
  console.log(`API en http://localhost:${port}`);
});
