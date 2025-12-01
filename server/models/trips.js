import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  name: String,
  cost: Number,
  date: Date,
  location: String
});

const accommodationSchema = new mongoose.Schema({
  name: String,
  type: String,
  cost: Number,
  checkIn: Date,
  checkOut: Date
});

const flightSchema = new mongoose.Schema({
  airline: String,
  flightNumber: String,
  departure: Date,
  arrival: Date,
  from: String,
  to: String,
  cost: Number
});

const tripSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Trip title is required'],
    trim: true
  },
  destination: {
    type: String,
    required: [true, 'Destination is required'],
    trim: true
  },
  description: String,
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required']
  },
  budget: {
    type: Number,
    default: 0,
    min: 0
  },
  travelers: {
    type: Number,
    default: 1,
    min: 1
  },
  status: {
    type: String,
    enum: ['planning', 'booked', 'in-progress', 'completed', 'cancelled'],
    default: 'planning'
  },
  activities: [activitySchema],
  accommodations: [accommodationSchema],
  flights: [flightSchema],
  tags: [String],
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
tripSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Trip', tripSchema);