export type UserRole = 'Customer' | 'Provider' | 'Admin';

export type Category = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

export type Provider = {
  id: string;
  userId: string;
  tradeName: string;
  fullName: string;
  category: string;
  rating: number;
  yearsOfExperience: number;
  latitude: number;
  longitude: number;
  approvalStatus: string;
};

export type Booking = {
  id: string;
  customerName: string;
  providerName: string;
  category: string;
  scheduledAtUtc: string;
  address: string;
  status: string;
  estimatedPrice: number;
  finalPrice?: number | null;
};

export type ChatMessage = {
  id: string;
  bookingId: string;
  senderId: string;
  receiverId: string;
  message: string;
  sentAtUtc: string;
  isRead: boolean;
};

export type PaymentOrder = {
  paymentId: string;
  bookingId: string;
  gateway: string;
  orderId: string;
  amount: number;
  amountInMinorUnit: number;
  currency: string;
  keyId: string;
  status: string;
};

export type PaymentCapture = {
  paymentId: string;
  bookingId: string;
  orderId: string;
  paymentGatewayPaymentId: string;
  amount: number;
  currency: string;
  status: string;
  paidAtUtc?: string | null;
};

export type Review = {
  id: string;
  bookingId: string;
  customerId: string;
  providerId: string;
  rating: number;
  comment: string;
  createdAtUtc: string;
};

export type SubscriptionPlan = {
  id: string;
  name: string;
  description: string;
  price: number;
  durationDays: number;
  isActive: boolean;
};

export type ProviderSubscription = {
  id: string;
  providerUserId: string;
  subscriptionPlanId: string;
  amountPaid: number;
  startsAtUtc: string;
  endsAtUtc: string;
  status: string;
};

export type Dispute = {
  id: string;
  bookingId: string;
  raisedById: string;
  reason: string;
  status: string;
  createdAtUtc: string;
};
