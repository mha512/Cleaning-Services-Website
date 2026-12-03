const app = require('../server/server');

module.exports = async (req, res) => {
  await app.init();
  return app(req, res);
};
