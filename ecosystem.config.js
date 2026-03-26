module.exports = {
  apps: [
    {
      name: "bdg-backend",
      script: "server.js",
      interpreter: "./node_modules/.bin/babel-node",
      watch: false
    }
  ]
};
