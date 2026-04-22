import mysql from 'mysql2/promise';

// Create the connection to database
const connection = await mysql.createConnection({
  host      : 'localhost',
  user      : 'root',
  database  : 'db_expressjwt',
  password  : 'abielyusuf10',
  port      : 3307
});

export default connection;