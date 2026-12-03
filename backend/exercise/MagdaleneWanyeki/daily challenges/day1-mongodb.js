require('dotenv').config({ path: '../../../.env' });
const mongoose = require('mongoose');

const pingSchema = new mongoose.Schema(
  {
    source: { type: String, required: true },
    message: { type: String, required: true }
  },
  { timestamps: true }
);

const ChallengePing =
  mongoose.models.ChallengePing || mongoose.model('ChallengePing', pingSchema);

async function runDay1() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing in environment');
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Day 1: Connected to MongoDB Atlas');

  const created = await ChallengePing.create({
    source: 'MagdaleneWanyeki',
    message: 'Day 1 MongoDB Atlas write/read check'
  });

  const found = await ChallengePing.findById(created._id);
  console.log('Day 1 Read back:', {
    id: found._id,
    source: found.source,
    message: found.message,
    createdAt: found.createdAt
  });

  await mongoose.connection.close();
}

runDay1().catch((err) => {
  console.error('Day 1 error:', err.message);
  process.exit(1);
});
