(function () {
  "use strict";

  function buildUtageUrl(result) {
    var config = window.guildLpConfig;
    if (!config || !config.utageUrl) return null;

    var destination;
    try {
      destination = new URL(config.utageUrl);
    } catch (error) {
      return null;
    }
    if (
      destination.protocol !== "https:" ||
      destination.username ||
      destination.password
    )
      return null;

    var incoming = new URLSearchParams(window.location.search);
    incoming.forEach(function (value, key) {
      if (
        /^(utm_[a-z0-9_]+|fbclid|gclid|gbraid|wbraid|ttclid)$/i.test(key) &&
        !destination.searchParams.has(key)
      ) {
        destination.searchParams.set(key, value);
      }
    });
    if (
      config.resultParameter &&
      typeof result === "string" &&
      result.length > 0
    ) {
      destination.searchParams.set(config.resultParameter, result);
    }
    return destination.href;
  }

  const config = window.guildLpConfig;
  if (config && /^\d+$/.test(config.metaPixelId) && config.metaConversionEvent) {
    if (!window.fbq) {
      const pixel = function () {
        if (pixel.callMethod) pixel.callMethod.apply(pixel, arguments);
        else pixel.queue.push(arguments);
      };
      pixel.queue = [];
      pixel.push = pixel;
      pixel.loaded = true;
      pixel.version = "2.0";
      window.fbq = pixel;
      window._fbq = window._fbq || pixel;
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
    }
    window.fbq("init", config.metaPixelId);
  }

  function trackConversion() {
    var config = window.guildLpConfig;
    if (
      config &&
      /^\d+$/.test(config.metaPixelId) &&
      config.metaConversionEvent &&
      typeof window.fbq === "function"
    ) {
      window.fbq("trackSingle", config.metaPixelId, config.metaConversionEvent);
    }
  }

  window.guildLp = {
    buildUtageUrl: buildUtageUrl,
    trackConversion: trackConversion,
  };
})();
