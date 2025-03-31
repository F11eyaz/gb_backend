import { IsOptional, IsBoolean, IsString, IsArray, ValidateNested } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

class PersonalDataDto {
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) phone_check?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) kaspi_kz_check?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) get_contact_check?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) technical_passport_call_check?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) blacklist_check?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) company_recommendations_check?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) has_transport_history?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) are_floors_even?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) is_tent_intact?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) has_seal_cable?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) does_ref_support_mode?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) is_ref_clean_no_smell?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) has_self_writer?: boolean;
  @IsOptional() @IsBoolean() @ApiProperty({ type: Boolean }) is_physical_person?: boolean;
  @IsOptional() @IsString() @ApiProperty({ type: String }) phone_numbers?: string;
}

export class CreateDriverProfileDto {
  @IsOptional()
  @IsArray()
  @ApiProperty({ type: 'array', items: { type: 'string', format: 'binary' } })
  documents?: Express.Multer.File[];

  @IsOptional()
  @ValidateNested()
  @Type(() => PersonalDataDto)
  @ApiProperty({ type: PersonalDataDto })
  personalData?: PersonalDataDto;
}
