import {
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  Scope,
} from '@nestjs/common';
import { UserService } from '../user/service/user.service';
import { JwtService } from '@nestjs/jwt';
import { compareSync, genSaltSync, hashSync } from 'bcryptjs';
import { JwtPayload } from '../type/jwt-payload.type';
import { RegisterUserDto } from '../dto/register-user.dto';
import { LoginUserDto } from '../dto/login-user.dto';
import { REQUEST } from '@nestjs/core';
import { Request } from 'express';

@Injectable({ scope: Scope.REQUEST })
export class AuthService {
  static getUserFromJwt() {
    throw new Error('Method not implemented.');
  }
  constructor(
    @Inject(REQUEST) private request: Request,
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  public async registerUser(registerUser: RegisterUserDto) {
    const { password, ...user } = registerUser;

    try {
      const salt = genSaltSync(12);
      const hashPassword = hashSync(password, salt);

      const userSaved = await this.userService.createUser({
        ...user,
        password: hashPassword,
      });

      const payload: JwtPayload = { sub: userSaved.id, email: userSaved.email };
      const accessToken = this.jwtService.sign(payload);
      const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });

      await this.userService.storeRefreshToken(userSaved.id, refreshToken);

      return { user, accessToken, refreshToken };
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (exception) {
      throw new HttpException(
        'Something wrong on register user',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  public async loginUser(loginUser: LoginUserDto) {
    const { credential, password } = loginUser;

    const userFound = await this.userService.getUserByCredential(credential);

    const accessFound =
      await this.userService.getAccessByCredential(credential);

    if (!compareSync(password, userFound.password!)) {
      throw new HttpException(
        'Credential are not correct',
        HttpStatus.BAD_REQUEST,
      );
    }

    const payload: JwtPayload = { sub: userFound.id, email: userFound.email };
    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });

    await this.userService.storeRefreshToken(userFound.id, refreshToken);

    return { user: accessFound, accessToken, refreshToken };
  }

  public async refreshAccessToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify<JwtPayload>(refreshToken);

      const storeRefreshToken = await this.userService.getRefreshToken(
        payload.sub,
      );

      if (storeRefreshToken !== refreshToken) {
        throw new HttpException(
          'Invalid refresh token',
          HttpStatus.UNAUTHORIZED,
        );
      }

      const newPayload: JwtPayload = { sub: payload.sub, email: payload.email };
      const newAccessToken = this.jwtService.sign(newPayload);

      return { accessToken: newAccessToken };
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (exception) {
      throw new HttpException(
        'Something wrong on register user',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  public async logoutUser(userId: number) {
    await this.userService.removeRefreshToken(userId);
    delete this.request.user; // Remove the user from the request scopes
  }

  public decodeAccessToken(accessToken: string) {
    return this.jwtService.verify<JwtPayload>(accessToken);
  }

  public getUserFromJwt(): number {
    try {
      const authHeader =
        this.request.headers['authorization'] ||
        this.request.headers['Authorization'];
      if (!authHeader || typeof authHeader !== 'string') {
        throw new HttpException(
          'No se encontró el header Authorization',
          HttpStatus.UNAUTHORIZED,
        );
      }

      // El formato esperado es: "Bearer <token>"
      const [, token] = authHeader.split(' ');
      if (!token) {
        throw new HttpException(
          'Token no proporcionado',
          HttpStatus.UNAUTHORIZED,
        );
      }

      const payload = this.jwtService.verify<JwtPayload>(token);
      return payload.sub;
    } catch {
      throw new HttpException('Token inválido', HttpStatus.UNAUTHORIZED);
    }
  }
}
