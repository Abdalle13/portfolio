import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { Admin } from '../models/Admin';
import { generateToken, setAuthCookie, clearAuthCookie } from '../utils/jwt';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { AuthRequest } from '../types';

/**
 * Admin Login
 * POST /api/auth/login
 */
export const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { email, password } = req.body;

    // 1. Find Admin by lowercase email
    const admin = await Admin.findOne({ email: email.toLowerCase().trim() });
    if (!admin) {
      // Generic error prevents username enumeration
      return sendError(res, 401, 'Invalid email or password.');
    }

    // 2. Compare password
    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return sendError(res, 401, 'Invalid email or password.');
    }

    // 3. Update lastLogin
    admin.lastLogin = new Date();
    await admin.save();

    // 4. Generate JWT & set HTTP-only cookie
    const token = generateToken({
      id: admin._id.toString(),
      email: admin.email,
      role: 'admin',
    });

    setAuthCookie(res, token);

    return sendSuccess(res, 200, 'Logged in successfully.', {
      token,
      admin: {
        id: admin._id.toString(),
        name: admin.name,
        email: admin.email,
        role: 'admin',
        lastLogin: admin.lastLogin,
      },
    });
  } catch (error) {
    return sendError(res, 500, 'An error occurred while signing in.');
  }
};

/**
 * Admin Logout
 * POST /api/auth/logout
 */
export const logout = async (_req: Request, res: Response): Promise<Response> => {
  try {
    clearAuthCookie(res);
    return sendSuccess(res, 200, 'Logged out successfully.');
  } catch (error) {
    return sendError(res, 500, 'An error occurred while signing out.');
  }
};

/**
 * Get Current Admin Profile
 * GET /api/auth/me
 */
export const getMe = async (req: AuthRequest, res: Response): Promise<Response> => {
  if (!req.admin) {
    return sendError(res, 401, 'Not authenticated.');
  }

  return sendSuccess(res, 200, 'Current session active.', {
    admin: req.admin,
  });
};

/**
 * Update Admin Login Email and/or Password
 * PUT /api/auth/credentials
 */
export const updateCredentials = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    if (!req.admin) {
      return sendError(res, 401, 'Not authenticated.');
    }

    const { currentPassword, newEmail, newPassword } = req.body as {
      currentPassword?: string;
      newEmail?: string;
      newPassword?: string;
    };

    if (!currentPassword) {
      return sendError(res, 400, 'Current password is required to update account credentials.');
    }

    const admin = await Admin.findById(req.admin.id);
    if (!admin) {
      return sendError(res, 404, 'Admin account not found.');
    }

    const isMatch = await admin.comparePassword(currentPassword);
    if (!isMatch) {
      return sendError(res, 400, 'Current password is incorrect.');
    }

    let updated = false;

    if (newEmail !== undefined && newEmail.trim() !== '') {
      const cleanEmail = newEmail.toLowerCase().trim();
      if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
        return sendError(res, 400, 'Please provide a valid email address.');
      }
      if (cleanEmail !== admin.email) {
        const existing = await Admin.findOne({ email: cleanEmail, _id: { $ne: admin._id } });
        if (existing) {
          return sendError(res, 409, 'That email address is already in use.');
        }
        admin.email = cleanEmail;
        updated = true;
      }
    }

    if (newPassword !== undefined && newPassword !== '') {
      if (newPassword.length < 8) {
        return sendError(res, 400, 'New password must be at least 8 characters long.');
      }
      admin.passwordHash = await bcrypt.hash(newPassword, 10);
      updated = true;
    }

    if (!updated) {
      return sendError(res, 400, 'Provide a new email or a new password to update.');
    }

    await admin.save();

    const token = generateToken({
      id: admin._id.toString(),
      email: admin.email,
      role: 'admin',
    });
    setAuthCookie(res, token);

    return sendSuccess(res, 200, 'Account credentials updated successfully.', {
      token,
      admin: {
        id: admin._id.toString(),
        name: admin.name,
        email: admin.email,
        role: 'admin',
      },
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to update account credentials.');
  }
};
