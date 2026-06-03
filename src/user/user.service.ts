import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { HashingService } from 'src/common/hashing/hashing.service';
import { UpdatePasswordDto } from './dto/update-password.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly hashingService: HashingService
  ) { }

  async create(createUserDto: CreateUserDto) {
    await this.failIfEmailExists(createUserDto.email)

    const hashedPassword = await this.hashingService.hash(createUserDto.password)
    const newUser: CreateUserDto = {
      name: createUserDto.name,
      email: createUserDto.email,
      password: hashedPassword,
    }

    return await this.userRepository.save(newUser)
  }

  findAll() {
    return this.userRepository.find()
  }

  async findOne(id: string) {
    const user = await this.userRepository.findOneBy({ id })

    if (!user) throw new NotFoundException('Usuário não encontrado')

    return user
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    if (!updateUserDto.name && !updateUserDto.email) {
      throw new BadRequestException('Dados não enviado')
    }

    const user = await this.findOne(id)

    user.name = updateUserDto.name ?? user.name

    if (updateUserDto.email && updateUserDto.email !== user.email) {
      await this.failIfEmailExists(updateUserDto.email)

      user.email = updateUserDto.email
      user.forceLogout = true
    }

    return this.save(user)
  }

  remove(id: string) {
    return `This action removes a #${id} user`;
  }

  findByEmail(email: string) {
    return this.userRepository.findOneBy({ email })
  }

  findById(id: string) {
    return this.userRepository.findOneBy({ id })
  }

  async save(user: User) {
    return this.userRepository.save(user)
  }

  async failIfEmailExists(email: string) {
    const exists = await this.userRepository.existsBy({
      email,
    });

    if (exists) {
      throw new ConflictException('Email já cadastrado');
    }

    return exists
  }

  async updatePassword(id: string, updatePasswordDto: UpdatePasswordDto) {
    const user = await this.findOne(id)
    const isUserCurrentPasswordValid = await this.hashingService.compare(
      updatePasswordDto.currentPassword,
      user.password
    )
    const isPasswordAlreadyInUsage = await this.hashingService.compare(
      updatePasswordDto.newPassword,
      user.password
    )

    if (!isUserCurrentPasswordValid) 
      throw new UnauthorizedException('Senha atual inválida')

    if (isPasswordAlreadyInUsage)
      throw new BadRequestException('Você já está usando essa senha')

    user.password = await this.hashingService.hash(updatePasswordDto.newPassword)
    user.forceLogout = true

    return this.save(user)
  }
}
