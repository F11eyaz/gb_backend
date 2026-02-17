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

  private async saveFiles(files: Express.Multer.File[]) {
    const uploadDir = join(__dirname, '..', '..', 'uploads');
    return Promise.all(
      files.map(async (file) => {
        const fileName = `${Date.now()}-${file.originalname}`;
        const filePath = join(uploadDir, fileName);
        await writeFile(filePath, file.buffer);
        return {
          id: Date.now(),
          fileName,
          path: filePath,
          url: `http://localhost:3003/driver-profile/${encodeURIComponent(fileName)}`,
          uploadedAt: new Date(),
        };
      })
    );
  }

  async create(
    dto: CreateDriverProfileDto,
    files: { documents?: Express.Multer.File[] },
    orderNumber: string,
  ) {
    const personalData = typeof dto.personalData === 'string'
      ? JSON.parse(dto.personalData)
      : dto.personalData || {};
    let profile = this.driverProfileRepository.create({
      orderNumber,
      personalData,
      documents: [],
    });
    profile = await this.driverProfileRepository.save(profile);
    if (files?.documents?.length) {
      const savedFiles = await this.saveFiles(files.documents);
      profile.documents = [...(profile.documents || []), ...savedFiles];
      profile = await this.driverProfileRepository.save(profile);
    }
    return profile;
  }

  findProfile(orderNumber: string) {
    return this.driverProfileRepository.findOne({ where: { orderNumber } });
  }

  async findOne(id: number) {
    const profile = await this.driverProfileRepository.findOne({ where: { id } });
    if (!profile) throw new NotFoundException(`Driver profile #${id} not found`);
    return profile;
  }

  async update(
    id: number,
    dto: UpdateDriverProfileDto,
    files: { documents?: Express.Multer.File[] },
  ) {
    const profile = await this.findOne(id);
    let personalData = dto.personalData;
    if (typeof personalData === 'string') {
      try {
        personalData = JSON.parse(personalData);
      } catch {
        throw new Error('Invalid JSON format for personalData');
      }
    }
    profile.personalData = { ...profile.personalData, ...personalData };
    if (files?.documents?.length) {
      const savedFiles = await this.saveFiles(files.documents);
      profile.documents = [...(profile.documents || []), ...savedFiles];
    }
    return this.driverProfileRepository.save(profile);
  }

  async remove(id: number) {
    const profile = await this.findOne(id);
    await this.driverProfileRepository.remove(profile);
    return { message: `Driver profile #${id} deleted` };
  }
}
