import { describe, expect, it } from "vitest";
import { compile, type Program } from "./compiler";

const ok = (source: string) => {
  const result = compile(source);
  if ("error" in result) throw new Error(result.error);
  return result as Program;
};

describe("compile", () => {
  it("respects precedence and brackets", () => {
    expect(ok("(x + y) * 2 - 5").output).toBe("55");
    expect(ok("x + y * 2 - 5").output).toBe("45");
    expect(ok("10 - 4 - 3").output).toBe("3");
    expect(ok("-x + 3").output).toBe("-7");
  });

  it("prints floats like Python", () => {
    expect(ok("y / x").output).toBe("2.0");
    expect(ok("1.5 * 2").output).toBe("3.0");
  });

  it("emits three-address steps and folds them", () => {
    const program = ok("(x + y) * 2");
    expect(program.steps).toEqual(["x = 10", "y = 20", "t0 = x add y", "t1 = t0 mul 2", "z = t1", "Dikhao z"]);
    expect(program.optimized).toEqual(["x = 10", "y = 20", "t0 = 30", "t1 = 60", "z = t1", "Dikhao 60"]);
  });

  it.each([
    ["", "Unexpected token ; at line 3"],
    ["x +", "Unexpected token ; at line 3"],
    ["(x + y", "Expected ')' at line 3"],
    ["x y", "Unexpected token y at line 3"],
    ["a + 1", "Variable 'a' used before declaration at line 3"],
    ["constructor", "Variable 'constructor' used before declaration at line 3"],
    ["x / 0", "You can't divide by zero."],
    ["x # 2", "Unknown character '#' at line 3"],
    ["x == 2", "This sketch only does sums: + - * / and brackets."],
  ])("reports %j", (source, error) => {
    expect(compile(source)).toEqual({ error });
  });
});
