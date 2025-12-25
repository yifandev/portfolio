"use server";

import prisma from "@/prisma/db";

export async function incrementBlogView(blogId: string) {
  try {
    await prisma.blog.update({
      where: { id: blogId },
      data: {
        views: {
          increment: 1,
        },
      },
    });
  } catch (error) {
    console.error("Error incrementing blog view:", error);
  }
}
