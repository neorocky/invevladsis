import { Body, Controller, HttpStatus, Post } from '@nestjs/common';
import { UserService } from '../service/user.service';
import { RegisterUserDto } from '../../dto/register-user.dto';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RegisterUserExample } from '../api/RegisterUser.api';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiOperation({ summary: 'Crea un nuevo usuario en el sistema' })
  @ApiBody({
    type: RegisterUserDto,
    description: 'Datos del usuario a registrar',
    examples: RegisterUserExample,
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Usuario creado exitosamente',
  })
  public async create(@Body() createUser: RegisterUserDto) {
    return this.userService.createUser(createUser);
  }
}
