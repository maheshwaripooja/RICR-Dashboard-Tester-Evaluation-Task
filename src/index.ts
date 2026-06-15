import express from 'express';
import admissionRoutes from './routes/admissionRoutes.js';
import authRoutes from './routes/authRoutes.js'; 

const app = express();
app.use(express.json());

// These lines MUST be here for the server to recognize /api/auth
app.use('/api/admissions', admissionRoutes);
app.use('/api/auth', authRoutes); 

app.listen(5000, () => {
  console.log('Server is running at http://localhost:5000');
});