import type { ReactNode } from "react";
import { projectBodies } from "@/content/project-bodies";

/**
 * Returns the pre-compiled MDX body component for a project.
 * Pre-compiling at build time avoids both runtime filesystem reads and
 * dynamic eval/Function calls disallowed on Cloudflare Workers.
 */
export async function renderProjectBody(bodyPath: string): Promise<ReactNode> {
  const Content = projectBodies[bodyPath];
  if (typeof Content !== "function") {
    throw new Error(`Invalid content: content/${bodyPath} could not be found in projectBodies.`);
  }

  return <Content />;
}
