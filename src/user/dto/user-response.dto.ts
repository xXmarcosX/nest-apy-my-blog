export class UserResponseDto {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(init: UserResponseDto) {
    this.id = init.id;
    this.name = init.name;
    this.email = init.email;
    this.createdAt = init.createdAt;
    this.updatedAt = init.updatedAt;
  }
}