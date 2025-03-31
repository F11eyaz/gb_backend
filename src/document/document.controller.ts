import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFiles,
  Param,
} from '@nestjs/common';
import { DocumentService } from './document.service';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';

@Controller('document')
export class DocumentController {
  constructor(private readonly documentService: DocumentService) {}

  @Post('upload/:driverProfileId')
  @UseInterceptors(AnyFilesInterceptor())
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        files: {
          type: "array",
          items: {
            type: "string",
            format: "binary",
          },
        },
      },
    },
  })
  async uploadFile(
    @Param('driverProfileId') driverProfileId: string,
    @UploadedFiles() files: Array<Express.Multer.File>
  ) {
    return this.documentService.uploadFiles(+driverProfileId, files);
  }
  
}