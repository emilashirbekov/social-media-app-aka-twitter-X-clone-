import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './user/user.module';
import { LikesModule } from './likes/likes.module';
import { PostsModule } from './posts/posts.module';
import { Prisma } from '@prisma/client';
import { PrismaModule } from 'prisma/prisma.module';
import { CommentsModule } from './comments/comments.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    PostsModule,
    LikesModule,
    UsersModule,
    CommentsModule,
  ],
})
export class AppModule {}