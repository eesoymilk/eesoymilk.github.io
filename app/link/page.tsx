// Static export has no server redirects, and redirect() needs client-side JavaScript.
export default function LinkPage() {
  return <meta httpEquiv="refresh" content="0; url=/links" />;
}
