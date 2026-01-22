import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from '../service/auth.service';
import { RegisterUserDto } from '../dto/register-user.dto';
import { LoginUserDto } from '../dto/login-user.dto';
import { Request, Response } from 'express';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  public async registerUser(
    @Body() user: RegisterUserDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const registerResult = await this.authService.registerUser(user);

    response.cookie('refresh_token', registerResult.refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return {
      user: registerResult.user,
      accessToken: registerResult.accessToken,
    };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  public async loginUser(
    @Body() user: LoginUserDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const loginResult = await this.authService.loginUser(user);

    response.cookie('refresh_token', loginResult.refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return { user: loginResult.user, accessToken: loginResult.accessToken };
  }

  @Post('refresh')
  public async refreshAccessToken(@Req() request: Request) {
    const refreshToken = request.cookies['refresh_token'] as string;
    return this.authService.refreshAccessToken(refreshToken);
  }

  @Post('logout')
  @UseGuards(AuthGuard('jwt')) // headers { authorization: 'Bearer <token>' } validacion jwt
  public async logoutUser(@Req() request: Request, @Res() response: Response) {
    const [, accessToken] = request.headers.authorization?.split(' ') ?? [];

    if (accessToken) {
      const payload = this.authService.decodeAccessToken(accessToken);
      await this.authService.logoutUser(payload.sub);
    }

    response.clearCookie('refresh_token');
    return response.json({ message: 'Logged out successfully' });
  }
  @Get('payload')
  @UseGuards(AuthGuard('jwt')) // headers
  public getUserFromJwtfromToken() {
    const user = this.authService.getUserFromJwt();
    return { user };
  }
}
