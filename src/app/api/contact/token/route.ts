import { NextResponse } from "next/server";

import { createContactToken } from "@/lib/contact-token";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
};

export function GET() {
  const issued = createContactToken();

  if (!issued) {
    return NextResponse.json(
      { error: "Contact form is not configured." },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }

  return NextResponse.json(issued, { headers: NO_STORE_HEADERS });
}
