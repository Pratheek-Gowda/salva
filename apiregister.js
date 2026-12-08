import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { fullName, email, phone, skills } = req.body;

    // Basic server-side validation
    if (!fullName || !email || !phone || !skills) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    // Connect to Neon using the Vercel environment variable
    const sql = neon(process.env.DATABASE_URL);

    // Insert the volunteer details into the database
    await sql`
      INSERT INTO volunteers (full_name, email, phone, skills)
      VALUES (${fullName.trim()}, ${email.trim()}, ${phone.trim()}, ${skills.trim()})
    `;

    return res.status(200).json({ message: 'Registration successful!' });
  } catch (error) {
    console.error('Database insertion error:', error);
    return res.status(500).json({ error: 'Failed to save registration. Please try again later.' });
  }
}
