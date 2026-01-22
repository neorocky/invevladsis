import { ApiProperty } from '@nestjs/swagger';

export class UploadImageResponseDto {
  @ApiProperty({ example: 'Imagen subida exitosamente' })
  message: string;

  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890.jpg' })
  fileName: string;

  @ApiProperty({ example: 'mi-imagen.jpg' })
  originalName: string;

  @ApiProperty({ example: 1024000 })
  size: number;

  @ApiProperty({ example: '/images/a1b2c3d4-e5f6-7890-abcd-ef1234567890.jpg' })
  url: string;
}

export class UploadMultipleImagesResponseDto {
  @ApiProperty({ example: '3 imágenes subidas exitosamente' })
  message: string;

  @ApiProperty({
    type: [Object],
    example: [
      {
        fileName: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890.jpg',
        originalName: 'imagen1.jpg',
        size: 1024000,
        url: '/images/a1b2c3d4-e5f6-7890-abcd-ef1234567890.jpg',
      },
    ],
  })
  uploadedFiles: Array<{
    fileName: string;
    originalName: string;
    size: number;
    url: string;
  }>;
}
