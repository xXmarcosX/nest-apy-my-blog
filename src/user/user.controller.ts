import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards, Req, HttpStatus, HttpCode } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';
import type { AuthenticatedRequest } from 'src/types/authenticated-request';
import { error } from 'console';
import { UserResponseDto } from './dto/user-response.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';

@Controller('user')
export class UserController {
  
  constructor(private readonly userService: UserService) {}

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    const user = await this.userService.create(createUserDto);

    return new UserResponseDto(user)
  }

  @Get()
  findAll() {
    return this.userService.findAll()
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param(':id') id: string) {
    return this.userService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async findLoggedUser(@Req() req: AuthenticatedRequest) {
    const user = await this.userService.findOne(req.user.id)
    
  }

  @UseGuards(JwtAuthGuard)
  @Patch('me')
  async update(
    @Req() req: AuthenticatedRequest, 
    @Body() updateUserDto: UpdateUserDto
  ) {
    const user = await this.userService.update(req.user.id, updateUserDto);

    return new UserResponseDto(user)
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('/me')
  async removeLoggedUser(@Req() req: AuthenticatedRequest) {
    return this.userService.remove(req.user.id)
  }

  @UseGuards(JwtAuthGuard)
  @Patch('/me/password')
  async updatePassword(
    @Req() req: AuthenticatedRequest, 
    @Body() updatePasswordDto: UpdatePasswordDto
  ) {
    const updatedUser = await this.userService.updatePassword(req.user.id, updatePasswordDto)

    return new UserResponseDto(updatedUser)
  }
}
