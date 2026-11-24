import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

export const mdxOptions = {
  blockJS: true,
  mdxOptions: {
    remarkPlugins: [remarkGfm, remarkMath],
    rehypePlugins: [
      rehypeSlug,
      rehypeKatex,
      [rehypePrettyCode, {
        themes: { light: "github-light", dark: "github-dark" },
        defaultColor: false,
        keepBackground: false,
      }],
    ],
  },
} satisfies NonNullable<MDXRemoteProps["options"]>;
