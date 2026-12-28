export async function config() {
  return { mode: "paystack" };
}

export async function initialize() {
  throw new Error("Payments need the main server.");
}

export async function verify() {
  throw new Error("Payments need the main server.");
}

export async function mockConfirm() {
  throw new Error("Mock payment confirmation is only available on the Express backend.");
}
