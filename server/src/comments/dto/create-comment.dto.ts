import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({ description: 'Comment text', example: 'Hello world!' })
  @IsNotEmpty()
  @IsString()
  content: string;

  @ApiPropertyOptional({
    description: 'image URL',
    example:
      'https://images.cults3d.com/dC4ldG9Q5O4sZ1Rdl4gGeZKT2rs=/516x516/filters:no_upscale()/https://fbi.cults3d.com/uploaders/18671588/illustration-file/4708afa8-1d45-49a3-8e4c-cc6fdd08115e/JANE-DOE.jpg',
  })
  @IsOptional()
  @IsString()
  imageUrl?: string;
}
