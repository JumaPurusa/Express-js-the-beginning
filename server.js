import express from 'express';
import posts from './routes/posts.js';
import path from 'path';
import logger from './middlewares/logger.js';
import errorHandler from './middlewares/error.js';
import notFound from './middlewares/notFound.js';
import { fileURLToPath } from 'url';

const port = process.env.PORT
 
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
 
// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({extended: false}));

// logger middleware
app.use(logger);

// setup static folder
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/posts', posts);


// not found middleware
app.use(notFound);

// ErrorHandler middleware
app.use(errorHandler);


app.listen(8000, () => console.log(`Server is running on http://localhost:${port}`));