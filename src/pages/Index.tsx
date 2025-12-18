import { useMemo, useState } from "react";

type Suggestion = {
  id: string;
  title: string;
  description: string;
  style: string;
  imageUrl: string;
  productUrl: string;
  price: string;
  priceValue: number;
  brand: string;
};

const mockSuggestions: Suggestion[] = [
  {
    id: "1",
    title: "Modern Minimalist Sofa",
    description:
      "Clean lines and neutral tones create a serene atmosphere. Features a low-profile design with wooden accents.",
    style: "Minimalist",
    imageUrl:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    productUrl:
      "https://www.ikea.com/us/en/p/soederhamn-sofa-section-finnsta-white-s99135939/",
    price: "$799",
    priceValue: 799,
    brand: "IKEA",
  },
  {
    id: "2",
    title: "Scandinavian Lounge Chair",
    description:
      "Warm textures and functional design bring hygge vibes. Perfect for creating an inviting reading corner.",
    style: "Scandinavian",
    imageUrl:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    productUrl:
      "https://www.westelm.com/products/mid-century-show-wood-chair-h2040/",
    price: "$599",
    priceValue: 599,
    brand: "West Elm",
  },
  {
    id: "3",
    title: "Industrial Coffee Table",
    description:
      "Exposed elements and vintage charm add character. Metal and wood accents tie your space together.",
    style: "Industrial",
    imageUrl:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80",
    productUrl:
      "https://www.wayfair.com/furniture/pdp/17-stories-industrial-coffee-table.html",
    price: "$349",
    priceValue: 349,
    brand: "Wayfair",
  },
];

function filterByPriceRange(
  suggestions: Suggestion[],
  range: string | null
) {
  if (!range) return suggestions;

  return suggestions.filter((item) => {
    switch (range) {
      case "budget":
        return item.priceValue < 500;
      case "mid":
        return item.priceValue >= 500 && item.priceValue < 1500;
      case "premium":
        return item.priceValue >= 1500 && item.priceValue < 3000;
      case "luxury":
        return item.priceValue >= 3000;
      default:
        return true;
    }
  });
}

export default function Index() {
  const [priceRange, setPriceRange] = useState<string | null>(null);

  const filteredSuggestions = useMemo(
    () => filterByPriceRange(mockSuggestions, priceRange),
    [priceRange]
  );

  return (
    <div style={{ padding: 40, fontFamily: "system-ui" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 16,
        }}
      >
        <div>
          <h1 style={{ marginBottom: 6 }}>RoomVision</h1>
          <p style={{ marginTop: 0, color: "#555", maxWidth: 720 }}>
            Upload a room photo, pick a room type and budget, and get decor ideas
            with shoppable links.
          </p>
        </div>

        <div style={{ fontSize: 12, color: "#777" }}>
          Web MVP • Prototype
        </div>
      </div>

      {/* Price filter */}
      <div
        style={{
          margin: "20px 0",
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        <button onClick={() => setPriceRange(null)}>All</button>
        <button onClick={() => setPriceRange("budget")}>
          Budget (&lt; $500)
        </button>
        <button onClick={() => setPriceRange("mid")}>
          Mid ($500–$1499)
        </button>
        <button onClick={() => setPriceRange("premium")}>
          Premium ($1500–$2999)
        </button>
        <button onClick={() => setPriceRange("luxury")}>
          Luxury ($3000+)
        </button>
      </div>

      {/* Suggestions grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 16,
        }}
      >
        {filteredSuggestions.map((item) => (
          <a
            key={item.id}
            href={item.productUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              border: "1px solid #ddd",
              borderRadius: 12,
              overflow: "hidden",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              style={{
                width: "100%",
                height: 160,
                objectFit: "cover",
              }}
            />
            <div style={{ padding: 12 }}>
              <div style={{ fontWeight: 700 }}>{item.title}</div>
              <div
                style={{
                  fontSize: 13,
                  color: "#666",
                  marginTop: 6,
                }}
              >
                {item.description}
              </div>

              <div
                style={{
                  marginTop: 10,
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 13,
                }}
              >
                <span>{item.brand}</span>
                <span>{item.price}</span>
              </div>

              <div
                style={{
                  marginTop: 6,
                  fontSize: 12,
                  color: "#888",
                }}
              >
                {item.style}
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Footer disclaimer */}
      <div
        style={{
          marginTop: 28,
          fontSize: 12,
          color: "#777",
          lineHeight: 1.5,
        }}
      >
        <div>
          Disclaimer: Suggestions are style-based inspirations and may not be
          exact matches.
        </div>
        <div>
          Disclosure: Some links may be affiliate links, and we may earn a
          commission.
        </div>
      </div>
    </div>
  );
}
