import { env } from "@/lib/env";

type StkPushInput = {
  amount: number;
  phoneNumber: string;
  accountReference: string;
  transactionDesc: string;
};

type StkPushResponse = {
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResponseCode: string;
  ResponseDescription: string;
  CustomerMessage: string;
};

type StkQueryResponse = {
  ResponseCode: string;
  ResultDesc: string;
  ResultCode: string;
  CheckoutRequestID: string;
};

function getBaseUrl() {
  return env.MPESA_ENVIRONMENT === "production"
    ? "https://api.safaricom.co.ke"
    : "https://sandbox.safaricom.co.ke";
}

function createTimestamp(date = new Date()) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const hh = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  const sec = String(date.getSeconds()).padStart(2, "0");
  return `${yyyy}${mm}${dd}${hh}${min}${sec}`;
}

function createPassword(timestamp: string) {
  return Buffer.from(`${env.MPESA_SHORTCODE}${env.MPESA_PASSKEY}${timestamp}`).toString("base64");
}

async function fetchAccessToken() {
  const auth = Buffer.from(`${env.MPESA_CONSUMER_KEY}:${env.MPESA_CONSUMER_SECRET}`).toString("base64");
  const response = await fetch(
    `${getBaseUrl()}/oauth/v1/generate?grant_type=client_credentials`,
    {
      headers: { Authorization: `Basic ${auth}` },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error("Failed to authenticate Daraja request");
  }

  const payload = (await response.json()) as { access_token?: string };
  if (!payload.access_token) {
    throw new Error("Daraja access token missing");
  }
  return payload.access_token;
}

export async function initiateStkPush(input: StkPushInput) {
  const token = await fetchAccessToken();
  const timestamp = createTimestamp();
  const password = createPassword(timestamp);

  const response = await fetch(`${getBaseUrl()}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      BusinessShortCode: env.MPESA_SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: Math.round(input.amount / 100),
      PartyA: input.phoneNumber,
      PartyB: env.MPESA_SHORTCODE,
      PhoneNumber: input.phoneNumber,
      CallBackURL: env.MPESA_CALLBACK_URL,
      AccountReference: input.accountReference,
      TransactionDesc: input.transactionDesc,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Daraja STK initiation failed: ${text}`);
  }

  return (await response.json()) as StkPushResponse;
}

export async function queryStkPush(checkoutRequestId: string) {
  const token = await fetchAccessToken();
  const timestamp = createTimestamp();
  const password = createPassword(timestamp);

  const response = await fetch(`${getBaseUrl()}/mpesa/stkpushquery/v1/query`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      BusinessShortCode: env.MPESA_SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      CheckoutRequestID: checkoutRequestId,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Daraja STK query failed: ${text}`);
  }

  return (await response.json()) as StkQueryResponse;
}

export function normalizeMpesaAmount(raw: string | number | undefined) {
  if (typeof raw === "number") {
    return Math.round(raw * 100);
  }
  if (!raw) {
    return 0;
  }
  return Math.round(Number(raw) * 100);
}
