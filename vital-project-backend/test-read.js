import fs from 'fs';
import dotenv from 'dotenv';
import path from 'path';

// Explicitly load .env file from the current working directory.
dotenv.config({ path: path.join(process.cwd(), '.env') });

console.log("Working Directory:", process.cwd());
console.log("Contents of .env:");
try {
  const envContents = fs.readFileSync(path.join(process.cwd(), '.env'), 'utf8');
  console.log(envContents);
} catch (err) {
  console.error("Error reading .env file:", err);
}

console.log("Parsed Environment Variables:", process.env);
