import { IsArray, IsNotEmpty, IsString } from "class-validator";

export class CreateDocumentDto {
  @IsNotEmpty()
  offerId: number;

  @IsArray()
  @IsString({ each: true })
  files: string[];
}
