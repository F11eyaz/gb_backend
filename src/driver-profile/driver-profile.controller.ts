import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseInterceptors,
  UploadedFiles,
  Query,
  NotFoundException,
  Res,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { DriverProfileService } from './driver-profile.service';
import { CreateDriverProfileDto } from './dto/create-driver-profile.dto';
import { UpdateDriverProfileDto } from './dto/update-driver-profile.dto';
import { ApiConsumes, ApiTags, ApiBody } from '@nestjs/swagger';
import { existsSync } from 'fs';
import { join } from 'path';
import { Response } from 'express';

@ApiTags('driver-profile')
@Controller('driver-profile')
export class DriverProfileController {
  constructor(private readonly driverProfileService: DriverProfileService) {}

  @Get(':filename')
  getFile(@Param('filename') filename: string, @Res() res: Response) {
    const filePath = join(__dirname, '..', '..', 'uploads', decodeURIComponent(filename));
    if (!existsSync(filePath)) throw new NotFoundException('Файл не найден');
    return res.sendFile(filePath);
  }

  @Post()
  @UseInterceptors(FileFieldsInterceptor([{ name: 'documents', maxCount: 10 }]))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Создание профиля водителя с загрузкой документов',
    schema: {
      type: 'object',
      properties: {
        documents: { type: 'array', items: { type: 'string', format: 'binary' } },
        personalData: { type: 'object' },
      },
    },
  })
  create(
    @Body() dto: CreateDriverProfileDto,
    @UploadedFiles() files: { documents?: Express.Multer.File[] },
    @Query('orderNumber') orderNumber: string,
  ) {
    return this.driverProfileService.create(dto, files, orderNumber);
  }

  @Get()
  findAll(@Query('orderNumber') orderNumber: string) {
    return this.driverProfileService.findProfile(orderNumber);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.driverProfileService.findOne(+id);
  }

  @Patch(':id')
  @UseInterceptors(FileFieldsInterceptor([{ name: 'documents', maxCount: 10 }]))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Обновление профиля водителя с загрузкой документов',
    schema: {
      type: 'object',
      properties: {
        documents: { type: 'array', items: { type: 'string', format: 'binary' } },
        personalData: { type: 'object' },
      },
    },
  })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateDriverProfileDto,
    @UploadedFiles() files: { documents?: Express.Multer.File[] },
  ) {
    return this.driverProfileService.update(+id, dto, files);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.driverProfileService.remove(+id);
  }
}
