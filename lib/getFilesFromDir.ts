import { readdir } from "fs/promises";
import path from "path";

async function getFilesFromDir(dir: string[]): Promise<string[]> {
  const relativePath = dir[0] === "content" ? dir.slice(1) : dir;
  const directoryPath = path.join(
    process.cwd(),
    "content",
    ...relativePath
  );
  return readdir(directoryPath);
}

export default getFilesFromDir;
