import { NextResponse } from "next/server";
import { userFromRequest } from "@/lib/auth/session";
import { withLogging } from "@/lib/log";
import { includeReportedSpots, setIncludeReportedSpots } from "@/lib/db/export-setting";
import { readJson } from "@/lib/read-json";
import { t } from "@/i18n";

/** Einstellungen der Downloads (ToDo 22.3) – nur Administratoren. */

function unauthorized() {
  return NextResponse.json({ error: t("api.notSignedIn") }, { status: 401 });
}

function state() {
  return NextResponse.json(
    { includeReported: includeReportedSpots() },
    { headers: { "Cache-Control": "no-store" } },
  );
}

function getHandler(request: Request) {
  if (!userFromRequest(request)?.isAdmin) return unauthorized();
  return state();
}

async function putHandler(request: Request) {
  const user = userFromRequest(request);
  if (!user?.isAdmin) return unauthorized();

  let body: { includeReported?: unknown };
  try {
    body = (await readJson(request)) as typeof body;
  } catch {
    return NextResponse.json({ error: t("adminExport.invalid") }, { status: 400 });
  }
  if (typeof body?.includeReported !== "boolean") {
    return NextResponse.json({ error: t("adminExport.invalid") }, { status: 400 });
  }

  setIncludeReportedSpots(body.includeReported, user.id);
  return state();
}

export const GET = withLogging(getHandler);
export const PUT = withLogging(putHandler);
