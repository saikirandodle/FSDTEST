// node server 
const express = require('express');

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

// get request to /api/events
app.get('/api/events', (req, res) => {
  // Fetch events from the database or any other source
    const events = [
        { id: 1, name: 'Event 1', date: '2023-01-01' },
        { id: 2, name: 'Event 2', date: '2023-02-01' },
        { id: 3, name: 'Event 3', date: '2023-03-01' },
    ];
    res.json(events);
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 

