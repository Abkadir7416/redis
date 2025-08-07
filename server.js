import { createClient } from 'redis';

// Create Redis client
const client = createClient(); // Defaults to localhost:6379

// Connect to Redis
client.connect()
  .then(() => console.log("Redis connected"))
  .catch(err => console.error("Redis error", err));

// Set a value
// await client.set('key', 'value');

// Get a value
const val = await client.get('bike:1');
console.log(val); // value

// Delete a key
// await client.del('key');
// ============================================
import express from 'express';

const app = express();

app.get('/data', async (req, res) => {
  const cached = await client.get('name:1');
  if (cached) {
    return res.send(cached); // Return cached response
  }

  // const data = await getFromDatabase(); // Expensive operation
  // await client.setEx('some-data', 3600, JSON.stringify(data)); // Set with 1 hour TTL
  res.json({message: "No cached data found"});
});


app.listen(3000, ()=>{
  console.log(`Server is running on http://localhost:3000`)
})


// ============================================