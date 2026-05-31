export const detectIntent = (command) => {
  const text = command.toLowerCase().trim();

  // 🌍 REGION FILTERS
  if (
    text.includes("africa") ||
    text.includes("african")
  ) {
    return {
      intent: "filter_region",
      region: "Africa",
    };
  }

  if (text.includes("europe")) {
    return {
      intent: "filter_region",
      region: "Europe",
    };
  }

  if (text.includes("asia")) {
    return {
      intent: "filter_region",
      region: "Asia",
    };
  }

  if (
    text.includes("america") ||
    text.includes("americas")
  ) {
    return {
      intent: "filter_region",
      region: "Americas",
    };
  }

  if (text.includes("oceania")) {
    return {
      intent: "filter_region",
      region: "Oceania",
    };
  }

  // 📌 CAPITAL QUESTIONS
  if (text.includes("capital of")) {
    const country = text
      .split("capital of")[1]
      ?.trim();

    return {
      intent: "capital_question",
      country,
    };
  }

  // 📌 COUNTRY INFO
  if (text.includes("tell me about")) {
    const country = text
      .replace("tell me about", "")
      .trim();

    return {
      intent: "country_info",
      country,
    };
  }

  // 📌 POPULATION QUERY
  if (
    text.includes("largest population") ||
    text.includes("most populated")
  ) {
    return {
      intent: "largest_population",
    };
  }

  // 📌 DEFAULT → SEARCH COUNTRY
  return {
    intent: "search_country",
    country: text,
  };
};