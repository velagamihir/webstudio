const { Pool } = require("pg");
const pool = new Pool({
  user: "dakshina",
  password: "dakshina21144",
  host: "localhost",
  port: 5432,
  database: "postgres",
});
module.exports = pool;
