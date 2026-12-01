
const { getDB } = require("../config/db");

function usersCollection() {
  return getDB().collection("users");
}

module.exports = usersCollection;
