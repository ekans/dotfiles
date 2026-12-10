// Unit tests for the power profile's reading of the power-profiles D-Bus API.
//
//   node --test ~/.config/quickshell/chauvenity/tests/

import { test } from "node:test";
import assert from "node:assert/strict";
import { PROFILES, nextProfile, readProfile, setProfile } from "../powerprofile.mjs";

test("readProfile reads `busctl get-property` and `gdbus monitor` lines", () => {
    assert.equal(readProfile('s "balanced"'), "balanced");
    assert.equal(readProfile('s "power-saver"\n'), "power-saver");
    assert.equal(readProfile("/org/freedesktop/UPower/PowerProfiles: org.freedesktop.DBus.Properties.PropertiesChanged"
        + " ('org.freedesktop.UPower.PowerProfiles', {'ActiveProfile': <'performance'>}, @as [])"), "performance");
    assert.equal(readProfile("/org/freedesktop/UPower/PowerProfiles: org.freedesktop.DBus.Properties.PropertiesChanged"
        + " ('org.freedesktop.UPower.PowerProfiles', {'PerformanceDegraded': <''>, 'ActiveProfile': <'power-saver'>}, @as [])"),
        "power-saver");
});

test("readProfile has no answer for a line that is not a profile", () => {
    assert.equal(readProfile(""), null);
    assert.equal(readProfile("Monitoring signals from all objects owned by org.freedesktop.UPower.PowerProfiles"), null);
    assert.equal(readProfile("The name org.freedesktop.UPower.PowerProfiles is owned by :1.44"), null);
    assert.equal(readProfile("/org/freedesktop/UPower/PowerProfiles: org.freedesktop.DBus.Properties.PropertiesChanged"
        + " ('org.freedesktop.UPower.PowerProfiles', {'ActiveProfileHolds': <@aa{sv} []>}, @as [])"), null);
    assert.equal(readProfile('s "turbo"'), null);
    assert.equal(readProfile("Failed to get property ActiveProfile on interface org.freedesktop.UPower.PowerProfiles"), null);
});

test("nextProfile goes power-saver, balanced, performance and round", () => {
    assert.equal(nextProfile("power-saver"), "balanced");
    assert.equal(nextProfile("balanced"), "performance");
    assert.equal(nextProfile("performance"), "power-saver");
});

test("setProfile writes what readProfile reads back", () => {
    for (const profile of PROFILES) {
        const argv = setProfile(profile);
        assert.deepEqual(argv.slice(0, 2), ["busctl", "set-property"]);
        assert.equal(readProfile(`${argv[argv.length - 2]} "${argv[argv.length - 1]}"`), profile);
    }
});
