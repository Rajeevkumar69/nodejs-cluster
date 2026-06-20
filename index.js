import expres from "express";


const app = expres();
const arg = process.argv;

app.get("/", (req, res) => {
     res.json({ message: `Hello ChamchamG ${process.pid}` });
})

app.listen(arg[2], () => {
     console.log(`Server is running on port ${arg[2]}`);
})