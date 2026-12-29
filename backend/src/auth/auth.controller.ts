import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';

import type { Request, Response } from 'express';

import { AuthService } from './auth.service';

import { LoginDto } from './dto/login.dto';
import type { SignupDto } from './dto/signup.dto';

import { SessionAuthGuard } from './guards/session-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  // ============================
  // SIGNUP
  // ============================

  @Post('signup')
  async signup(
    @Body() signupDto: SignupDto,
  ) {
    return this.authService.signup(
      signupDto,
    );
  }

  // ============================
  // LOGIN
  // ============================

  @Post('login')
  async login(
    @Body() loginDto: LoginDto,
    @Req() request: Request,
    @Res({ passthrough: true })
    response: Response,
  ) {
    return this.authService.login(
      loginDto,
      request,
      response,
    );
  }

  // ============================
  // CURRENT USER
  // ============================

  @UseGuards(SessionAuthGuard)
  @Get('me')
  async me(
    @Req() request: Request,
  ) {
    return this.authService.getCurrentUser(
      request,
    );
  }

  // ============================
  // LOGOUT
  // ============================

  @Post('logout')
  async logout(
    @Req() request: Request,
    @Res({ passthrough: true })
    response: Response,
  ) {
    return this.authService.logout(
      request,
      response,
    );
  }

  // ============================
  // TEST
  // ============================

  @Get('test')
  test() {
    return {
      success: true,
      message: 'Auth controller is working!',
    };
  }
}

