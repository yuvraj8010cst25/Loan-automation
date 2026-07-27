const { spawn } = require("child_process");
const fs = require("fs");

function startTunnel() {
  console.log("🚀 Starting persistent localtunnel keeper...");
  const child = spawn("npx", ["localtunnel", "--port", "3000", "--subdomain", "apex-loan-dsa-platform"], {
    shell: true,
  });

  child.stdout.on("data", (data) => {
    const output = data.toString();
    console.log(output);
    fs.writeFileSync("tunnel_url.txt", output);
  });

  child.stderr.on("data", (data) => {
    console.error(data.toString());
  });

  child.on("close", (code) => {
    console.log(`Tunnel closed with code ${code}. Restarting in 2 seconds...`);
    setTimeout(startTunnel, 2000);
  });
}

startTunnel();
