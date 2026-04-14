import { Body, Controller, Get, Post, Res, HttpCode } from '@nestjs/common';
import { Response } from 'express';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { AuthService } from './auth.service';
import { LoginAuthDto } from './dto/login-auth.dto';
import { RegisterAuthDto } from './dto/register-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  async register(@Body() registerDto: RegisterAuthDto) {
    const user = await this.authService.register(registerDto);
    return { user, message: 'User registered successfully' };
  }

  @Public()
  @Throttle(5, 60)
  @HttpCode(200)
  @Post('login')
  async login(@Body() loginDto: LoginAuthDto, @Res({ passthrough: true }) res: Response) {
    const user = await this.authService.validateUser(loginDto.email, loginDto.password);
    const token = await this.authService.login(user);

    res.cookie('Authentication', token.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60,
    });

    return { user: token.user, token: token.access_token, message: 'Logged in successfully' };
  }

  @Public()
  @Post('logout')
  async logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('Authentication');
    return { message: 'Logged out successfully' };
  }

  @Get('me')
  async me(@CurrentUser() user: any) {
    const profile = await this.authService.provade(user.id);
    return { user: profile };
  }

  @Get('validate')
  async validate(@CurrentUser() user: any) {
    return { authenticated: !!user, message: 'Token validated' };
  }
}
