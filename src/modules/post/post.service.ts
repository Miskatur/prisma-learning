import { Post, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const insertIntoDB = async (data: Post): Promise<Post> => {
  const result = await prisma.post.create({
    data,
    include: {
      author: true,
      category: true,
    },
  });
  return result;
};

const getPosts = async (
  options: any
): Promise<{
  result: Post[];
  total: number;
  page: number;
}> => {
  const { sortBy, sortOrder, searchTerm, page, limit } = options;
  const skip = Number(limit) * Number(page) - Number(limit) || 0;
  const take = Number(limit) || 10;

  return await prisma.$transaction(async (tx) => {
    const result = await tx.post.findMany({
      skip,
      take,
      include: {
        author: true,
        category: true,
      },
      orderBy:
        sortBy && sortOrder
          ? {
              [sortBy]: sortOrder,
            }
          : { createdAt: "desc" },
      where: searchTerm && {
        OR: [
          {
            title: {
              contains: searchTerm,
              mode: "insensitive",
            },
          },
          {
            author: {
              name: {
                contains: searchTerm,
                mode: "insensitive",
              },
            },
          },
        ],
      },
    });

    const total = await tx.post.count();
    return {
      result: result,
      total: total,
      page: Number(page),
    };
  });
};

const getPostById = async (postId: number): Promise<Post | null> => {
  const result = await prisma.post.findUnique({
    where: {
      id: postId,
    },
    include: {
      author: true,
      category: true,
    },
  });
  if (!result) {
    throw new Error("Post Not Found");
  }
  return result;
};

const updatePost = async (
  id: number,
  payload: Partial<Post>
): Promise<Post> => {
  const result = await prisma.post.update({
    where: {
      id,
    },
    data: { ...payload, updatedAt: new Date() },
  });
  if (!result) {
    throw new Error("Post Not Found");
  }
  return result;
};

const deletePost = async (id: number): Promise<Post> => {
  const result = await prisma.post.delete({
    where: {
      id,
    },
  });
  if (!result) {
    throw new Error("Post Not Found");
  }
  return result;
};

export const PostService = {
  insertIntoDB,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
};
