/** @param {NS} ns */
export async function main(ns) {
  let scanList = ns.scan();
  
  for(let scanTarget of scanList) {
    if(scanTarget === "n00dles") {
      print("find target")
      return await ns.hack(scanTarget);
    }
  }
}