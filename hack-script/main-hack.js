/** @param {NS} ns */
/** root 권한이 얻어진 상태로 해킹 해야함*/

export async function main(ns) {
  let scanList = ns.scan();

  for(let scanTarget of scanList) {
    const requiredPortsCount = ns.getServerNumPortsRequired(scanTarget);
    if(ns.hasRootAccess(scanTarget) && requiredPortsCount === 0) {
      return hacking(ns, scanTarget);
    }
  }
}

export async function hacking(ns, target) {
  const moneyThresh = ns.getServerMaxMoney(target);
  const securityThresh = ns.getServerMinSecurityLevel(target);

  while(true) {
    if (ns.getServerSecurityLevel(target) > securityThresh) {
      await ns.weaken(target);
    }
    else if (ns.getServerMoneyAvailable(target) < moneyThresh) {
      await ns.grow(target);
    }
    else {
      await ns.hack(target);
    }
  }
}