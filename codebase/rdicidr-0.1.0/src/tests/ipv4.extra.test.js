import { IPv4 } from "../lib/ipv4";

test("getBinnary returns the dotted binary representation", () => {
  const ipv4 = new IPv4([192, 168, 100, 14], 20);
  expect(ipv4.getBinnary()).toBe("11000000.10101000.01100100.00001110");
});

test("getOnlyBinnary returns the binary representation without dots", () => {
  const ipv4 = new IPv4([192, 168, 100, 14], 20);
  expect(ipv4.getOnlyBinnary()).toBe("11000000101010000110010000001110");
});

test("getFullAddress caches the computed value", () => {
  const ipv4 = new IPv4([192, 168, 100, 14], 20);
  const first = ipv4.getFullAddress();
  expect(first).toBe(ipv4.getFullAddress());
});

test("setReserved changes the reserved count used by availableCount", () => {
  const ipv4 = new IPv4([192, 168, 100, 14], 20);
  ipv4.setReserved(4);
  expect(ipv4.availableCount()).toBe(4092);
});

test("setSubnetMask updates the mask and resets the cached address", () => {
  const ipv4 = new IPv4([192, 168, 100, 14], 20);
  ipv4.getFullAddress();
  ipv4.setSubnetMask(24);
  expect(ipv4.count()).toBe(256);
  expect(ipv4.fullAddress).toBe("");
});

test("setOctet updates a single octet and resets the cached address", () => {
  const ipv4 = new IPv4([192, 168, 100, 14], 20);
  ipv4.getFullAddress();
  ipv4.setOctet(99, 3);
  expect(ipv4.address).toEqual([192, 168, 100, 99]);
  expect(ipv4.fullAddress).toBe("");
});

test("numberOfPossibleSubnets is calculated from the mask", () => {
  expect(new IPv4([10, 0, 8, 0], 21).numberOfPossibleSubnets()).toBe(512);
  expect(new IPv4([192, 168, 100, 14], 20).numberOfPossibleSubnets()).toBe(
    1024,
  );
});

describe("getClosestPowerOfTwo", () => {
  const ipv4 = new IPv4([10, 0, 8, 0], 21);

  test("rounds a non power of two up to the next power of two", () => {
    expect(ipv4.getClosestPowerOfTwo(5)).toBe(8);
  });

  test("returns the number unchanged when it is already a power of two", () => {
    expect(ipv4.getClosestPowerOfTwo(8)).toBe(8);
  });

  test("returns one unchanged", () => {
    expect(ipv4.getClosestPowerOfTwo(1)).toBe(1);
  });
});

describe("breakIntoSubnets", () => {
  test("breaks a network into the requested number of subnets", () => {
    const ipv4 = new IPv4([10, 0, 8, 0], 21);
    expect(ipv4.breakIntoSubnets(2)).toEqual([
      { networkAddress: "10.0.8.0", netmask: 22, count: 1024 },
      { networkAddress: "10.0.12.0", netmask: 22, count: 1024 },
    ]);
  });

  test("rounds the number of subnets up to the next power of two", () => {
    const ipv4 = new IPv4([10, 0, 8, 0], 21);
    expect(ipv4.breakIntoSubnets(4)).toEqual([
      { networkAddress: "10.0.8.0", netmask: 23, count: 512 },
      { networkAddress: "10.0.10.0", netmask: 23, count: 512 },
      { networkAddress: "10.0.12.0", netmask: 23, count: 512 },
      { networkAddress: "10.0.14.0", netmask: 23, count: 512 },
    ]);
  });

  test("returns an error message when asked for zero subnets", () => {
    const ipv4 = new IPv4([10, 0, 8, 0], 21);
    expect(ipv4.breakIntoSubnets(0)).toEqual(["Can't break into 0 subnets"]);
  });

  test("returns an error message when asked for a negative number of subnets", () => {
    const ipv4 = new IPv4([10, 0, 8, 0], 21);
    expect(ipv4.breakIntoSubnets(-2)).toEqual(["Can't break into -2 subnets"]);
  });
});
