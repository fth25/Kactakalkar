export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const targetUrl = url.searchParams.get("url");
    if (!targetUrl) return new Response("Missing 'url' parameter", { status: 400 });
    if (!["GET", "HEAD", "POST"].includes(request.method)) {
      return new Response("Unsupported method", { status: 405 });
    }
    let parsedTarget;
    try {
      parsedTarget = new URL(targetUrl);
    } catch {
      return new Response("Invalid target URL", { status: 400 });
    }
    const allowedHosts = [
      "api.ibb.gov.tr",
      "iett.istanbul",
      "arac.iett.gov.tr",
      "iett.rednexie.workers.dev",
      "nasilgiderim.iett.gov.tr",
    ];
    const host = parsedTarget.hostname.toLowerCase();
    if (parsedTarget.protocol !== "https:" || parsedTarget.username || parsedTarget.password ||
        parsedTarget.port || !allowedHosts.includes(host)) {
      return new Response("Forbidden target host", { status: 403 });
    }
    const allowedPaths = {
      "api.ibb.gov.tr": [
        "/iett/UlasimAnaVeri/HatDurakGuzergah.asmx",
        "/iett/UlasimDinamikVeri/Duyurular.asmx",
        "/iett/FiloDurum/SeferGerceklesme.asmx",
        "/iett/ibb/ibb.asmx",
        "/iett/AracAnaVeri/AracOzellik.asmx",
        "/iett/ibb/ibb360.asmx",
        "/iett/UlasimAnaVeri/PlanlananSeferSaati.asmx",
      ],
      "iett.istanbul": [
        "/Home/GetPopupByUrl",
        "/tr/RouteStation",
        "/tr/RouteStation/GetStationInfo",
        "/tr/RouteStation/GetAllRoute",
        "/tr/RouteStation/GetRoutePinV2",
        "/tr/RouteStationAgent/GetRouteByStation",
        "/tr/RouteStation/GetScheduledDepartureTimes",
      ],
      "arac.iett.gov.tr": [
        "/",
        "/Home/GetAllVehicleSelectList",
        "/Home/Captcha",
        "/Home/Control",
        "/Home/GetDetail",
      ],
      "iett.rednexie.workers.dev": ["/bus-arrivals"],
      "nasilgiderim.iett.gov.tr": ["/router"],
    };
    if (!allowedPaths[host].includes(parsedTarget.pathname) || parsedTarget.pathname.includes("%")) {
      return new Response("Forbidden target path", { status: 403 });
    }

    const now = Date.now();
    let quota = requestCounts.get(host);
    if (!quota || now >= quota.resetAt) quota = { count: 0, resetAt: now + 60_000 };
    quota.count++;
    requestCounts.set(host, quota);
    if (quota.count > 1200) {
      return new Response("Outbound rate limit exceeded", {
        status: 429,
        headers: { "Retry-After": String(Math.ceil((quota.resetAt - now) / 1000)) },
      });
    }

    const allowedHeaders = [
      "accept",
      "accept-language",
      "content-type",
      "origin",
      "referer",
      "soapaction",
      "user-agent",
      "x-requested-with",
    ];
    const forwardedHeaders = new Headers();
    for (const [name, value] of request.headers) {
      if (allowedHeaders.includes(name.toLowerCase()) ||
          (name.toLowerCase() === "cookie" && host === "arac.iett.gov.tr")) {
        forwardedHeaders.set(name, value);
      }
    }
    const startedAt = now;
    const modifiedRequest = new Request(parsedTarget.toString(), {
      method: request.method,
      headers: forwardedHeaders,
      body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
      redirect: "manual",
    });
    try {
      const response = await fetch(modifiedRequest);
      if (response.status === 0 || response.type === "opaqueredirect" ||
          (response.status >= 300 && response.status < 400)) {
        console.warn(`[egress] ${request.method} ${host}${parsedTarget.pathname} failed=redirect-blocked`);
        return new Response("Redirects are not allowed", { status: 502 });
      }
      console.info(`[egress] ${request.method} ${host}${parsedTarget.pathname} status=${response.status} ms=${Date.now() - startedAt} count=${quota.count}`);
      const newHeaders = new Headers(response.headers);
      newHeaders.set("Access-Control-Allow-Origin", "*");
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: newHeaders,
      });
    } catch (e) {
      console.warn(`[egress] ${request.method} ${host}${parsedTarget.pathname} failed=${e.name || "Error"} ms=${Date.now() - startedAt}`);
      return new Response("Proxy request failed", { status: 502 });
    }
  },
};

const requestCounts = new Map();
