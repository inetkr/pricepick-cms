const path = require("path");
// Thư mục cha chứa pricepick-cms-dev / -stg / -prod — tự đúng trên mọi server, mọi user
const BASE = path.resolve(__dirname, "..");

module.exports = {
  apps: [
    {
      name: "pricepick-cms-dev-6001",
      script: "node_modules/.bin/next",
      args: "start -p 6001 -H 127.0.0.1",
      cwd: path.join(BASE, "pricepick-cms-dev"),
      exec_mode: "cluster",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: { NODE_ENV: "production" },
    },
    {
      name: "pricepick-cms-stg-6002",
      script: "node_modules/.bin/next",
      args: "start -p 6002 -H 127.0.0.1",
      cwd: path.join(BASE, "pricepick-cms-stg"),
      exec_mode: "cluster",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: { NODE_ENV: "production" },
    },
    {
      name: "pricepick-cms-prod-6003",
      script: "node_modules/.bin/next",
      args: "start -p 6003 -H 127.0.0.1",
      cwd: path.join(BASE, "pricepick-cms-prod"),
      exec_mode: "cluster",
      instances: 4,
      autorestart: true,
      watch: false,
      max_memory_restart: "2G",
      env: { NODE_ENV: "production" },
    },
  ],
};
