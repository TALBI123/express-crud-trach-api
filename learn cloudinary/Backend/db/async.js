const db = require("./connect");
const getPersons = () => {
  return new Promise((res, rej) => {
    db.query("SELECT * FROM persone", (err, result) => {
      if (err) rej(err);
      else res(result);
    });
  });
};
const insertPersone = (body) => {
  const keys = Object.keys(body);
  console.log(body)
  return new Promise((resolve, reject) => {
    db.query(
      `INSERT INTO persone (${keys.join(",")}) VALUES (${keys
        .map(() => "?")
        .join(",")}) `,
      keys.map((key) => body[key]),
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};
module.exports = { getPersons ,insertPersone};
