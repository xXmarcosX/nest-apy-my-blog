import { BadRequestException, Injectable, UnauthorizedException } from "@nestjs/common";
import { LoginDto } from "./dto/login.dto";
import { UserService } from "src/user/user.service";
import { HashingService } from "src/common/hashing/hashing.service";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly hashingService: HashingService,
    private readonly jwtService: JwtService
  ) { }

  async login(body: LoginDto) {
    const error = new UnauthorizedException('Usuário ou senha inválidos')

    if (!body.email) throw new BadRequestException('Email está vazio')
    if (!body.password) throw new BadRequestException('Email está vazio')

    const user = await this.userService.findByEmail(body.email)

    if (!user?.password || !user.email) throw error

    const isPasswordValid = await this.hashingService.compare(body.password, user.password)

    if (!isPasswordValid) throw error

    const accessToken = await this.jwtService.signAsync({
      sub: user.id
    })

    user.forceLogout = false
    await this.userService.save(user)

    return { accessToken }
  }
}