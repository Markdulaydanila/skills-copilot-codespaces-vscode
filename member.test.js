const { SkillsMember, fromJSON } = require("./member");

describe("SkillsMember", () => {
  describe("constructor", () => {
    it("creates a member with a name and empty skills", () => {
      const member = new SkillsMember("Alice");
      expect(member.name).toBe("Alice");
      expect(member.skills).toEqual([]);
      expect(member.active).toBe(true);
    });

    it("creates a member with initial skills", () => {
      const member = new SkillsMember("Bob", ["JavaScript", "Python"]);
      expect(member.skills).toEqual(["JavaScript", "Python"]);
    });

    it("trims whitespace from name", () => {
      const member = new SkillsMember("  Charlie  ");
      expect(member.name).toBe("Charlie");
    });

    it("does not mutate the input skills array", () => {
      const input = ["Go"];
      const member = new SkillsMember("Dave", input);
      member.addSkill("Rust");
      expect(input).toEqual(["Go"]);
    });

    it("throws TypeError for empty name", () => {
      expect(() => new SkillsMember("")).toThrow(TypeError);
    });

    it("throws TypeError for whitespace-only name", () => {
      expect(() => new SkillsMember("   ")).toThrow(TypeError);
    });

    it("throws TypeError for non-string name", () => {
      expect(() => new SkillsMember(42)).toThrow(TypeError);
    });
  });

  describe("addSkill", () => {
    it("adds a new skill", () => {
      const member = new SkillsMember("Alice");
      member.addSkill("TypeScript");
      expect(member.skills).toContain("TypeScript");
    });

    it("does not add duplicate skills", () => {
      const member = new SkillsMember("Alice", ["JavaScript"]);
      member.addSkill("JavaScript");
      expect(member.skills).toEqual(["JavaScript"]);
    });

    it("trims whitespace from skill name", () => {
      const member = new SkillsMember("Alice");
      member.addSkill("  React  ");
      expect(member.skills).toContain("React");
    });

    it("returns the member instance for chaining", () => {
      const member = new SkillsMember("Alice");
      const result = member.addSkill("Node");
      expect(result).toBe(member);
    });

    it("throws TypeError for empty string skill", () => {
      const member = new SkillsMember("Alice");
      expect(() => member.addSkill("")).toThrow(TypeError);
    });

    it("throws TypeError for non-string skill", () => {
      const member = new SkillsMember("Alice");
      expect(() => member.addSkill(123)).toThrow(TypeError);
    });
  });

  describe("removeSkill", () => {
    it("removes an existing skill", () => {
      const member = new SkillsMember("Alice", ["JavaScript", "Python"]);
      member.removeSkill("JavaScript");
      expect(member.skills).toEqual(["Python"]);
    });

    it("does nothing when removing a non-existent skill", () => {
      const member = new SkillsMember("Alice", ["JavaScript"]);
      member.removeSkill("Go");
      expect(member.skills).toEqual(["JavaScript"]);
    });

    it("returns the member instance for chaining", () => {
      const member = new SkillsMember("Alice");
      const result = member.removeSkill("whatever");
      expect(result).toBe(member);
    });
  });

  describe("hasSkill", () => {
    it("returns true for an existing skill", () => {
      const member = new SkillsMember("Alice", ["JavaScript"]);
      expect(member.hasSkill("JavaScript")).toBe(true);
    });

    it("returns false for a non-existent skill", () => {
      const member = new SkillsMember("Alice", ["JavaScript"]);
      expect(member.hasSkill("Python")).toBe(false);
    });
  });

  describe("getSkillCount", () => {
    it("returns 0 for a member with no skills", () => {
      const member = new SkillsMember("Alice");
      expect(member.getSkillCount()).toBe(0);
    });

    it("returns the correct count after adding skills", () => {
      const member = new SkillsMember("Alice", ["JS", "TS", "Go"]);
      expect(member.getSkillCount()).toBe(3);
    });
  });

  describe("activate / deactivate / isActive", () => {
    it("starts as active", () => {
      const member = new SkillsMember("Alice");
      expect(member.isActive()).toBe(true);
    });

    it("can be deactivated", () => {
      const member = new SkillsMember("Alice");
      member.deactivate();
      expect(member.isActive()).toBe(false);
    });

    it("can be reactivated", () => {
      const member = new SkillsMember("Alice");
      member.deactivate();
      member.activate();
      expect(member.isActive()).toBe(true);
    });

    it("deactivate returns the member for chaining", () => {
      const member = new SkillsMember("Alice");
      expect(member.deactivate()).toBe(member);
    });

    it("activate returns the member for chaining", () => {
      const member = new SkillsMember("Alice");
      expect(member.activate()).toBe(member);
    });
  });

  describe("toJSON", () => {
    it("returns a plain object representation", () => {
      const member = new SkillsMember("Alice", ["JS"]);
      const json = member.toJSON();
      expect(json).toEqual({ name: "Alice", skills: ["JS"], active: true });
    });

    it("returns a copy of skills (not a reference)", () => {
      const member = new SkillsMember("Alice", ["JS"]);
      const json = member.toJSON();
      json.skills.push("Go");
      expect(member.skills).toEqual(["JS"]);
    });
  });
});

describe("fromJSON", () => {
  it("creates a member from a valid JSON object", () => {
    const member = fromJSON({ name: "Alice", skills: ["JS"], active: true });
    expect(member).toBeInstanceOf(SkillsMember);
    expect(member.name).toBe("Alice");
    expect(member.skills).toEqual(["JS"]);
    expect(member.isActive()).toBe(true);
  });

  it("creates an inactive member when active is false", () => {
    const member = fromJSON({ name: "Bob", skills: [], active: false });
    expect(member.isActive()).toBe(false);
  });

  it("defaults skills to empty array when not provided", () => {
    const member = fromJSON({ name: "Charlie" });
    expect(member.skills).toEqual([]);
  });

  it("throws TypeError for null input", () => {
    expect(() => fromJSON(null)).toThrow(TypeError);
  });

  it("throws TypeError for missing name", () => {
    expect(() => fromJSON({ skills: ["JS"] })).toThrow(TypeError);
  });

  it("round-trips through toJSON and fromJSON", () => {
    const original = new SkillsMember("Eve", ["Rust", "Zig"]);
    original.deactivate();
    const restored = fromJSON(original.toJSON());
    expect(restored.toJSON()).toEqual(original.toJSON());
  });
});
