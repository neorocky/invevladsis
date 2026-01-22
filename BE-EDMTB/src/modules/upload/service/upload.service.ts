import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { extname, join } from 'path';
import { existsSync, mkdirSync, statSync } from 'fs';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class UploadService {
  private readonly uploadPath = join(process.cwd(), 'src', 'images');

  constructor() {
    // Asegurar que la carpeta de imágenes existe
    this.ensureUploadDirectoryExists();
  }

  private ensureUploadDirectoryExists(): void {
    if (!existsSync(this.uploadPath)) {
      mkdirSync(this.uploadPath, { recursive: true });
    }
  }

  /**
   * Valida que el archivo sea una imagen válida
   */
  validateImageFile(file: Express.Multer.File): void {
    const allowedMimeTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp',
    ];

    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException(
        'Tipo de archivo no válido. Solo se permiten imágenes (JPEG, PNG, GIF, WebP)',
      );
    }

    // Validar tamaño máximo (5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB en bytes
    if (file.size > maxSize) {
      throw new BadRequestException(
        'El archivo es demasiado grande. Tamaño máximo permitido: 5MB',
      );
    }
  }

  /**
   * Genera un nombre único para el archivo
   */
  generateUniqueFileName(originalName: string): string {
    const fileExtension = extname(originalName);
    const uniqueId = uuidv4();
    return `${uniqueId}${fileExtension}`;
  }

  /**
   * Procesa la subida de una imagen
   */
  uploadImage(file: Express.Multer.File): {
    message: string;
    fileName: string;
    originalName: string;
    size: number;
    url: string;
  } {
    try {
      this.validateImageFile(file);

      // Usar el nombre de archivo que generó multer en el controlador
      const fileName = file.filename;

      return {
        message: 'Imagen subida exitosamente',
        fileName,
        originalName: file.originalname,
        size: file.size,
        url: `/images/${fileName}`, // URL relativa para acceder a la imagen
      };
    } catch (error) {
      throw new BadRequestException(
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        `Error al subir la imagen: ${error.message}`,
      );
    }
  }

  /**
   * Procesa la subida de múltiples imágenes
   */
  uploadMultipleImages(files: Express.Multer.File[]): {
    message: string;
    uploadedFiles: Array<{
      fileName: string;
      originalName: string;
      size: number;
      url: string;
    }>;
  } {
    const uploadedFiles: Array<{
      fileName: string;
      originalName: string;
      size: number;
      url: string;
    }> = [];

    for (const file of files) {
      this.validateImageFile(file);

      // Usar el nombre de archivo que generó multer en el controlador
      const fileName = file.filename;

      uploadedFiles.push({
        fileName,
        originalName: file.originalname,
        size: file.size,
        url: `/images/${fileName}`,
      });
    }

    return {
      message: `${uploadedFiles.length} imágenes subidas exitosamente`,
      uploadedFiles,
    };
  }

  /**
   * Obtiene la ruta completa al directorio de imágenes
   */
  getUploadPath(): string {
    return this.uploadPath;
  }

  /**
   * Obtiene la ruta completa a un archivo específico
   */
  getFilePath(fileName: string): string {
    return join(this.uploadPath, fileName);
  }

  /**
   * Obtiene información de una imagen basada en su URL
   * @param imageUrl URL de la imagen (ej: "/images/filename.jpg")
   * @returns Información de la imagen
   */
  getImageInfo(imageUrl: string): {
    exists: boolean;
    fileName: string;
    filePath: string;
    size?: number;
    mimeType?: string;
    url: string;
  } {
    try {
      // Extraer el nombre del archivo de la URL
      const fileName = this.extractFileNameFromUrl(imageUrl);
      const filePath = this.getFilePath(fileName);

      if (!existsSync(filePath)) {
        return {
          exists: false,
          fileName,
          filePath,
          url: imageUrl,
        };
      }

      // Obtener estadísticas del archivo
      const stats = statSync(filePath);
      const fileExtension = extname(fileName).toLowerCase();

      // Determinar el tipo MIME basado en la extensión
      const mimeType = this.getMimeTypeFromExtension(fileExtension);

      return {
        exists: true,
        fileName,
        filePath,
        size: stats.size,
        mimeType,
        url: imageUrl,
      };
    } catch (error) {
      throw new BadRequestException(
        `Error al obtener información de la imagen: ${(error as Error).message}`,
      );
    }
  }

  /**
   * Visualiza una imagen y devuelve información completa
   * @param imageUrl URL de la imagen
   * @returns Información detallada de la imagen si existe
   */
  viewImage(imageUrl: string): {
    fileName: string;
    originalUrl: string;
    filePath: string;
    size: number;
    mimeType: string;
    createdDate: Date;
    sizeFormatted: string;
  } {
    const imageInfo = this.getImageInfo(imageUrl);

    if (!imageInfo.exists) {
      throw new NotFoundException(
        `La imagen con URL "${imageUrl}" no fue encontrada`,
      );
    }

    const stats = statSync(imageInfo.filePath);

    return {
      fileName: imageInfo.fileName,
      originalUrl: imageUrl,
      filePath: imageInfo.filePath,
      size: imageInfo.size!,
      mimeType: imageInfo.mimeType!,
      createdDate: stats.birthtime,
      sizeFormatted: this.formatFileSize(imageInfo.size!),
    };
  }

  /**
   * Verifica si una imagen existe basada en su URL
   * @param imageUrl URL de la imagen
   * @returns true si la imagen existe, false caso contrario
   */
  imageExists(imageUrl: string): boolean {
    const imageInfo = this.getImageInfo(imageUrl);
    return imageInfo.exists;
  }

  /**
   * Obtiene múltiples imágenes basadas en sus URLs
   * @param imageUrls Array de URLs de imágenes
   * @returns Array con información de cada imagen
   */
  getMultipleImagesInfo(imageUrls: string[]): Array<{
    url: string;
    exists: boolean;
    fileName: string;
    size?: number;
    mimeType?: string;
    error?: string;
  }> {
    const results: Array<{
      url: string;
      exists: boolean;
      fileName: string;
      size?: number;
      mimeType?: string;
      error?: string;
    }> = [];

    for (const url of imageUrls) {
      try {
        const imageInfo = this.getImageInfo(url);
        results.push({
          url,
          exists: imageInfo.exists,
          fileName: imageInfo.fileName,
          size: imageInfo.size,
          mimeType: imageInfo.mimeType,
        });
      } catch (error) {
        results.push({
          url,
          exists: false,
          fileName: '',
          error: (error as Error).message,
        });
      }
    }

    return results;
  }

  /**
   * Extrae el nombre del archivo de una URL
   * @param imageUrl URL de la imagen (ej: "/images/filename.jpg")
   * @returns Nombre del archivo
   */
  private extractFileNameFromUrl(imageUrl: string): string {
    // Remover el prefijo "/images/" de la URL
    const fileName = imageUrl.replace(/^\/images\//, '');

    if (!fileName || fileName === imageUrl) {
      throw new BadRequestException(
        'URL de imagen inválida. Debe tener el formato "/images/filename.ext"',
      );
    }

    return fileName;
  }

  /**
   * Obtiene el tipo MIME basado en la extensión del archivo
   * @param extension Extensión del archivo (con punto)
   * @returns Tipo MIME
   */
  private getMimeTypeFromExtension(extension: string): string {
    const mimeTypes: { [key: string]: string } = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.gif': 'image/gif',
      '.webp': 'image/webp',
    };

    return mimeTypes[extension] || 'application/octet-stream';
  }

  /**
   * Formatea el tamaño del archivo en una cadena legible
   * @param bytes Tamaño en bytes
   * @returns Tamaño formateado (ej: "1.5 MB")
   */
  private formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}
