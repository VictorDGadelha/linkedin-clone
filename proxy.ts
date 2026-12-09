import { NextResponse } from "next/server";
import { auth } from "@/auth";

/* pedido.auth não é "existe um cookie": é o conteúdo do cookie ABERTO com o
   AUTH_SECRET. Um cookie inventado não abre — e aí pedido.auth é null. */
export default auth((pedido) => {
  if (!pedido.auth) {
    return NextResponse.redirect(new URL("/entrar", pedido.nextUrl));
  }
});

export const config = {
  matcher: [
    "/vagas/nova",
    "/vagas/:id/editar",
    "/painel",
    "/empresas/:slug/editar",
  ],
};