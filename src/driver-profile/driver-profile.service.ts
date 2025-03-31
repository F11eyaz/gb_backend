import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DriverProfile } from './entities/driver-profile.entity';
import { CreateDriverProfileDto } from './dto/create-driver-profile.dto';
import { UpdateDriverProfileDto } from './dto/update-driver-profile.dto';
import { writeFile } from 'fs/promises';
import { join } from 'path';

@Injectable()
export class DriverProfileService {
  constructor(
    @InjectRepository(DriverProfile)
    private readonly driverProfileRepository: Repository<DriverProfile>,
  ) {}

  async uploadFiles(driverProfileId: number, files: Express.Multer.File[]) {
    const profile = await this.findOne(driverProfileId);
    const uploadDir = join(__dirname, '..', '..', 'uploads');
    const savedFiles = [];

    for (const file of files) {
      const fileName = `${Date.now()}-${file.originalname}`
      const filePath = join(uploadDir, fileName);
      await writeFile(filePath, file.buffer);
      savedFiles.push({
        id: Date.now(),
        fileName: fileName,
        path: filePath,
        url: `http://localhost:3003/driver-profile/${encodeURIComponent(fileName)}`,
        uploadedAt: new Date(),
      });
    }

    // Добавляем новые файлы в существующий массив, а не заменяем его
    profile.documents = [...(profile.documents || []), ...savedFiles];

    return this.driverProfileRepository.save(profile);
  }

  async create(
    createDriverProfileDto: CreateDriverProfileDto,
    files: { documents?: Express.Multer.File[] },
    orderNumber: string,
  ) {
    console.log(orderNumber)
    const newProfile = this.driverProfileRepository.create({
      orderNumber,
      personalData:
        typeof createDriverProfileDto.personalData === 'string'
          ? JSON.parse(createDriverProfileDto.personalData)
          : createDriverProfileDto.personalData || {},
      documents: [],
    });

    let savedProfile = await this.driverProfileRepository.save(newProfile);

    if (files?.documents?.length) {
      savedProfile = await this.uploadFiles(savedProfile.id, files.documents);
    }

    return savedProfile;
  }

  async findProfile(orderNumber: string) {
    return this.driverProfileRepository.findOne({where: {orderNumber}});
  }

  async findOne(id: number) {
    const profile = await this.driverProfileRepository.findOne({
      where: { id },
    });
    if (!profile)
      throw new NotFoundException(`Driver profile #${id} not found`);
    return profile;
  }

  async update(
    id: number,
    updateDriverProfileDto: UpdateDriverProfileDto,
    files: { documents?: Express.Multer.File[] },
  ) {
    const profile = await this.findOne(id);

    // Проверяем, является ли personalData строкой и парсим
    let parsedPersonalData = updateDriverProfileDto.personalData;
    if (typeof parsedPersonalData === 'string') {
      try {
        parsedPersonalData = JSON.parse(parsedPersonalData);
      } catch (error) {
        throw new Error('Invalid JSON format for personalData');
      }
    }

    // Обновляем personalData
    profile.personalData = {
      ...profile.personalData,
      ...parsedPersonalData,
    };

    // Сохраняем обновленные данные профиля
    const updatedProfile = await this.driverProfileRepository.save(profile);

    // Загружаем файлы, если они есть
    if (files?.documents?.length) {
      await this.uploadFiles(updatedProfile.id, files.documents);
    }

    return updatedProfile;
  }

  async remove(id: number) {
    const profile = await this.findOne(id);
    await this.driverProfileRepository.remove(profile);
    return { message: `Driver profile #${id} deleted` };
  }
}
