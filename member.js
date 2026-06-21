/**
 * Represents a skills member with profile management capabilities.
 */
class SkillsMember {
  constructor(name, skills = []) {
    if (typeof name !== "string" || name.trim().length === 0) {
      throw new TypeError("Name must be a non-empty string");
    }
    this.name = name.trim();
    this.skills = [...skills];
    this.active = true;
  }

  addSkill(skill) {
    if (typeof skill !== "string" || skill.trim().length === 0) {
      throw new TypeError("Skill must be a non-empty string");
    }
    const trimmed = skill.trim();
    if (!this.skills.includes(trimmed)) {
      this.skills.push(trimmed);
    }
    return this;
  }

  removeSkill(skill) {
    const index = this.skills.indexOf(skill);
    if (index !== -1) {
      this.skills.splice(index, 1);
    }
    return this;
  }

  hasSkill(skill) {
    return this.skills.includes(skill);
  }

  getSkillCount() {
    return this.skills.length;
  }

  deactivate() {
    this.active = false;
    return this;
  }

  activate() {
    this.active = true;
    return this;
  }

  isActive() {
    return this.active;
  }

  toJSON() {
    return {
      name: this.name,
      skills: [...this.skills],
      active: this.active,
    };
  }
}

/**
 * Creates a new SkillsMember from a plain object.
 */
function fromJSON(obj) {
  if (!obj || typeof obj.name !== "string") {
    throw new TypeError("Invalid member data");
  }
  const member = new SkillsMember(obj.name, obj.skills || []);
  if (obj.active === false) {
    member.deactivate();
  }
  return member;
}

module.exports = { SkillsMember, fromJSON };
