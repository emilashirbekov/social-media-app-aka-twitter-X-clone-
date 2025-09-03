import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Request,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';
import JwtAuthenticationGuard from 'src/auth/guards/jwt.auth.guard';

@Controller('posts/:postId/comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @ApiOperation({ summary: 'Create comment for a specific post' })
  @ApiParam({ name: 'postId', description: 'ID of the post', type: String })
  @ApiBody({ type: CreateCommentDto })
  @ApiResponse({ status: 201, description: 'Comment successfully created' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthenticationGuard)
  @Post()
  create(
    @Param('postId') postId: string,
    @Body() createCommentDto: CreateCommentDto,
    @Request() req,
  ) {
    console.log(req.user, 'user object from comment section');
    return this.commentsService.createComment(
      postId,
      createCommentDto,
      req.user.id,
    );
  }

  @ApiOperation({ summary: 'Get all comments for a specific post with pagination' })
  @ApiParam({ name: 'postId', description: 'ID of the post', type: String })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @Get()
  findAll(
    @Param('postId') postId: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNum = page ? parseInt(page, 10) : 1;
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return this.commentsService.findAllComments(postId, pageNum, limitNum);
  }
}
