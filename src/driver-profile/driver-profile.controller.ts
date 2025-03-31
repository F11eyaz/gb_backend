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
  getFile(@Param('filename') filename, @Res() res: Response) {
    const decodedFilename = decodeURIComponent(filename); // 👈 обязательный шаг

    const filePath = join(__dirname, '..', '..', 'uploads', decodedFilename);

    if (!existsSync(filePath)) {
      throw new NotFoundException('Файл не найден');
    }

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
        documents: {
          type: 'array',
          items: { type: 'string', format: 'binary' },
        },
        personalData: {
          type: 'object',
          properties: {
            phone_check: { type: 'boolean' },
            kaspi_kz_check: { type: 'boolean' },
            get_contact_check: { type: 'boolean' },
            technical_passport_call_check: { type: 'boolean' },
            blacklist_check: { type: 'boolean' },
            company_recommendations_check: { type: 'boolean' },
            are_floors_even: { type: 'boolean' },
            is_tent_intact: { type: 'boolean' },
            has_seal_cable: { type: 'boolean' },
            does_ref_support_mode: { type: 'boolean' },
            is_ref_clean_no_smell: { type: 'boolean' },
            has_self_writer: { type: 'boolean' },
            is_physical_person: { type: 'boolean' },
            phone_numbers: { type: 'string' },
          },
        },
      },
    },
  })
  async create(
    @Body() createDriverProfileDto: CreateDriverProfileDto,
    @UploadedFiles() files: { documents?: Express.Multer.File[] },
    @Query('orderNumber') orderNumber: string,
  ) {
    console.log('Полученные файлы:', files);
    return this.driverProfileService.create(
      createDriverProfileDto,
      files,
      orderNumber,
    );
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
        documents: {
          type: 'array',
          items: { type: 'string', format: 'binary' },
        },
        personalData: {
          type: 'object',
          properties: {
            phone_check: { type: 'boolean' },
            kaspi_kz_check: { type: 'boolean' },
            get_contact_check: { type: 'boolean' },
            technical_passport_call_check: { type: 'boolean' },
            blacklist_check: { type: 'boolean' },
            company_recommendations_check: { type: 'boolean' },
            are_floors_even: { type: 'boolean' },
            is_tent_intact: { type: 'boolean' },
            has_seal_cable: { type: 'boolean' },
            does_ref_support_mode: { type: 'boolean' },
            is_ref_clean_no_smell: { type: 'boolean' },
            has_self_writer: { type: 'boolean' },
            is_physical_person: { type: 'boolean' },
            phone_numbers: { type: 'string' },
          },
        },
      },
    },
  })
  async update(
    @Param('id') id: string,
    @Body() updateDriverProfileDto: UpdateDriverProfileDto,
    @UploadedFiles() files: { documents?: Express.Multer.File[] },
  ) {
    return this.driverProfileService.update(+id, updateDriverProfileDto, files);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.driverProfileService.remove(+id);
  }
}
