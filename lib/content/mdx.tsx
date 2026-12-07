import { readFile } from "node:fs/promises";
import path from "node:path";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import type { ReactNode } from "react";

/**
 * Compiles a project body at build time. The heading check is deliberate: a
 * project record without a limitations section is not a record, it is an
 * advert, so the build refuses it.
 */
export async function renderProjectBody(bodyPath: string): Promise<ReactNode> {
  const absolutePath = path.join(process.cwd(), "content", bodyPath);
  const source = await readFile(absolutePath, "utf8");

  if (!/^##\s+Limitations and open questions\s*$/m.test(source)) {
    throw new Error(
      `Invalid content: content/${bodyPath} must include a "## Limitations and open questions" section. Every project record states its caveats.`,
    );
  }

  if (!/^##\s+Problem\s*$/m.test(source)) {
    throw new Error(`Invalid content: content/${bodyPath} must include a "## Problem" section.`);
  }

  const compiled = await evaluate(source, {
    ...runtime,
    development: false,
  });

  const Content = compiled.default;
  return <Content />;
}
