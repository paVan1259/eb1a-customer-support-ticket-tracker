import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Ticket from './models/Ticket.js';

if (!process.env.DEMO_PASSWORD || process.env.DEMO_PASSWORD.length < 12) {
  throw new Error('Set DEMO_PASSWORD (at least 12 characters) in server/.env before seeding.');
}
await mongoose.connect(process.env.MONGODB_URI);
const password = await bcrypt.hash(process.env.DEMO_PASSWORD, 12);
const upsert = async (email, data) => User.findOneAndUpdate({ email }, { $set: { ...data, password } }, { upsert: true, new: true, runValidators: true });
const agent = await upsert('agent@eb1a.demo', { name: 'Alex Morgan', role: 'agent' });
const customer = await upsert('customer@eb1a.demo', { name: 'Jamie Taylor', role: 'customer' });
if (await Ticket.countDocuments({ customer: customer._id }) === 0) {
  await Ticket.create([
    { title: 'Unable to download invoice', description: 'Invoice download returns an error on my account.', customer: customer._id, customerName: customer.name, customerEmail: customer.email, priority: 'High', category: 'Billing', assignedAgent: agent._id, history: [{ actorName: customer.name, action: 'Ticket created', to: 'Open' }] },
    { title: 'Update account email', description: 'Please help update the email address associated with my account.', customer: customer._id, customerName: customer.name, customerEmail: customer.email, priority: 'Low', category: 'Account', status: 'In Progress', assignedAgent: agent._id, history: [{ actorName: customer.name, action: 'Ticket created', to: 'Open' }, { actorName: agent.name, action: 'Status updated', from: 'Open', to: 'In Progress' }] }
  ]);
}
console.log('Demo accounts ready: agent@eb1a.demo and customer@eb1a.demo. Use DEMO_PASSWORD from your local .env.');
await mongoose.disconnect();
