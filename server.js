import express from "express";

const app =express();
const PORT = 4000;

app.get("/", (req, res)=>{
    res.send("DevOps CI/CD Pipeline Working");
});

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.get("/api/project", (req, res) => {
  res.json({
    project: "DevOps CI/CD Demo",
    status: "running",
    tools: ["Node.js", "Docker", "Jenkins", "Prometheus", "Grafana"]
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});