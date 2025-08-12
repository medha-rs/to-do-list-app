// Utility to get the tasks collection from req or direct db
const getTasksCollection = (db) => {
  return db.collection('tasks');
};

module.exports = { getTasksCollection };
