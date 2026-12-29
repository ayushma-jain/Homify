import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { Request } from 'express';
import { createHash } from 'crypto';

import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class SessionAuthGuard implements CanActivate {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
    const request =
      context.switchToHttp().getRequest<Request>();

    const sessionToken =
      request.cookies?.session;

    if (!sessionToken) {
      throw new UnauthorizedException({
        success: false,
        authenticated: false,
        message: 'Not authenticated',
      });
    }

    const tokenHash =
      createHash('sha256')
        .update(sessionToken)
        .digest('hex');

    const session =
      await this.prisma.userSession.findUnique({
        where: {
          tokenHash,
        },
        include: {
          user: true,
        },
      });

    if (!session) {
      throw new UnauthorizedException({
        success: false,
        authenticated: false,
        message: 'Invalid session',
      });
    }

    if (session.expiresAt < new Date()) {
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

    if (session.user.deletedAt) {
      throw new UnauthorizedException({
        success: false,
        authenticated: false,
        message: 'User account is no longer available',
      });
    }

    if (session.user.status !== 'ACTIVE') {
      throw new UnauthorizedException({
        success: false,
        authenticated: false,
        message: 'User account is inactive',
      });
    }

    // Make authenticated user available as req.user
    request.user = {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
    };

    // Update session activity
    await this.prisma.userSession.update({
      where: {
        id: session.id,
      },
      data: {
        lastUsedAt: new Date(),
      },
    });

    return true;
  }
}

