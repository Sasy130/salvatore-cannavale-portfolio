/* The host is also a Next application. Serve the exported Flight documents
   as static files, leaving other origins, applications and requests intact. */
(() => {
  const requestResource = window.fetch;
  window.fetch = function (input, init) {
    try {
      const url = new URL(
        input instanceof Request ? input.url : input,
        location.href,
      );
      if (
        url.origin === location.origin &&
        url.pathname.startsWith("/demos/black-label/") &&
        url.pathname.endsWith(".txt")
      ) {
        const request = new Request(input, init);
        if (
          request.method === "GET" &&
          (request.headers.has("rsc") || url.searchParams.has("_rsc"))
        ) {
          const headers = new Headers(request.headers);
          for (const header of [
            "rsc",
            "next-router-prefetch",
            "next-router-state-tree",
            "next-router-segment-prefetch",
            "next-url",
          ]) {
            headers.delete(header);
          }
          const nonce = url.searchParams.get("_rsc");
          url.searchParams.delete("_rsc");
          if (nonce) url.searchParams.set("__bl_flight", nonce);
          return requestResource.call(
            window,
            new Request(url, new Request(request, { headers })),
          );
        }
      }
    } catch {
      /* Let fetch handle an invalid input or a consumed request. */
    }
    return requestResource.call(window, input, init);
  };
})();
