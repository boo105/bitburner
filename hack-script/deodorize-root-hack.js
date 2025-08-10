/** @param {NS} ns */
export async function main(ns) {
  let scanList = deepScan(ns);

  for(let scanTarget of scanList) {
    if(!ns.hasRootAccess(scanTarget)) {
      ns.print(scanTarget + " root hack start");
      let requiredPortsCount = ns.getServerNumPortsRequired(scanTarget);
      ns.print("requiredPortsCount : " + requiredPortsCount);
      if(requiredPortssCount === 0) {
        // ns.brutessh(scanTarget);
        ns.nuke(scanTarget);
      }
    }
  }
}

function deepScan(ns) {
  // Default to current hostname if not provided
  // Initial server scan
  let servers = ns.scan(ns.getHostname());
  let current;
  const scanned = [];
  // We stop scanning when there are no new servers
  while (current !== servers.length) {
    // Save the current number of servers found
    current = servers.length;
    for (const s of servers) {
      // Avoid scanning the same server twice
      if (!scanned.includes(s)) {
        // Push newly found servers
        servers.push(...ns.scan(s));
        // Mark this host as scanned
        scanned.push(s);
        // Remove duplicates
        servers = [...new Set(servers)];
      }
    }
  }
  return servers;
}