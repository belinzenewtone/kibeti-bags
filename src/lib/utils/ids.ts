import { customAlphabet } from "nanoid";

const orderNano = customAlphabet("0123456789ABCDEFGHJKLMNPQRSTUVWXYZ", 8);
const tokenNano = customAlphabet("0123456789abcdefghijklmnopqrstuvwxyz", 32);

export function createOrderNumber() {
  return `KB-${orderNano()}`;
}

export function createOpaqueToken() {
  return tokenNano();
}
