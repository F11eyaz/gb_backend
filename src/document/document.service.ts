import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Document } from './entities/document.entity';
import { join } from 'path';
import { writeFile } from 'fs/promises';

@Injectable()
export class DocumentService {
  constructor(
    @InjectRepository(Document)
    private readonly documentRepository: Repository<Document>,
  ) {}

  async uploadFiles(driverProfileId: number, files: Array<Express.Multer.File>) {
    const savedFiles = [];

    for (const file of files) {
      const filePath = join(
        __dirname,
        '..',
        '..',
        'uploads',
        file.originalname,
      );
      await writeFile(filePath, file.buffer);

      const document = this.documentRepository.create({
        filename: file.originalname,
        path: filePath,
      });

      savedFiles.push(await this.documentRepository.save(document));
    }

    return savedFiles;
  }
}
