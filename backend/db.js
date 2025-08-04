// db.js
import { Pool } from 'pg';

export const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  password: '1234',  
  database: 'likeme',
  port: 5432,
});
