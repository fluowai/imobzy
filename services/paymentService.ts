export interface PaymentPlan {
  id: string;
  name: string;
  price: number;
  interval: 'monthly' | 'yearly';
}

export interface Transaction {
  id: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  checkoutUrl: string;
  createdAt: string;
}

// Mock Mercado Pago Configuration
const MERCADO_PAGO_CONFIG = {
  publicKey: 'TEST-pk-xxxxxxxxxxxxxxxx', // Replace with real key
  accessToken: 'TEST-at-xxxxxxxxxxxxxxxx', // Replace with real key
};

export const createCheckoutSession = async (plan: PaymentPlan): Promise<Transaction> => {
  console.log(`[MercadoPago] Creating Checkout Preference for Plan: ${plan.name} (R$ ${plan.price})`);

  // Simulate API Network Delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // In a real app, this would call your backend, which calls Mercado Pago API
  // POST https://api.mercadopago.com/checkout/preferences
  
  return {
    id: `tx_${Date.now()}`,
    amount: plan.price,
    status: 'pending',
    checkoutUrl: `https://sandbox.mercadopago.com.br/checkout/v1/redirect?pref_id=${Date.now()}`,
    createdAt: new Date().toISOString()
  };
};

export const checkPaymentStatus = async (transactionId: string): Promise<'pending' | 'approved'> => {
  console.log(`[MercadoPago] Checking status for TX: ${transactionId}`);
  // Simulate status check
  return 'approved'; 
};

export const registerWebhook = async (url: string) => {
    console.log(`[MercadoPago] Registering Webhook URL: ${url}`);
    return true;
};
