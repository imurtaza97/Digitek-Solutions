import bcrypt from 'bcryptjs';
import { connectToDatabase } from './connection';
import { AdminModel } from './models/Admin';
import { CategoryModel } from './models/Category';
import { ServiceModel } from './models/Service';
import { ProductModel } from './models/Product';
import { ProjectModel } from './models/Project';
import { BusinessSettingsModel } from './models/BusinessSettings';
import { DEFAULT_BUSINESS_SETTINGS } from '@digitek/shared';

export interface SeedAdminOptions {
  force?: boolean;
  cleanDummyData?: boolean;
}

export interface SeedAdminResult {
  fullName: string;
  username: string;
  email: string;
  isNew: boolean;
  skipped: boolean;
  reason?: string;
}

/**
 * Seeds the first administrative user from environment variables on the FIRST RUN ONLY.
 * If any admin already exists in MongoDB, it strictly skips to protect existing accounts.
 */
export async function ensureFirstAdmin(
  options: SeedAdminOptions = {}
): Promise<SeedAdminResult> {
  await connectToDatabase();

  const { force = false, cleanDummyData = false } = options;

  const adminCount = await AdminModel.countDocuments();

  // First run check: If an admin already exists and force is not set, skip!
  if (adminCount > 0 && !force) {
    return {
      fullName: '',
      username: '',
      email: '',
      isNew: false,
      skipped: true,
      reason: `First admin already seeded (${adminCount} admin account(s) exist). Seeding runs on first run only.`,
    };
  }

  // First run: resolve credentials from .env with fallback defaults
  const rawUsername = process.env.ADMIN_USERNAME || process.env.FIRST_ADMIN_USERNAME;
  const rawEmail = process.env.ADMIN_EMAIL || process.env.FIRST_ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD || process.env.FIRST_ADMIN_PASSWORD;

  if (!rawUsername || !rawEmail || !password) {
    throw new Error(
      'Missing required environment variables: ADMIN_USERNAME, ADMIN_EMAIL, and ADMIN_PASSWORD must be set in .env before seeding the first admin.'
    );
  }

  if (password.length < 12) {
    throw new Error(
      'Security Error: ADMIN_PASSWORD must be at least 12 characters long.'
    );
  }

  const username = rawUsername.trim();
  const email = rawEmail.toLowerCase();
  const fullName = (
    process.env.ADMIN_FULL_NAME ||
    process.env.FIRST_ADMIN_FULL_NAME ||
    'System Administrator'
  ).trim();

  if (cleanDummyData) {
    await CategoryModel.deleteMany({});
    await ServiceModel.deleteMany({});
    await ProductModel.deleteMany({});
    await ProjectModel.deleteMany({});
  }

  // Ensure baseline BusinessSettings exist so public web and admin have contact/address info
  const existingSettings = await BusinessSettingsModel.findOne();
  if (!existingSettings) {
    await BusinessSettingsModel.create(DEFAULT_BUSINESS_SETTINGS);
  }

  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(password, salt);

  // If force is enabled and an admin exists, update it; otherwise create new
  if (force && adminCount > 0) {
    const existing = await AdminModel.findOne({
      $or: [{ username }, { email }],
    });
    if (existing) {
      existing.fullName = existing.fullName || fullName;
      existing.username = username;
      existing.email = email;
      existing.passwordHash = passwordHash;
      existing.status = 'ACTIVE';
      await existing.save();
      return {
        fullName: existing.fullName || fullName,
        username: existing.username,
        email: existing.email,
        isNew: false,
        skipped: false,
      };
    }
  }

  const newAdmin = await AdminModel.create({
    fullName,
    username,
    email,
    passwordHash,
    status: 'ACTIVE',
    createdBy: null,
  });

  return {
    fullName: newAdmin.fullName || fullName,
    username: newAdmin.username,
    email: newAdmin.email,
    isNew: true,
    skipped: false,
  };
}
