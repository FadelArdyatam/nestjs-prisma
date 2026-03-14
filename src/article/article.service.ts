import { BadRequestException, Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateArticleDto } from './ArticleDTO/create-article.dto';



@Injectable()
export class ArticleService {
    constructor(
        private prismaService: PrismaService,
    ) { }

    async createArticle(data: CreateArticleDto) {
        const author = await this.prismaService.author.findUnique({
            where: {
                name: data.authorName,
            }
        })


        if (!author) {
            throw new BadRequestException('Author not found')
        }

        return await this.prismaService.article.create({
            data: {
                title: data.title,
                authorId: author.id
            }
        })
    }


    async findAllArticle() {
        return this.prismaService.article.findMany({ include: { author: true } })
    }

    async findOneArticle(id: number) {
        return this.prismaService.article.findFirst({
            where: { id },
            include: { author: true }
        })
    }

    async updateOneArticle(id: number, data: Prisma.ArticleUpdateInput) {
        return this.prismaService.article.update({
            where: { id },
            data: data
        })
    }

    async deleteOneArticle(id: number) {
        return this.prismaService.article.delete({
            where: { id }
        })
    }




}
