import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { UsersService } from '../users/users.service';
import { Role } from '../common/enums/role.enum';

/**
 * Database Seeding Script
 * Creates test users for development
 * 
 * Run with: npx ts-node src/scripts/seed.ts
 */
async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  try {
    console.log('🌱 Starting database seed...\n');

    // Create USER account
    const existingUser = await usersService.findByEmail('user@test.com');
    if (!existingUser) {
      await usersService.create('user@test.com', 'password123', 'Test User', Role.USER);
      console.log('✅ Created USER account:');
      console.log('   Email: user@test.com');
      console.log('   Password: password123');
      console.log('   Role: USER\n');
    } else {
      console.log('ℹ️  USER account already exists\n');
    }

    // Create ADMIN account
    const existingAdmin = await usersService.findByEmail('admin@test.com');
    if (!existingAdmin) {
      await usersService.create('admin@test.com', 'password123', 'Admin User', Role.ADMIN);
      console.log('✅ Created ADMIN account:');
      console.log('   Email: admin@test.com');
      console.log('   Password: password123');
      console.log('   Role: ADMIN\n');
    } else {
      console.log('ℹ️  ADMIN account already exists\n');
    }

    console.log('🎉 Database seeding completed!\n');
    console.log('You can now login with either account.\n');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await app.close();
  }
}

bootstrap();

