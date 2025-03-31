import { ApiProperty } from "@nestjs/swagger"

export class CreateOfferDto {
    
    @ApiProperty()
    orderNumber:  string

    @ApiProperty()
    price:  number

    @ApiProperty()
    logist:  string

    @ApiProperty()
    comment:  string

}
