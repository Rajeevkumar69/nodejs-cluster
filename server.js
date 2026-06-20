import cluster from "node:cluster";
import express from "express";
import os from 'os';

const totalCpu = os.cpus().length;
const arg = process.argv;


if (cluster.isPrimary) {
     console.log(`Primary PID: ${process.pid}`);

     for (let i = 0; i < totalCpu; i++) {
          cluster.fork();
     }
} else {
     const app = express();

     app.get("/", (req, res) => {
          res.json({ message: `Hello ChamchamG ${process.pid}` })
     });

     app.listen(arg[2], () => {
          console.log(`Server is running on port ${arg[2]}`);
     })
}