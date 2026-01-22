import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  UploadedFiles,
  BadRequestException,
  Get,
  Param,
  Res,
  Query,
  Body,
  UseGuards,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { UploadService } from '../service/upload.service';
import { UploadMultipleImagesResponseDto } from '../dto/upload-response.dto';
import { Response } from 'express';
import { existsSync } from 'fs';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

// Configuración de multer para el almacenamiento
const multerConfig = {
  storage: diskStorage({
    destination: (req, file, cb) => {
      const uploadPath = join(process.cwd(), 'src', 'images');
      cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
      const uniqueId = uuidv4();
      const fileExtension = extname(file.originalname);
      cb(null, `${uniqueId}${fileExtension}`);
    },
  }),
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp',
    ];

    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
    if (allowedMimeTypes.includes(file.mimetype)) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-call
      cb(null, true);
    } else {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-call
      cb(
        new BadRequestException(
          'Tipo de archivo no válido. Solo se permiten imágenes',
        ),
        false,
      );
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
};

@ApiHeader({ name: 'Authorization' })
@ApiBearerAuth('access-token')
@ApiTags('Upload')
@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('image')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Carga de archivo' })
  @ApiResponse({ status: 201, description: 'Archivo cargado correctamente' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @UseInterceptors(FileInterceptor('image', multerConfig))
  uploadImage(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No se ha proporcionado ningún archivo');
    }

    return this.uploadService.uploadImage(file);
  }

  @Post('images')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Carga de archivos' })
  @ApiResponse({ status: 201, description: 'Archivos cargados correctamente' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @UseInterceptors(FilesInterceptor('images', 10, multerConfig)) // Máximo 10 archivos
  uploadMultipleImages(
    @UploadedFiles() files: Express.Multer.File[],
  ): UploadMultipleImagesResponseDto {
    if (!files || files.length === 0) {
      throw new BadRequestException('No se han proporcionado archivos');
    }

    return this.uploadService.uploadMultipleImages(files);
  }

  @Get('image/:filename')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Visualiza la imagen' })
  @ApiResponse({
    status: 201,
    description: 'Archivos visualizado correctamente',
  })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  getImage(@Param('filename') filename: string, @Res() res: Response) {
    const filePath = this.uploadService.getFilePath(filename);

    if (!existsSync(filePath)) {
      return res.status(404).json({
        message: 'Imagen no encontrada',
        statusCode: 404,
      });
    }

    return res.sendFile(filePath);
  }

  @Get('info')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'informacion de la imagen' })
  @ApiResponse({
    status: 201,
    description: 'Archivos visualizado correctamente',
  })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  getImageInfo(@Query('url') imageUrl: string) {
    if (!imageUrl) {
      throw new BadRequestException('Se requiere el parámetro "url"');
    }
    return this.uploadService.getImageInfo(imageUrl);
  }

  @Get('view')
  viewImage(@Query('url') imageUrl: string) {
    if (!imageUrl) {
      throw new BadRequestException('Se requiere el parámetro "url"');
    }
    return this.uploadService.viewImage(imageUrl);
  }

  @Get('exists')
  imageExists(@Query('url') imageUrl: string) {
    if (!imageUrl) {
      throw new BadRequestException('Se requiere el parámetro "url"');
    }
    const exists = this.uploadService.imageExists(imageUrl);
    return {
      url: imageUrl,
      exists,
      message: exists ? 'La imagen existe' : 'La imagen no existe',
    };
  }

  @Post('info/multiple')
  getMultipleImagesInfo(@Body() body: { urls: string[] }) {
    if (!body.urls || !Array.isArray(body.urls)) {
      throw new BadRequestException('Se requiere un array de URLs');
    }
    return this.uploadService.getMultipleImagesInfo(body.urls);
  }
}
