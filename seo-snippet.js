// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.willsfamilyrealestate.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.willsfamilyrealestate.com/","title_tag":"Wills Family Real Estate Clovis | Wills Family Real Estate","meta_description":"Buy or sell a home in Clovis or Fresno. First home, retirement home, or dream home—trusted real estate agents helping you reach your property goals."},{"page_url":"https://www.willsfamilyrealestate.com/about-us","title_tag":"Real Estate Agents Clovis | Wills Family Real Estate","meta_description":"Local Clovis real estate agents Shawn and Tara Wills help you buy or sell homes while building long-term wealth with integrity and personal guidance."},{"page_url":"https://www.willsfamilyrealestate.com/Clientreviews","title_tag":"Sell Home Clovis Reviews | Wills Family Real Estate","meta_description":"Read client reviews of Wills Family Real Estate in Clovis and Fresno. See how Tara and Shawn help clients buy and sell homes with trust and professionalism."},{"page_url":"https://www.willsfamilyrealestate.com/contact","title_tag":"Real Estate Agents Clovis Contact | Wills Family RE","meta_description":"Contact Wills Family Real Estate in Clovis, CA. Talk with experienced real estate agents about buying or selling a home in Clovis or Fresno today."},{"page_url":"https://www.willsfamilyrealestate.com/homes-properties-for-sale","title_tag":"Homes for Sale Fresno & Clovis | Wills Family RE","meta_description":"Search homes for sale in Fresno and Clovis. Use our MLS tools to find your dream home or first home and connect with Wills Family Real Estate for help."},{"page_url":"https://www.willsfamilyrealestate.com/what-s-my-home-worth","title_tag":"Property Value Clovis | Wills Family Real Estate","meta_description":"Discover your property value in Clovis or Fresno. Request a free home value consultation to see what your home is worth before you sell."},{"page_url":"https://www.willsfamilyrealestate.com/blog","title_tag":"Homes for Sale Fresno Insights | Wills Family RE","meta_description":"Explore real estate tips from Wills Family Real Estate. Learn about home equity, buying and selling homes in Fresno and Clovis, and building wealth."}],"keywords":["Wills Family Real Estate Clovis","Buy a Home Clovis","Sell Home Clovis","Property Value Clovis","Investment Property Fresno","First Home Clovis","Retirement Home Clovis","Dream Home Clovis","Real Estate Agents Clovis","Homes for Sale Fresno","Sell Home Fresno"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": "https://www.willsfamilyrealestate.com/#realestateagent",
  "name": "Wills Family Real Estate",
  "url": "https://www.willsfamilyrealestate.com/",
  "image": [
    "https://static.wixstatic.com/media/097a1f_bf495d58b31542f08d5ed6e2f9a29e87~mv2.jpg/v1/fill/w_165,h_147,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WFR%20logo2.jpg",
    "https://static.wixstatic.com/media/097a1f_3e6eb0dd15fd409a8e880489201b3170~mv2.jpg/v1/fill/w_165,h_141,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Shawn%20and%20Tara_JPG.jpg"
  ],
  "description": "Wills Family Real Estate is a family-owned real estate brokerage based in Clovis, CA, serving Fresno, Clovis, Selma, Hanford, Lemoore and surrounding areas. They help clients buy and sell residential and investment properties including first homes, retirement homes, dream homes, vacation rentals, 1031 exchange and long-distance sales.",
  "slogan": "Where there's a Wills there's a way!",
  "areaServed": [
    {
      "@type": "Place",
      "name": "Clovis, CA"
    },
    {
      "@type": "Place",
      "name": "Fresno, CA"
    },
    {
      "@type": "Place",
      "name": "Selma, CA"
    },
    {
      "@type": "Place",
      "name": "Hanford, CA"
    },
    {
      "@type": "Place",
      "name": "Lemoore, CA"
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Clovis",
    "addressRegion": "CA",
    "addressCountry": "US"
  },
  "telephone": "+1-559-304-4578",
  "email": "TcWills7@gmail.com",
  "foundingDate": "2021",
  "founder": [
    {
      "@type": "Person",
      "name": "Tara Wills",
      "jobTitle": "Broker",
      "telephone": "+1-559-304-4578",
      "email": "TcWills7@gmail.com"
    },
    {
      "@type": "Person",
      "name": "Shawn Wills",
      "jobTitle": "Realtor",
      "telephone": "+1-559-304-4579",
      "email": "Grnigne37@gmail.com"
    }
  ],
  "employee": [
    {
      "@type": "Person",
      "name": "Tara Wills",
      "jobTitle": "Broker",
      "telephone": "+1-559-304-4578",
      "email": "TcWills7@gmail.com"
    },
    {
      "@type": "Person",
      "name": "Shawn Wills",
      "jobTitle": "Realtor",
      "telephone": "+1-559-304-4579",
      "email": "Grnigne37@gmail.com"
    }
  ],
  "sameAs": [
    "https://www.willsfamilyrealestate.com/"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Wills Family Real Estate Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Home Buying Services",
          "description": "Assistance with purchasing residential properties across Clovis, Fresno, Selma, Hanford, Lemoore and surrounding areas, including first homes, retirement homes, dream homes, vacation homes and investment properties."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Home Selling Services",
          "description": "Full-service listing and marketing support to sell residential properties, including pricing guidance, preparation, showings and negotiation for homeowners in the Fresno and Clovis areas."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Home Valuation Consultation",
          "description": "Free, no-obligation consultation to help homeowners understand what their home is worth and whether it is a good time to downsize or upgrade."
        }
      }
    ]
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Brandon S."
      },
      "reviewBody": "Tara did such a great job walking us through the sale of a family member's home who passed that we are trusting her with the sale of a second family home. Five Stars! To follow up. Tara and her junior associate in training hit it out of the park again. We listed the house and had multiple offers almost immediately. Locked in a buyer who ultimately flaked out. This happens sometimes. But, within an hour of breaking the deal Tara had a backup buyer lined up and we were in contract again. At substantially over the ask price with both buyers. We cannot recommend Tara and her team more. She has our complete confidence and trust."
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Cheryl D."
      },
      "reviewBody": "Thank You, Thank You, Thank You, for all your help in selling our mother's home! Tara and Shawn, you went above and beyond what we expected, and my family is truly grateful! Because you both are principled, trustworthy and of high character, it was an easy process! You kept my family informed \"while you guys did your thing\". The upgrades and selling process was smooth and required minimal effort on the part of my family. Tara and Shawn's attention to detail, professionalism, knowledge, and support were greatly appreciated and we will definitely be recommending you to anyone we know who is looking for a real estate agent."
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Charla P."
      },
      "reviewBody": "What can I say? The Wills Family Real Estate company treats you like family. They will work with your schedule and your budget. Nothing is left to worry about with them. They will take you step by step through the process of finding the home of your dreams or the home you need for your expanding family. I am a satisfied customer that has used their services not only to buy a home but also to sell and repurchase my forever home."
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Michael J."
      },
      "reviewBody": "Tara and Shawn did a fantastic job finding me a new home a couple years back. Since then they have run comps and looked at properties that I asked about without any sales pressure. They are super knowledgeable and take the time to address your concerns. I fully recommend using them for any real estate transaction. I will certainly use them the next time I buy or sell a property!!"
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Bryan D."
      },
      "reviewBody": "My grandmother has moved from the home I had so many good times in that she lived in many years. Thank you Shawn and Tara Wills for doing such a good job and being so professional and easy to work with. The Dayton family thanks you!"
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Harold K."
      },
      "reviewBody": "How do you know when you have a great realtor? When you ask her to help sell the house she helped you buy 9yrs ago…and then help you buy the next one! Tara has been great to work with all three times and I couldn't recommend anyone else!"
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Karen T."
      },
      "reviewBody": "I had my mother come and live with me and after moving her in we realized we needed more room, we had to move! I talked with Tara & Shawn and they were showing us homes the next day. We finally found a home we would be comfortable in. Tara was so giving and walked us through the process. So grateful for her knowledge and professionalism. Wills real estate really cares about the people they service."
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Saida J."
      },
      "reviewBody": "Thank you so much Tara & Shawn for helping my family and I find a home here in Fresno ca. working with you guys was a true blessing. They are very attentive and go above and beyond for their clients!"
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
