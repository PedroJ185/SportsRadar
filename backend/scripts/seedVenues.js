// backend/scripts/seedVenues.js
// Inserts a small set of demo sports venues so the app can be explored
// without a Google Places key. Safe to run multiple times (upsert by name).
require('dotenv').config();
const mongoose = require('mongoose');
const Venue = require('../models/Venue');

const VENUES = [
  {
    name: 'Pavilhão Municipal de Bragança',
    district: 'Bragança',
    type: 'Multiusos',
    address: 'Av. Abade de Baçal, 5300-068 Bragança',
    details: { hasLockerRoom: true, hasShowers: true, hasLighting: true, covered: true, indoor: true, parking: true, surface: 'madeira', lengthMeters: 40, widthMeters: 20, pricePerHour: 20, openingHours: 'Seg–Dom 08:00–23:00' },
  },
  {
    name: 'Padel Club Bragança',
    district: 'Bragança',
    type: 'Padel',
    address: 'Zona Industrial das Cantarias, Bragança',
    details: { hasLockerRoom: true, hasShowers: true, hasLighting: true, covered: true, indoor: true, parking: true, equipmentRental: true, surface: 'relva sintética', lengthMeters: 20, widthMeters: 10, pricePerHour: 16, openingHours: 'Seg–Dom 09:00–23:00' },
  },
  {
    name: 'Campo de Futebol 7 do IPB',
    district: 'Bragança',
    type: 'Futebol',
    address: 'Campus de Santa Apolónia, 5300-253 Bragança',
    details: { hasLockerRoom: true, hasShowers: true, hasLighting: true, parking: true, surface: 'relva sintética', lengthMeters: 60, widthMeters: 40, pricePerHour: 25, openingHours: 'Seg–Sex 09:00–22:00' },
  },
  {
    name: 'Pista de Atletismo de Bragança',
    district: 'Bragança',
    type: 'Atletismo',
    address: 'Estádio Municipal, Bragança',
    details: { hasLockerRoom: true, hasShowers: true, hasLighting: true, parking: true, surface: 'tartan', pricePerHour: 5, openingHours: 'Seg–Sáb 07:00–21:00' },
  },
  {
    name: 'Complexo Desportivo do Porto',
    district: 'Porto',
    type: 'Futsal',
    address: 'Rua do Desporto, Porto',
    details: { hasLockerRoom: true, hasShowers: true, hasLighting: true, covered: true, indoor: true, surface: 'vinil', lengthMeters: 40, widthMeters: 20, pricePerHour: 30, openingHours: 'Seg–Dom 08:00–24:00' },
  },
  {
    name: 'Ténis Clube de Vila Real',
    district: 'Vila Real',
    type: 'Ténis',
    address: 'Vila Real',
    details: { hasLockerRoom: true, hasLighting: true, parking: true, equipmentRental: true, surface: 'terra batida', lengthMeters: 24, widthMeters: 11, pricePerHour: 12, openingHours: 'Seg–Dom 08:00–22:00' },
  },
];

async function run() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is required (see backend/.env.example)');
  }
  await mongoose.connect(process.env.MONGODB_URI);
  for (const v of VENUES) {
    await Venue.updateOne({ name: v.name }, { $set: { ...v, rentable: true } }, { upsert: true });
  }
  console.log(`Seeded ${VENUES.length} venues. Total in collection: ${await Venue.countDocuments()}`);
  await mongoose.disconnect();
}

run().catch(async (err) => {
  console.error('Seed failed:', err.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
