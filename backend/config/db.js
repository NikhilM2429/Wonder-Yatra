const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'wandarlust_db',
  port: parseInt(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

// Test database connection
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log(' Successfully connected to MySQL database: ' + dbConfig.database);
    connection.release();
  } catch (error) {
    console.warn('\n⚠️  [MySQL Warning]: Could not connect to MySQL database (' + error.message + ').');
    console.warn('   Ensure MySQL Server or XAMPP is running and "wandarlust.sql" has been imported.');
    console.warn('   The REST API and Frontend will continue operating using built-in fallback data until MySQL starts.\n');
  }
})();

module.exports = pool;
