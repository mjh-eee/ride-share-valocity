import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { POPULAR_LOCATIONS, RIDE_TIERS, MOCK_DRIVERS } from './src/data/mockData.js';
import { calculateFare, calculateDistanceKm, estimateDurationMinutes } from './src/lib/fareCalculator.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'Velocity Ride-Share API', time: new Date().toISOString() });
});

// Fare estimate API
app.post('/api/fare-estimate', (req, res) => {
  const { pickup, dropoff, promoCode } = req.body;
  if (!pickup || !dropoff) {
    return res.status(400).json({ error: 'Pickup and dropoff locations required' });
  }

  const estimates = RIDE_TIERS.map((tier) => {
    const calc = calculateFare(pickup, dropoff, tier, promoCode);
    return {
      tier,
      estimate: calc,
    };
  });

  res.json({
    pickup,
    dropoff,
    estimates,
  });
});

// Nearby drivers API
app.get('/api/drivers/nearby', (req, res) => {
  const { lat, lng } = req.query;
  res.json({
    drivers: MOCK_DRIVERS,
    count: MOCK_DRIVERS.length,
    center: {
      lat: lat ? parseFloat(lat as string) : 37.788,
      lng: lng ? parseFloat(lng as string) : -122.401,
    },
  });
});

// Validate promo code
app.post('/api/promo/validate', (req, res) => {
  const { code } = req.body;
  if (!code) {
    return res.status(400).json({ valid: false, message: 'Promo code required' });
  }

  const normalized = code.toUpperCase().trim();
  if (normalized === 'VELOCITY20') {
    return res.json({ valid: true, discountPercent: 20, description: '20% Off Premier Rides' });
  } else if (normalized === 'FIRSTLUX') {
    return res.json({ valid: true, discountPercent: 30, description: '30% Off First Luxury Ride' });
  } else if (normalized === 'VIP50') {
    return res.json({ valid: true, discountPercent: 50, description: '50% VIP Executive Pass' });
  }

  res.status(404).json({ valid: false, message: 'Invalid or expired promo code' });
});

// In Vite development mode vs production
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Velocity Ride-Share Server running at http://0.0.0.0:${PORT}`);
  });
}

start();
