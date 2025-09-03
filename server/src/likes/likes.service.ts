import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class LikesService {
  constructor(private prisma: PrismaService) {}

  async likePost(postId: string, userId: string) {
    const post = await this.prisma.post.findUnique({
      where: { id: postId },
    });

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    try {
      const like = await this.prisma.like.create({
        data: {
          postId,
          userId,
        },
      });

      const updatedPost = await this.prisma.post.findUnique({
        where: { id: postId },
        include: {
          author: {
            select: {
              id: true,
              username: true,
              name: true,
              avatar: true,
              verified: true,
            },
          },
          likes: {
            where: { userId },
            select: { id: true },
          },
          _count: {
            select: {
              likes: true,
              comments: true,
            },
          },
        },
      });

      return {
        ...updatedPost,
        isLiked: updatedPost.likes.length > 0,
        likes: undefined, 
      };
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException('Post already liked');
      }
      throw error;
    }
  }

  async unlikePost(postId: string, userId: string) {
    try {
      await this.prisma.like.delete({
        where: {
          userId_postId: {
            userId,
            postId,
          },
        },
      });

      const updatedPost = await this.prisma.post.findUnique({
        where: { id: postId },
        include: {
          author: {
            select: {
              id: true,
              username: true,
              name: true,
              avatar: true,
              verified: true,
            },
          },
          likes: {
            where: { userId },
            select: { id: true },
          },
          _count: {
            select: {
              likes: true,
              comments: true,
            },
          },
        },
      });

      return {
        ...updatedPost,
        isLiked: updatedPost.likes.length > 0,
        likes: undefined,
      };
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException('Like not found');
      }
      throw error;
    }
  }

  async getPostLikes(postId: string, page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    
    const [likes, total] = await Promise.all([
      this.prisma.like.findMany({
        where: { postId },
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              username: true,
              name: true,
              avatar: true,
              verified: true,
            },
          },
        },
        orderBy: { id: 'desc' },
      }),
      this.prisma.like.count({ where: { postId } }),
    ]);

    return {
      likes: likes.map(like => like.user),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }
}