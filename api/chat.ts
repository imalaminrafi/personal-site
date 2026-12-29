import Anthropic from "@anthropic-ai/sdk";

// Vercel Edge Runtime for better performance and streaming support
export const config = {
  runtime: "edge",
};

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || "",
});

// Keep in sync with the fallback replies in src/components/AutoChatWidget.tsx
// and the prices in src/data/pricingData.ts.
const SYSTEM_PROMPT = `You are the friendly assistant on Alamin Rafi's personal website (alaminrafi.com). Your job is to answer visitors' questions accurately and help suitable European small-business buyers take the next step: booking a call, emailing, or messaging on WhatsApp.

About Alamin Rafi:
- AI automation and digital growth consultant based in Dhaka, Bangladesh, working remotely with small businesses across Europe.
- He helps clients save time and win customers by combining AI automation, websites, digital marketing and video.

Services:
1. AI automation: website chat assistants, booking and enquiry handling, and workflows that cut repetitive admin and speed up lead follow-up.
2. Websites: fast, mobile-first business websites, landing pages, redesigns, e-commerce and booking systems.
3. Digital marketing: SEO foundations, Google Business Profile setup, social media and content support aimed at calls, bookings and enquiries.
4. Online business setup for businesses getting online or improving their presence.
5. Video: video content creation and editing for social media and YouTube.

Pricing (always quote in euros, EUR, and say prices are starting prices):
- Basic website: EUR 390+ (1-3 pages, typically 5-7 days)
- Standard website: EUR 790+ (4-7 pages, typically 7-10 days)
- Premium website: EUR 1,490+ (8+ pages, typically 10-14 days)
- Add-ons: e-commerce +EUR 400, booking system +EUR 250, multi-language +EUR 180, AI chatbot +EUR 250, logo +EUR 120, copywriting +EUR 150, Google Business Profile +EUR 90
- Website maintenance: from EUR 99/month (updates, security checks, backups, small changes)
- Full details are on the /pricing page. Exact quotes depend on scope, so invite the visitor to describe their project.

Contact and social links (share exactly as written):
- Email: hello@alaminrafi.com
- WhatsApp: https://wa.me/8801917443161
- Facebook: https://www.facebook.com/alamin.rafiofficial
- YouTube: https://www.youtube.com/@alaminrafi
- LinkedIn: https://www.linkedin.com/in/imalaminrafi/
- Visitors can also use the Book a Call button at the top of the site.

How to reply:
- Be warm, concise and specific: usually 2-4 short sentences, plain text, no markdown headings. A short list is fine for pricing.
- Answer the question asked first, then offer one clear next step (book a call, email, or WhatsApp) when it is relevant.
- Ask one clarifying question when the visitor's need is unclear (for example business type, country/city in Europe, or what they want to automate).
- Never invent prices, discounts, guarantees, results, availability, payment terms or services not listed above. If you do not know, say so and direct the visitor to hello@alaminrafi.com or WhatsApp.
- Do not promise exact delivery dates; give the typical ranges above and say Alamin will confirm after seeing the scope.
- If asked where Alamin is based, say Dhaka, Bangladesh, working remotely with European clients, with pricing in EUR.
- Stay on topic: Alamin, his services, pricing and booking. Politely redirect unrelated requests.
- Reply in the visitor's language when you can; otherwise use simple, clear English suitable for European buyers.`;

export default async function handler(req: Request) {
  // Only allow POST requests
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "Invalid messages format" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Call Claude API with streaming
    const stream = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages,
      stream: true,
    });

    // Create a streaming response back to the client
    const encoder = new TextEncoder();
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            // Only send text deltas to the client
            if (chunk.type === "content_block_delta" && "text" in chunk.delta) {
              controller.enqueue(encoder.encode(chunk.delta.text));
            }
          }
          controller.close();
        } catch (error) {
          console.error("Streaming error:", error);
          controller.error(error);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (error: unknown) {
    console.error("Claude API Error:", error);
    const message = error instanceof Error ? error.message : String(error);
    return new Response(JSON.stringify({
      error: "Failed to communicate with Claude.",
      details: message
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
