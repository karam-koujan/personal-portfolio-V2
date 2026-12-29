import matter from "gray-matter";
import { readFile } from "fs/promises";
import path from "path";

export interface MdFile<T = Record<string, unknown>> {
  data: T;
  content: string;
}

const parseMdFileToObj = async <T = Record<string, unknown>>(
  filePath: string[]
): Promise<MdFile<T>> => {
  const relativePath =
    filePath[0] === "content" ? filePath.slice(1) : filePath;
  const mdData = await readFile(
    path.join(process.cwd(), "content", ...relativePath),
    "utf8"
  );
  const { data, content } = matter(mdData);
  return { data: data as T, content };
};

export default parseMdFileToObj;
