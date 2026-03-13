import { apiClient } from './client';
import { Booking, Category, ChatMessage, Dispute, PaymentCapture, PaymentOrder, Provider, ProviderSubscription, Review, SubscriptionPlan } from '../types/models';

export type AuthResponse = {
  isSuccess: boolean;
  message: string;
  data?: {
    userId: string;
    fullName: string;
    phoneNumber: string;
    role: string;
    token: string;
  };
};

export const authApi = {
  async sendOtp(phoneNumber: string, role: string) {
    return (await apiClient.post('/auth/send-otp', { phoneNumber, role })).data;
  },
  async verifyOtp(phoneNumber: string, otpCode: string, role: string, fullName?: string): Promise<AuthResponse> {
    return (await apiClient.post('/auth/verify-otp', { phoneNumber, otpCode, role, fullName })).data;
  },
};

export const marketplaceApi = {
  async getCategories(): Promise<Category[]> {
    return (await apiClient.get('/categories')).data;
  },
  async getProviders(categoryId?: string): Promise<Provider[]> {
    return (await apiClient.get('/providers', { params: { categoryId } })).data;
  },
  async getBookingHistory(userId: string): Promise<Booking[]> {
    return (await apiClient.get(`/bookings/history/${userId}`)).data;
  },
  async createBooking(payload: object) {
    return (await apiClient.post('/bookings', payload)).data;
  },
  async getChatMessages(bookingId: string): Promise<ChatMessage[]> {
    return (await apiClient.get(`/chat/${bookingId}`)).data;
  },
  async createPaymentOrder(bookingId: string, amount: number): Promise<PaymentOrder> {
    return (await apiClient.post('/payments/order', { bookingId, amount, gateway: 'Razorpay' })).data;
  },
  async capturePayment(paymentId: string, externalPaymentId: string, signature: string): Promise<PaymentCapture> {
    return (await apiClient.post('/payments/capture', { paymentId, externalPaymentId, signature })).data;
  },
  async createReview(payload: { bookingId: string; customerId: string; providerId: string; rating: number; comment: string }): Promise<Review> {
    return (await apiClient.post('/reviews', payload)).data;
  },
  async createDispute(payload: { bookingId: string; raisedById: string; reason: string }): Promise<Dispute> {
    return (await apiClient.post('/disputes', payload)).data;
  },
  async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    return (await apiClient.get('/subscriptions/plans')).data;
  },
  async purchaseSubscription(payload: { providerUserId: string; subscriptionPlanId: string }): Promise<ProviderSubscription> {
    return (await apiClient.post('/subscriptions/purchase', payload)).data;
  },
  async getAdminDashboard() {
    return (await apiClient.get('/admin/dashboard')).data;
  },
};
