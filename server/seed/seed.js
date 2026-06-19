import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Post from '../models/Post.js';
import Comment from '../models/Comment.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    await Comment.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const users = await User.create([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
      },
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
      },
    ]);
    console.log('Created users');

    // Create posts
    const posts = await Post.create([
      {
        title: 'Getting Started with React and Vite',
        content: `React combined with Vite offers an incredible developer experience. Vite provides lightning-fast hot module replacement and optimized builds.

In this post, we'll explore how to set up a new React project with Vite, configure Tailwind CSS, and build a modern web application. Whether you're a beginner or an experienced developer, this guide will help you get up and running quickly.

Key benefits of using Vite:
- Instant server start
- Lightning fast HMR
- Optimized build output
- Native ES modules support`,
        category: 'Technology',
        author: users[0]._id,
      },
      {
        title: '10 Tips for a Healthy Lifestyle',
        content: `Maintaining a healthy lifestyle doesn't have to be complicated. Small, consistent changes can lead to significant improvements in your overall well-being.

Here are 10 practical tips:
1. Stay hydrated throughout the day
2. Get 7-8 hours of quality sleep
3. Exercise regularly, even if it's just a walk
4. Eat more whole foods and vegetables
5. Limit processed foods and sugar
6. Practice mindfulness and stress management
7. Stay connected with friends and family
8. Take regular breaks from screens
9. Set achievable health goals
10. Celebrate your progress, no matter how small`,
        category: 'Health',
        author: users[1]._id,
      },
      {
        title: 'Exploring the Hidden Gems of Southeast Asia',
        content: `Southeast Asia is a treasure trove of culture, cuisine, and breathtaking landscapes. Beyond the popular tourist destinations lie hidden gems waiting to be discovered.

From the rice terraces of Banaue in the Philippines to the ancient temples of Bagan in Myanmar, this region offers unforgettable experiences for every type of traveler.

Must-visit hidden spots:
- Koh Rong Samloem, Cambodia
- Ninh Binh, Vietnam
- Luang Prabang, Laos
- Raja Ampat, Indonesia
- Hsipaw, Myanmar

Pack light, stay curious, and embrace the adventure!`,
        category: 'Travel',
        author: users[0]._id,
      },
      {
        title: 'The Art of Homemade Pasta',
        content: `There's something magical about making pasta from scratch. The process is therapeutic, and the results are infinitely better than store-bought alternatives.

You'll need just flour, eggs, and a pinch of salt. The key is patience — let the dough rest, roll it thin, and cook it in generously salted water.

Try these classic shapes:
- Tagliatelle with ragu
- Ravioli with ricotta and spinach
- Pappardelle with mushroom sauce
- Agnolotti with butter and sage

Buon appetito!`,
        category: 'Food',
        author: users[2]._id,
      },
      {
        title: 'Building a Successful Startup in 2024',
        content: `Starting a business in today's competitive landscape requires more than just a great idea. You need a solid strategy, the right team, and relentless execution.

Focus on solving real problems for real customers. Validate your idea early, iterate based on feedback, and don't be afraid to pivot when necessary.

Essential steps:
1. Identify a genuine market need
2. Build a minimum viable product (MVP)
3. Gather user feedback early and often
4. Secure funding strategically
5. Scale sustainably

Success is a marathon, not a sprint.`,
        category: 'Business',
        author: users[1]._id,
      },
      {
        title: 'Minimalist Living: Less is More',
        content: `Minimalism isn't about owning nothing — it's about owning what matters. By decluttering your physical and mental space, you create room for what truly brings joy.

Start small: one drawer, one closet, one room at a time. Ask yourself if each item serves a purpose or brings happiness. If not, let it go.

Benefits of minimalist living:
- Reduced stress and anxiety
- More time and energy for passions
- Financial savings
- Environmental impact
- Clearer focus on priorities

Embrace simplicity and discover freedom.`,
        category: 'Lifestyle',
        author: users[2]._id,
      },
    ]);
    console.log('Created posts');

    // Create comments
    await Comment.create([
      {
        text: 'Great introduction to Vite! I switched from CRA last month and never looked back.',
        author: users[1]._id,
        post: posts[0]._id,
      },
      {
        text: 'Could you do a follow-up on state management options?',
        author: users[2]._id,
        post: posts[0]._id,
      },
      {
        text: 'These health tips are so practical. Already started drinking more water!',
        author: users[0]._id,
        post: posts[1]._id,
      },
      {
        text: 'Ninh Binh was absolutely stunning when I visited. Highly recommend!',
        author: users[2]._id,
        post: posts[2]._id,
      },
      {
        text: 'I tried the ravioli recipe — turned out amazing!',
        author: users[1]._id,
        post: posts[3]._id,
      },
      {
        text: 'Solid startup advice. The MVP approach saved our team months of wasted effort.',
        author: users[0]._id,
        post: posts[4]._id,
      },
    ]);
    console.log('Created comments');

    console.log('\n--- Seed Data Summary ---');
    console.log(`Users: ${users.length}`);
    console.log(`Posts: ${posts.length}`);
    console.log('Comments: 6');
    console.log('\nTest Credentials:');
    console.log('  john@example.com / password123');
    console.log('  jane@example.com / password123');
    console.log('  admin@example.com / admin123');
    console.log('\nSeed completed successfully!');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedData();
