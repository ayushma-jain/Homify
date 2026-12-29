import {
    BadRequestException,
    ConflictException,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  
  import * as bcrypt from 'bcryptjs';
  import { createHash, randomBytes } from 'crypto';
  import { Request, Response } from 'express';
  
  import { PrismaService } from '../prisma/prisma.service';
  
  import { LoginDto } from './dto/login.dto';
  import {
    SignupDto,
    signupSchema,
  } from './dto/signup.dto';
  
  @Injectable()
  export class AuthService {
    constructor(
      private readonly prisma: PrismaService,
    ) {}
  
    // ============================================
    // SIGNUP
    // ============================================
  
    async signup(signupDto: SignupDto) {
      const validation = signupSchema.safeParse(signupDto);
  
      if (!validation.success) {
        throw new BadRequestException({
          success: false,
          message: 'Please fix the validation errors',
          errors:
            validation.error.flatten().fieldErrors,
        });
      }
  
      const {
        name,
        email,
        password,
      } = validation.data;
  
      const normalizedEmail =
        email.toLowerCase();
  
      const existingUser =
        await this.prisma.user.findUnique({
          where: {
            email: normalizedEmail,
          },
        });
  
      if (existingUser) {
        throw new ConflictException({
          success: false,
          message:
            'An account with this email already exists.',
        });
      }
  
      const hashedPassword =
        await bcrypt.hash(password, 12);
  
      const user =
        await this.prisma.user.create({
          data: {
            name,
            email: normalizedEmail,
            password: hashedPassword,
          },
          select: {
            id: true,
            name: true,
            email: true,
            status: true,
            createdAt: true,
          },
        });
  
      return {
        success: true,
        message: 'Account created successfully!',
        user,
      };
    }
  
    // ============================================
    // LOGIN
    // ============================================
  
    async login(
      loginDto: LoginDto,
      request: Request,
      response: Response,
    ) {
      const email =
        loginDto.email?.trim().toLowerCase();
  
      const password = loginDto.password;
  
      if (!email || !password) {
        throw new BadRequestException(
          'Email and password are required',
        );
      }
  
      const user =
        await this.prisma.user.findUnique({
          where: { email },
        });
  
      if (!user) {
        throw new UnauthorizedException(
          'Invalid email or password',
        );
      }
  
      const passwordMatch =
        await bcrypt.compare(
          password,
          user.password,
        );
  
      if (!passwordMatch) {
        throw new UnauthorizedException(
          'Invalid email or password',
        );
      }
  
      // Create session
      const session =
        await this.createSession(
          user.id,
          request.ip,
        );
  
      // Set HTTP-only cookie
      response.cookie(
        'session',
        session.sessionToken,
        {
          httpOnly: true,
          secure:
            process.env.NODE_ENV ===
            'production',
          sameSite: 'lax',
          maxAge:
            7 *
            24 *
            60 *
            60 *
            1000,
          path: '/',
        },
      );
  
      return {
        success: true,
        message: 'Login successful',
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      };
    }
  
    // ============================================
    // CREATE SESSION
    // ============================================
  
    private async createSession(
      userId: string,
      ipAddress?: string,
    ) {
      const sessionToken =
        randomBytes(32).toString('hex');
  
      const tokenHash =
        createHash('sha256')
          .update(sessionToken)
          .digest('hex');
  
      const expiresAt = new Date();
  
      expiresAt.setDate(
        expiresAt.getDate() + 7,
      );
  
      const session =
        await this.prisma.userSession.create({
          data: {
            userId,
            tokenHash,
            expiresAt,
            lastUsedAt: new Date(),
            ipAddress,
          },
        });
  
      return {
        sessionToken,
        sessionId: session.id,
        expiresAt,
      };
    }

    async getCurrentUser(request: Request) {
        const sessionToken = request.cookies?.session;
      
        // No session cookie
        if (!sessionToken) {
          throw new UnauthorizedException({
            success: false,
            authenticated: false,
            message: 'Not authenticated',
          });
        }
      
        // Hash the session token
        const tokenHash = createHash('sha256')
          .update(sessionToken)
          .digest('hex');
      
        // Find session
        const session = await this.prisma.userSession.findUnique({
          where: {
            tokenHash,
          },
          include: {
            user: true,
          },
        });
      
        // Session doesn't exist
        if (!session) {
          throw new UnauthorizedException({
            success: false,
            authenticated: false,
            message: 'Invalid session',
          });
        }
      
        // Session expired
        if (session.expiresAt < new Date()) {
          // Remove expired session
          await this.prisma.userSession.delete({
            where: {
              id: session.id,
            },
          });
      
          throw new UnauthorizedException({
            success: false,
            authenticated: false,
            message: 'Session expired',
          });
        }
      
        // User deleted
        if (session.user.deletedAt) {
          throw new UnauthorizedException({
            success: false,
            authenticated: false,
            message: 'User account is no longer available',
          });
        }
      
        // User inactive
        if (session.user.status !== 'ACTIVE') {
          throw new UnauthorizedException({
            success: false,
            authenticated: false,
            message: 'User account is inactive',
          });
        }
      
        // Update last used time
        await this.prisma.userSession.update({
          where: {
            id: session.id,
          },
          data: {
            lastUsedAt: new Date(),
          },
        });
      
        return {
          success: true,
          authenticated: true,
          user: {
            id: session.user.id,
            name: session.user.name,
            email: session.user.email,
          },
        };
      }
      async logout(
        request: Request,
        response: Response,
      ) {
        const sessionToken = request.cookies?.session;
      
        // Clear browser cookie even if no session exists
        response.clearCookie('session', {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
        });
      
        if (!sessionToken) {
          return {
            success: true,
            message: 'Logged out successfully',
          };
        }
      
        const tokenHash = createHash('sha256')
          .update(sessionToken)
          .digest('hex');
      
        // Find session
        const session =
          await this.prisma.userSession.findUnique({
            where: {
              tokenHash,
            },
          });
      
        // Delete session from database
        if (session) {
          await this.prisma.userSession.delete({
            where: {
              id: session.id,
            },
          });
        }
      
        return {
          success: true,
          message: 'Logged out successfully',
        };
      }
  }