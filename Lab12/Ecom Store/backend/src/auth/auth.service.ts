import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { compare, hash } from 'bcryptjs';
import { DatabaseService } from '../database.module';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private db: DatabaseService) {}

  async signup(user: SignupDto) {
    const passwordHash = await hash(user.password, 10);
    const result = await this.db.pool.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       ON CONFLICT (email) DO NOTHING
       RETURNING id, name, email`,
      [user.name.trim(), user.email.toLowerCase(), passwordHash],
    );

    if (!result.rowCount) {
      throw new ConflictException('Email already registered');
    }
    return { message: 'Account created successfully', user: result.rows[0] };
  }

  async login(user: LoginDto) {
    const result = await this.db.pool.query(
      'SELECT id, name, email, password_hash FROM users WHERE email = $1',
      [user.email.toLowerCase()],
    );
    const account = result.rows[0];
    if (!account || !(await compare(user.password, account.password_hash))) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return {
      message: 'Login successful',
      user: { id: account.id, name: account.name, email: account.email },
    };
  }
}
