import { NextResponse } from "next/server";
import { userFromRequest } from "@/lib/auth/session";
import { withLogging } from "@/lib/log";
import { readOperatorConfig, saveOperatorConfig } from "@/lib/db/operator-config";
import { readJson } from "@/lib/read-json";
import { t } from "@/i18n";

/** Name und Anschrift für das Impressum (ToDo 10.2a) – nur Administratoren. */

function unauthorized() {
  return NextResponse.json({ error: t("api.notSignedIn") }, { status: 401 });
}

function state() {
  return NextResponse.json(readOperatorConfig() ?? { name: "", address: "" }, {
    headers: { "Cache-Control": "no-store" },
  });
}

function getHandler(request: Request) {
  if (!userFromRequest(request)?.isAdmin) return unauthorized();
  return state();
}

async function putHandler(request: Request) {
  const user = userFromRequest(request);
  if (!user?.isAdmin) return unauthorized();

  const invalid = () => NextResponse.json({ error: t("adminOperator.invalid") }, { status: 400 });
  let body: { name?: unknown; address?: unknown };
  try {
    body = (await readJson(request)) as typeof body;
  } catch {
    return invalid();
  }
  if (typeof body?.name !== "string" || typeof body.address !== "string") return invalid();
  const name = body.name.trim();
  const address = body.address.trim();
  if (name.length > 200 || address.length > 500) return invalid();

  saveOperatorConfig({ name, address }, user.id);
  return state();
}

export const GET = withLogging(getHandler);
export const PUT = withLogging(putHandler);
