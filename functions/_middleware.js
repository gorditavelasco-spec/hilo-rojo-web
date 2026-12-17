// Lleva la dirección sin www (hilorojocomunicaciones.cl) a la oficial con www,
// con una redirección permanente (301), para que Google no vea dos copias de la web.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "hilorojocomunicaciones.cl") {
    url.hostname = "www.hilorojocomunicaciones.cl";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
