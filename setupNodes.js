const fs = require("fs");
const numberOfNodes = 5;

function getRandom() {
  return (
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15)
  );
}
function getConfig(nodeNumber) {
  return `

addressindex=1
dbcache=512 
listen=1
port=${8400 + nodeNumber}
rpcallowip=127.0.0.1
rpcport=${7900 + nodeNumber}
rpcpassword=${getRandom()}
rpcuser=${getRandom()}
spentindex=1 
server=1
txindex=1
timestampindex=1
upnp=1
whitelist=127.0.0.1
`;
}

for (let i = 1; i <= numberOfNodes; i++) {
  const config = getConfig(i);

  const dir = "./node_" + i;
  fs.mkdirSync(dir, { recursive: true });

  fs.writeFileSync(dir + "/soteria.conf", config);
}
