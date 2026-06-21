/**
 * Returns a skills member object with validated properties.
 * @param {string} name - The member's name.
 * @param {string} role - The member's role.
 * @returns {{ name: string, role: string, joined: string }} The member object.
 * @throws {TypeError} If name or role is not a non-empty string.
 */
function skillsMember(name, role) {
  if (typeof name !== "string" || name.trim().length === 0) {
    throw new TypeError(
      `Expected name to be a non-empty string, got ${typeof name}: ${JSON.stringify(name)}`
    );
  }
  if (typeof role !== "string" || role.trim().length === 0) {
    throw new TypeError(
      `Expected role to be a non-empty string, got ${typeof role}: ${JSON.stringify(role)}`
    );
  }

  return {
    name: name.trim(),
    role: role.trim(),
    joined: new Date().toISOString(),
  };
}

module.exports = { skillsMember };
