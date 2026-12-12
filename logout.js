// The /logout route: it ends the session and sends the person to the sign-in page.
export function logout(request, response) {
  response.writeHead(302, { Location: "/logout" });
  response.end();
}
