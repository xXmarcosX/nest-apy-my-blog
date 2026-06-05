import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";
import { ThrottlerGuard } from "@nestjs/throttler";

@Controller('auth')
export class AuthController {

  constructor(
    private readonly service: AuthService
  ) {}

  @UseGuards(ThrottlerGuard)
  @Post('login')
  async login(@Body() user: LoginDto) {

    return this.service.login(user)
  }
}