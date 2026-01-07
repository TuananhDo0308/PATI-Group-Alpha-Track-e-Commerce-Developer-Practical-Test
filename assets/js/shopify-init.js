var Shopify = Shopify || {};
Shopify.shop = "sculptiqueskin.myshopify.com";
Shopify.locale = "en";
Shopify.currency = { active: "USD", rate: "1.0" };
Shopify.country = "US";
Shopify.theme = {
  name: "Sculptique/phoenix",
  id: 191476891991,
  schema_name: "Dawn",
  schema_version: "15.3.0",
  theme_store_id: null,
  role: "main",
};
Shopify.theme.handle = "null";
Shopify.theme.style = { id: null, handle: null };
Shopify.cdnHost = "kWJeeibFDRV2.com/cdn";
Shopify.routes = Shopify.routes || {};
Shopify.routes.root = "/";

// THIS IFRAME SHOULD NOT BE DELETED, IT IS USED TO GET THE ORIGINAL FETCH FUNCTION AND SHOULD BE KEPT IN THE DOM FOR THE ENTIRE LIFE OF THE PAGE, OTHERWISE IT SEEMS TO CAUSE A WEIRD BUG IN SAFARI
const iframe = document.createElement("iframe");
iframe.style.display = "none";
iframe.src = "about:blank";
iframe.id = "kaching-cart-iframe-for-clean-apis";
document.documentElement.appendChild(iframe);
if (
  iframe.contentWindow?.fetch &&
  typeof iframe.contentWindow?.fetch === "function"
) {
  window.__kachingCartOriginalFetch =
    iframe.contentWindow?.fetch.bind(window);
}