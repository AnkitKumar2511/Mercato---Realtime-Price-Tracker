import { Resend } from "resend";

let resendInstance = null;

function getResend() {
  if (!resendInstance) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("RESEND_API_KEY is not configured in the environment variables.");
    }
    resendInstance = new Resend(apiKey);
  }
  return resendInstance;
}

export async function sendPriceDropAlert(
  userEmail,
  product,
  oldPrice,
  newPrice
) {
  try {
    const priceDrop = oldPrice - newPrice;
    const percentageDrop = ((priceDrop / oldPrice) * 100).toFixed(1);

    const resend = getResend();
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: userEmail,
      subject: `Price dropped on ${product.name} — Mercato`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Price Drop Alert — Mercato</title>
          </head>
          <body style="margin:0;padding:0;background-color:#000000;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Inter',Roboto,sans-serif;-webkit-font-smoothing:antialiased;">

            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#000000;padding:40px 16px;">
              <tr>
                <td align="center">
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">

                    <!-- Header / Logo -->
                    <tr>
                      <td style="padding-bottom:28px;text-align:center;">
                        <table cellpadding="0" cellspacing="0" border="0" style="display:inline-table;">
                          <tr>
                            <td style="vertical-align:middle;padding-right:8px;">
                              <div style="width:32px;height:32px;background:linear-gradient(135deg,#14b8a6,#34d399);border-radius:8px;display:inline-block;text-align:center;line-height:32px;">
                                <span style="font-size:16px;">&#9673;</span>
                              </div>
                            </td>
                            <td style="vertical-align:middle;">
                              <span style="font-size:18px;font-weight:700;letter-spacing:-0.3px;color:#2dd4bf;">Mer</span><span style="font-size:18px;font-weight:700;letter-spacing:-0.3px;color:#ffffff;">cato</span>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>

                    <!-- Status chip -->
                    <tr>
                      <td style="padding-bottom:20px;text-align:center;">
                        <span style="display:inline-block;background:rgba(20,184,166,0.1);border:1px solid rgba(20,184,166,0.25);color:#2dd4bf;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;padding:5px 14px;border-radius:100px;">
                          &#9679;&nbsp; Price Drop Detected
                        </span>
                      </td>
                    </tr>

                    <!-- Main card -->
                    <tr>
                      <td style="background:#0a0a0a;border:1px solid rgba(255,255,255,0.07);border-radius:16px;overflow:hidden;">

                        <!-- Product image -->
                        ${
                          product.image_url
                            ? `
                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                          <tr>
                            <td style="padding:24px 24px 0;text-align:center;">
                              <img src="${product.image_url}" alt="${product.name}" style="max-width:140px;max-height:140px;height:auto;border-radius:10px;border:1px solid rgba(255,255,255,0.08);object-fit:contain;background:#111;">
                            </td>
                          </tr>
                        </table>
                        `
                            : ""
                        }

                        <!-- Product name -->
                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                          <tr>
                            <td style="padding:24px 28px 0;">
                              <p style="margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:0.07em;text-transform:uppercase;color:#475569;">Product</p>
                              <h2 style="margin:0;font-size:17px;font-weight:700;color:#f1f5f9;line-height:1.35;letter-spacing:-0.2px;">${product.name}</h2>
                            </td>
                          </tr>
                        </table>

                        <!-- Divider -->
                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                          <tr>
                            <td style="padding:20px 28px 0;">
                              <div style="height:1px;background:rgba(255,255,255,0.06);"></div>
                            </td>
                          </tr>
                        </table>

                        <!-- Price block -->
                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                          <tr>
                            <!-- Old price -->
                            <td width="45%" style="padding:20px 10px 20px 28px;vertical-align:middle;">
                              <div style="background:rgba(20,184,166,0.08);border:1px solid rgba(20,184,166,0.2);border-radius:10px;padding:12px 16px;">
                                <p style="margin:0 0 4px;font-size:11px;font-weight:600;color:#2dd4bf;letter-spacing:0.04em;text-transform:uppercase;">Was</p>
                                <p style="margin:0;font-size:20px;font-weight:700;color:#ffffff;text-decoration:line-through;letter-spacing:-0.5px;">${product.currency}&nbsp;${oldPrice.toFixed(2)}</p>
                              </div>
                            </td>
                            <!-- Arrow -->
                            <td width="10%" style="text-align:center;vertical-align:middle;">
                              <span style="font-size:18px;color:#2dd4bf;">&#8594;</span>
                            </td>
                            <!-- New price -->
                            <td width="45%" style="padding:20px 28px 20px 10px;vertical-align:middle;">
                              <div style="background:rgba(20,184,166,0.08);border:1px solid rgba(20,184,166,0.2);border-radius:10px;padding:12px 16px;">
                                <p style="margin:0 0 4px;font-size:11px;font-weight:600;color:#2dd4bf;letter-spacing:0.04em;text-transform:uppercase;">Now</p>
                                <p style="margin:0;font-size:20px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">${product.currency}&nbsp;${newPrice.toFixed(2)}</p>
                              </div>
                            </td>
                          </tr>
                        </table>

                        <!-- Savings badge -->
                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                          <tr>
                            <td style="padding:0 28px 24px;">
                              <div style="background:rgba(20,184,166,0.08);border:1px solid rgba(20,184,166,0.2);border-radius:10px;padding:12px 16px;display:inline-block;">
                                <span style="font-size:13px;font-weight:600;color:#2dd4bf;">You save&nbsp;&nbsp;${product.currency}&nbsp;${priceDrop.toFixed(2)}&nbsp;&nbsp;&#8212;&nbsp;&nbsp;${percentageDrop}% off</span>
                              </div>
                            </td>
                          </tr>
                        </table>

                        <!-- Divider -->
                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                          <tr>
                            <td style="padding:0 28px 24px;">
                              <div style="height:1px;background:rgba(255,255,255,0.06);"></div>
                            </td>
                          </tr>
                        </table>

                        <!-- CTA button -->
                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                          <tr>
                            <td style="padding:0 28px 28px;text-align:center;">
                              <a href="${product.url}" style="display:inline-block;background:linear-gradient(135deg,#14b8a6,#34d399);color:#000000;font-size:14px;font-weight:700;letter-spacing:0.01em;text-decoration:none;padding:13px 32px;border-radius:10px;">
                                Buy now &rarr;
                              </a>
                            </td>
                          </tr>
                        </table>

                      </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                      <td style="padding-top:28px;text-align:center;">
                        <p style="margin:0 0 8px;font-size:12px;color:#334155;">You're receiving this because you're tracking this product on Mercato.</p>
                        <a href="${process.env.NEXT_PUBLIC_APP_URL}" style="font-size:12px;color:#2dd4bf;text-decoration:none;">View all tracked products &rarr;</a>
                      </td>
                    </tr>

                  </table>
                </td>
              </tr>
            </table>

          </body>
        </html>
      `,

    });

    if (error) {
      console.error("Resend error:", error);
      return { error };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Email error:", error);
    return { error: error.message };
  }
}
