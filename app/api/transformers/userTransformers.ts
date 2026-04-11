import { DotvestUser } from '../services/authService';

/**
 * UI Model for user profile
 */
export interface UserUI {
  id: number;
  name: string;
  email: string;
  phone?: string;
  kycStatus: 'unverified' | 'pending' | 'verified' | 'rejected';
  avatar?: string;
}

/**
 * Transform API user to UI model
 */
export function transformUser(apiUser: DotvestUser): UserUI {
  const kycStatus = (apiUser.kyc_status || 'unverified').toLowerCase() as any;

  return {
    id: apiUser.id,
    name: apiUser.full_name,
    email: apiUser.email,
    phone: apiUser.phone,
    kycStatus: kycStatus in ['unverified', 'pending', 'verified', 'rejected'] ? kycStatus : 'unverified',
    avatar: undefined, // API doesn't provide avatar URL
  };
}

/**
 * Get KYC status badge color
 */
export function getKYCStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'verified':
      return '#00C076';
    case 'pending':
      return '#FFC107';
    case 'rejected':
      return '#FF6838';
    default:
      return '#FFF';
  }
}

/**
 * Get KYC status label
 */
export function getKYCStatusLabel(status: string): string {
  switch (status.toLowerCase()) {
    case 'verified':
      return '✓ Verified';
    case 'pending':
      return '⏳ Pending';
    case 'rejected':
      return '✗ Rejected';
    default:
      return 'Not Verified';
  }
}
