const { spawn, execFile } = require("child_process");
const { randomUUID } = require("crypto");

const TIME_LIMIT = 5000;
const MAX_OUTPUT = 10000;

const runCode = (code) =>
  new Promise((resolve, reject) => {
    const name = `run-${randomUUID()}`;
    let output = "";
    let error = "";
    let stopped = "";

    const docker = spawn("docker", [
      "run", "--rm", "-i", "--name", name,
      "--network", "none",
      "--memory", "128m",
      "--cpus", "0.5",
      "--pids-limit", "64",
      "--read-only",
      "--cap-drop", "ALL",
      "--user", "node",
      "node:24-alpine", "node", "-",
    ]);

    const stop = (reason) => {
      if (stopped) return;
      stopped = reason;
      execFile("docker", ["kill", name], () => {});
    };
    const timer = setTimeout(() => stop("Time limit exceeded"), TIME_LIMIT);

    docker.stdout.on("data", (d) => {
      output += d;
      if (output.length > MAX_OUTPUT) stop("Output too long");
    });
    docker.stderr.on("data", (d) => {
      error += d;
      if (error.length > MAX_OUTPUT) stop("Output too long");
    });
    docker.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    docker.on("close", () => {
      clearTimeout(timer);
      resolve({ output: output.slice(0, MAX_OUTPUT), error: stopped || error.slice(0, MAX_OUTPUT) });
    });

    docker.stdin.on("error", () => {});
    docker.stdin.end(code);
  });

module.exports = runCode;