import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entity/user.entity';
import { UserAccess } from '../entity/userAccess.entity';
import { Like, Repository } from 'typeorm';
import { RegisterUserDto } from '../../dto/register-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    @InjectRepository(UserAccess)
    private readonly accessUserRepository: Repository<UserAccess>,
  ) {}

  public async createUser(registerUser: RegisterUserDto) {
    try {
      const user = this.userRepository.create(registerUser);
      /* INSERT INTO users("fullName", "phone", "email", "password", "roleId", "hireDate") VALUES(?, ?, ?, ?, ? , ?); */
      return await this.userRepository.save(user);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (exception) {
      throw new HttpException('duplicated value', HttpStatus.BAD_REQUEST);
    }
  }

  public async getUserById(id: number) {
    /* SELECT * FROM users WHERE "id" = ?; */
    const foundUser = await this.userRepository.findOne({ where: { id } });

    if (!foundUser) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    return foundUser;
  }

  public async getUserByCredential(credential: string) {
    // const foundUser = await this.userRepository.findOne({ where: { email: credential, phone: credential } }); // email = ? AND phone = ?
    const foundUser = await this.userRepository.findOne({
      where: [{ email: credential }, { phone: credential }],
      relations: ['role.permissions'],
    }); // email =? OR phone =?

    if (!foundUser) {
      throw new HttpException(
        'Credential are not correct',
        HttpStatus.BAD_REQUEST,
      );
    }

    return foundUser;
  }

  public async getAccessByCredential(credential: string) {
    const foundAccess = await this.accessUserRepository.find({
      where: { credential },
    }); // email =? OR phone =?

    if (!foundAccess) {
      throw new HttpException(
        'Credential are not correct',
        HttpStatus.BAD_REQUEST,
      );
    }

    return foundAccess;
  }

  public async storeRefreshToken(userId: number, refreshToken: string) {
    try {
      // UPDATE users SET "refreshToken" =?, "lastLoginDate" =? WHERE "id" =?;
      await this.userRepository.update(userId, {
        refreshToken,
        lastLoginDate: new Date(),
      });
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (exception) {
      throw new HttpException(
        'Error al actualizar el refresh token',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  public async removeRefreshToken(userId: number) {
    await this.userRepository.update(userId, { refreshToken: '' });
  }

  public async getRefreshToken(userId: number) {
    const foundUser = await this.userRepository.findOne({
      where: { id: userId },
    });
    return foundUser ? foundUser.refreshToken : null; // condición ? true : false
  }

  public async checkPermission(
    userId: number,
    permission: string,
    action: string,
  ) {
    let user: User | null;

    if (action === 'ADD') {
      /* SELECT * from users u
        INNER JOIN roles r, permission p
        ON r.roleId = p.roleId AND p.name like ? AND p.haveAdd = true
        WHERE u.id = ?; */
      user = await this.userRepository.findOne({
        where: {
          id: userId,
          role: { permissions: { name: Like(permission), haveAdd: true } },
        },
        relations: ['role.permissions'],
      });
    } else if (action === 'EDIT') {
      user = await this.userRepository.findOne({
        where: {
          id: userId,
          role: { permissions: { name: Like(permission), haveEdit: true } },
        },
        relations: ['role.permissions'],
      });
    } else if (action === 'DELETE') {
      user = await this.userRepository.findOne({
        where: {
          id: userId,
          role: { permissions: { name: Like(permission), haveDelete: true } },
        },
        relations: ['role.permissions'],
      });
    } else {
      user = await this.userRepository.findOne({
        where: {
          id: userId,
          role: { permissions: { name: Like(permission), haveView: true } },
        },
        relations: ['role.permissions'],
      });
    }

    return !!user;
  }
}
