import { Module } from '@nestjs/common';
import { AutoService } from './service/auto.service';
import { AutoController } from './controller/auto.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Auto } from './entity/auto.entity'; // Import your Auto entity if needed
import { AuthModule } from 'src/modules/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Auto]), AuthModule], // Add your Auto entity here if needed
  exports: [AutoService],
  providers: [AutoService],
  controllers: [AutoController],
})
export class AutoModule {}
