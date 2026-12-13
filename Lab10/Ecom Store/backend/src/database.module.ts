import { Global, Injectable, Module, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  readonly pool = new Pool();

  async onModuleInit() {
    if (!process.env.PGDATABASE) {
      throw new Error('Set PGDATABASE in backend/.env using .env.example.');
    }

    // Only seed a new database. Deleted products must stay deleted on restart.
    const result = await this.pool.query("SELECT to_regclass('public.products') AS products");
    if (!result.rows[0].products) {
      await this.pool.query(readFileSync('database.sql', 'utf8'));
    }
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}

@Global()
@Module({
  providers: [DatabaseService],
  exports: [DatabaseService],
})
export class DatabaseModule {}
