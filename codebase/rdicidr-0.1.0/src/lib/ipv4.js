// Convert a 32-bit integer into its dotted-decimal representation, e.g.
// 3232235520 -> "192.168.100.0".
const intToDottedOctets = (value) => {
  return (value >>> 0)
    .toString(2)
    .padStart(32, "0")
    .match(/.{1,8}/g)
    .map((octet) => parseInt(octet, 2))
    .join(".");
};

class IPv4 {
  constructor(address, mask) {
    this.address = address;
    this.mask = parseInt(mask);
    this.fullAddress = "";
    this.reserved = 2;
  }

  // Netmask for the current prefix length as a 32-bit integer.
  getNetmaskInt() {
    return parseInt((1 << (32 - this.mask)).toString(2).padStart(32, "1"), 2);
  }

  octetsBinary() {
    return this.address.map((octet) => octet.toString(2).padStart(8, "0"));
  }

  setReserved(reserved) {
    this.reserved = reserved;
  }

  setSubnetMask(mask) {
    this.mask = mask;
    this.fullAddress = "";
  }

  setOctet(octet, index) {
    this.address[index] = octet;
    this.fullAddress = "";
  }

  getBinnary() {
    return this.octetsBinary().join(".");
  }

  getOnlyBinnary() {
    return this.octetsBinary().join("");
  }

  getFullAddress() {
    if (this.fullAddress !== "") {
      return this.fullAddress;
    }
    this.fullAddress = parseInt(
      this.getBinnary().replace(/\./g, "").padStart(32, "0"),
      2
    );
    return this.fullAddress;
  }

  networkAddress() {
    const fullAddress = this.getFullAddress();
    const netmask = this.getNetmaskInt();
    return intToDottedOctets(fullAddress & netmask);
  }

  firstUsableAddress(reserved = 0) {
    const fullAddress = this.getFullAddress();
    const netmask = this.getNetmaskInt();
    return intToDottedOctets((fullAddress & netmask) + 1 + reserved);
  }

  lastUsableAddress() {
    const fullAddress = this.getFullAddress();
    const netmask = this.getNetmaskInt();
    const broadcast = ~(netmask >>> 0);
    return intToDottedOctets(((fullAddress | broadcast) >>> 0) - 1);
  }

  broadcastAddress() {
    const fullAddress = this.getFullAddress();
    const netmask = this.getNetmaskInt();
    const broadcast = ~(netmask >>> 0);
    return intToDottedOctets(fullAddress | broadcast);
  }

  netmask() {
    return intToDottedOctets(this.getNetmaskInt());
  }

  count() {
    const count = parseInt((1 << (32 - this.mask)).toString(2), 2);
    return count;
  }

  availableCount(reserved = this.reserved) {
    return this.count() - reserved;
  }

  getClosestPowerOfTwo(number) {
    let strNumber = (+number).toString(2);
    let len = strNumber.length;
    let masking = parseInt(strNumber.substring(1), 2) >>> 0;
    if (masking > 0) {
      return (1 << len) >>> 0;
    }
    return number;
  }

  breakIntoSubnets(number) {
    if (this.numberOfPossibleSubnets < number || number <= 0) {
      return [`Can't break into ${number} subnets`];
    }
    let subnets = [];
    let closestNumber = +this.getClosestPowerOfTwo(number); //e.g. 8 - 1000
    let len = (+closestNumber).toString(2).length - 1; // to get the max number of elements for the next power of two.
    let additionalMask =
      (parseInt("1".repeat(len), 2) << (32 - this.mask - len)) >>> 0; // e.g. 111 if we have number be 8
    const netmask = this.getNetmaskInt(); // the current netmask in binary
    const newNetmask = this.mask + len;
    let maxNetmask = (netmask | additionalMask) >>> 0;
    let currentSubnet = netmask;
    let currentOctets = this.address;
    while (currentSubnet <= maxNetmask) {
      let currIpv4 = new IPv4(currentOctets, newNetmask);
      subnets.push({
        networkAddress: currIpv4.networkAddress(),
        netmask: newNetmask,
        count: currIpv4.count(),
      });
      currentSubnet += currIpv4.count();
      const nextSubnet =
        parseInt(currIpv4.getOnlyBinnary(), 2) + currIpv4.count();
      const strCurrentOctets = nextSubnet
        .toString(2)
        .padStart(32, "0")
        .match(/.{1,8}/g);
      currentOctets = strCurrentOctets.map((octet) => {
        return parseInt(octet, 2);
      });
    }
    return subnets;
  }

  numberOfPossibleSubnets() {
    return 2 ** (30 - this.mask);
  }
}

export { IPv4 };
