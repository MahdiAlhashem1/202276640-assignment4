import test from "node:test";
import assert from "node:assert/strict";
import { calculateSubnet, filterProjects, validateContact, safeRepositoryURL } from "../js/core.js";
import { projects } from "../js/data.js";

test("/24 and non-octet /28 boundaries are calculated correctly", () => {
  const normal = calculateSubnet("192.168.10.42/24");
  assert.deepEqual([normal.network, normal.mask, normal.firstHost, normal.lastHost, normal.last, normal.hosts], ["192.168.10.0", "255.255.255.0", "192.168.10.1", "192.168.10.254", "192.168.10.255", 254]);
  const small = calculateSubnet("10.0.0.18/28");
  assert.deepEqual([small.network, small.last, small.hosts], ["10.0.0.16", "10.0.0.31", 14]);
});
test("/0, /31 and /32 avoid overflow and reserved-address mistakes", () => {
  const world = calculateSubnet("255.255.255.255/0");
  assert.equal(world.network, "0.0.0.0"); assert.equal(world.mask, "0.0.0.0"); assert.equal(world.last, "255.255.255.255"); assert.equal(world.hosts, 4294967294);
  const link = calculateSubnet("192.0.2.1/31");
  assert.deepEqual([link.firstHost, link.lastHost, link.hosts], ["192.0.2.0", "192.0.2.1", 2]);
  const host = calculateSubnet("203.0.113.9/32");
  assert.equal(host.firstHost, host.lastHost); assert.equal(host.mask, "255.255.255.255"); assert.equal(host.hosts, 1);
});
test("every prefix contains its input and has the expected capacity", () => {
  const numeric = value => value.split(".").reduce((total, octet) => total * 256 + Number(octet), 0);
  for (let prefix = 0; prefix <= 32; prefix++) {
    for (const address of ["0.0.0.0", "128.3.129.254", "255.255.255.255"]) {
      const result = calculateSubnet(`${address}/${prefix}`);
      assert.ok(numeric(result.network) <= numeric(address)); assert.ok(numeric(result.last) >= numeric(address));
      assert.equal(numeric(result.last) - numeric(result.network) + 1, 2 ** (32 - prefix));
    }
  }
});
test("invalid and ambiguous IPv4 input is rejected", () => {
  for (const input of ["", "10.0.0/24", "10.0.0.256/24", "10.0.0.1/33", "01.2.3.4/24", "1.2.3.4/01", "1.2.3.4/-1", "<script>/24", "1.2.3.4/24junk"]) assert.throws(() => calculateSubnet(input));
});
test("combined search, category, level and saved filters do not mutate source", () => {
  const original = JSON.stringify(projects);
  assert.equal(filterProjects(projects, {query:" JAVASCRIPT ",category:"Networks",level:"Beginner",savedOnly:true}, ["networking"]).length, 1);
  assert.equal(filterProjects(projects, {category:"Python",level:"Beginner"}).length, 0);
  assert.equal(filterProjects(projects, {sort:"az"})[0].id, "reinforcement");
  assert.equal(JSON.stringify(projects), original);
});
test("contact validation rejects incomplete data and accepts a usable draft", () => {
  assert.equal(Object.keys(validateContact({name:" ", email:"x@", message:"short"})).length, 3);
  assert.deepEqual(validateContact({name:"Visitor", email:"visitor@example.com", message:"I would like to discuss a project."}), {});
});
test("external links accept only HTTPS repositories owned by the expected GitHub user", () => {
  assert.equal(safeRepositoryURL("https://github.com/mahdialhashem1/portfolio", "mahdialhashem1"), "https://github.com/mahdialhashem1/portfolio");
  for (const url of ["javascript:alert(1)","https://github.com.evil.example/mahdialhashem1/x","https://github.com/another/x","http://github.com/mahdialhashem1/x","https://user:pass@github.com/mahdialhashem1/x","https://github.com/mahdialhashem1"]) assert.equal(safeRepositoryURL(url,"mahdialhashem1"),null);
});
