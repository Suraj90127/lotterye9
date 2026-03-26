// const mysql = require("mysql2/promise");

// const connection = mysql.createPool({
//   host: "82.25.109.201",
//   user: "getlinksdb",
//   password: "getlinksdb",
//   database: "getlinksdb",
// });

// export default connection;
const mysql = require("mysql2/promise");

const connection = mysql.createPool({
  host: "195.35.22.205",
  user: "lotterye9",
  password: "lotterye9data",
  database: "lotterye9",
});

export default connection;
