import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  IsInt,
  IsDateString,
} from 'class-validator';
export class RegisterUserDto {
  @IsNotEmpty()
  @IsString()
  fullName: string;

  @IsEmail(undefined, { message: 'El correo electrónico debe ser válido.' })
  @IsNotEmpty({ message: 'El correo electrónico no puede estar vacio.' })
  email: string;

  @IsNotEmpty()
  @Matches(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
    message:
      'La contrasena debe tener al menos 8 caracteres, incluyendo mayúsculas, minúsculas, números y un carácter especial.',
  })
  password: string;

  @IsNotEmpty()
  phone: string;

  @IsNotEmpty()
  @IsInt()
  roleId?: number;

  @IsDateString()
  @IsNotEmpty()
  hireDate: Date;
}
