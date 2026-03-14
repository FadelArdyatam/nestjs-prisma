import { Body, Controller, Get, Param, Post, Put, Delete } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ArticleService } from './article.service';
import { CreateArticleDto } from './ArticleDTO/create-article.dto';

@Controller('article')
export class ArticleController {
    constructor(
        private articleService: ArticleService
    ) { }

    @Post()
    createArticle(@Body() data: CreateArticleDto) {
        return this.articleService.createArticle(data)
    }

    @Get()
    findAll() {
        return this.articleService.findAllArticle()
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.articleService.findOneArticle(+id)
    }

    @Put(':id')
    updateOne(@Param('id') id: string, @Body() data: Prisma.ArticleUpdateInput) {
        return `update satu by id ${id} , ${data}`
    }

    @Delete(':id')
    deleteOne(@Param('id') id: string) {
        return `delete by id ${id}`
    }
}
