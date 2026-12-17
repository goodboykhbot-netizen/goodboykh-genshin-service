
const SERVICES = {
  daily: ["Daily Maintenance (1 Day)", 0.75],
  weekly: ["Weekly Care Pack (7 Days)", 4.50],
  monthly: ["Monthly Full Care (30 Days)", 15.00],
  abyss: ["Spiral Abyss Floor 9–12", 3.50],
  theater: ["Imaginarium Theater Clear", 4.00],
  event: ["Flagship Event Clear", 3.00],
  archon: ["Archon Quest (1 Act)", 2.50],
  world: ["World Quest Chain", 6.00],
  exploration: ["Sub-Region 100% Exploration", 8.00],
  oculi: ["All Oculi Collection (1 Region)", 7.50],
  ascension: ["Character Ascension (Lv.1–90)", 4.00],
  talent: ["Talent Upgrade (9-9-9 / Crown)", 5.00]
};

const SERVERS = ["America", "Europe", "Asia", "TW, HK, MO"];

const PAYMENTS = [
  "ABA/KHQR",
  "Wing Bank",
  "ACLEDA Bank",
  "Canadia Bank",
  "Prince Bank",
  "TrueMoney"
];

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return response(405, { error: "Method not allowed" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return response(500, {
      error: "Server configuration missing"
    });
  }

  try {
    const data = JSON.parse(event.body || "{}");

    const uid = String(data.uid || "").trim();
    const server = String(data.server || "");
    const telegram = String(data.telegram || "").trim();
    const serviceId = String(data.serviceId || "");
    const payment = String(data.payment || "");
    const note = String(data.note || "").slice(0, 500);

    if (!/^\d{6,12}$/.test(uid)) {
      return response(400, { error: "Invalid UID" });
    }

    if (!SERVERS.includes(server)) {
      return response(400, { error: "Invalid server" });
    }

    if (!/^@[A-Za-z0-9_]{5,32}$/.test(telegram)) {
      return response(400, {
        error: "Invalid Telegram username"
      });
    }

    if (!SERVICES[serviceId]) {
      return response(400, { error: "Invalid service" });
    }

    if (!PAYMENTS.includes(payment)) {
      return response(400, {
        error: "Invalid payment method"
      });
    }

    const [serviceName, price] = SERVICES[serviceId];

    const message = [
      "NEW GOODBOYKH SERVICE ORDER",
      "",
      `UID: ${uid}`,
      `Server: ${server}`,
      `Telegram: ${telegram}`,
      `Service: ${serviceName}`,
      `Price: $${price.toFixed(2)}`,
      `KHR: ${(price * 4100).toLocaleString("en-US")} KHR`,
      `Payment: ${payment}`,
      `Note: ${note || "None"}`
    ].join("\n");

    const result = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message
        })
      }
    );

    if (!result.ok) {
      return response(502, {
        error: "Telegram notification failed"
      });
    }

    return response(200, { success: true });

  } catch {
    return response(400, {
      error: "Invalid order request"
    });
  }
};

function response(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  };
}
