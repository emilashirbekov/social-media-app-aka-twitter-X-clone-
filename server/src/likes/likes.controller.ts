import {
  Controller,
  Post,
  Delete,
  Param,
  UseGuards,
  Request,
  Get,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { LikesService } from './likes.service';
import JwtAuthenticationGuard from 'src/auth/guards/jwt.auth.guard';

@ApiTags('likes')
@Controller('likes')
export class LikesController {
  constructor(private readonly likesService: LikesService) {}

  @ApiOperation({ summary: 'Like a post' })
  @ApiResponse({ status: 201, description: 'Post successfully liked' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthenticationGuard)
  @Post(':postId')
  likePost(@Param('postId') postId: string, @Request() req) {
    return this.likesService.likePost(postId, req.user.id);
  }

  @ApiOperation({ summary: 'Unlike a post' })
  @ApiResponse({ status: 200, description: 'Post successfully unliked' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthenticationGuard)
  @Delete(':postId')
  unlikePost(@Param('postId') postId: string, @Request() req) {
    return this.likesService.unlikePost(postId, req.user.id);
  }

  @ApiOperation({ summary: 'Get users who liked a post' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @Get(':postId')
  getPostLikes(
    @Param('postId') postId: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNum = page ? parseInt(page, 10) : 1;
    const limitNum = limit ? parseInt(limit, 10) : 10;
    
    return this.likesService.getPostLikes(postId, pageNum, limitNum);
  }
}