import fs from "fs";

// Function to get nested value from object using dot notation
function getNestedValue(obj, path) {
  return path.split(".").reduce((current, key) => current && current[key], obj);
}

// Function to capitalize first letter only
function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Function to capitalize first letter of all words
function capitalizeAllWords(str) {
  return str
    .split(" / ")
    .map(word => capitalizeFirst(word))
    .join(" / ");
}

// Function to recursively traverse token object and extract all tokens
function extractTokens(obj, parentPath = "", group = "", subgroup = "") {
  const tokens = [];

  for (const [key, value] of Object.entries(obj)) {
    const currentPath = parentPath ? `${parentPath}.${key}` : key;

    if (value && typeof value === "object" && value.$value !== undefined) {
      // Skip deprecated tokens
      const isDeprecated =
        value.deprecated === true ||
        (value.comment && value.comment.toLowerCase().includes("deprecated"));

      if (!isDeprecated) {
        // This is a token with a value
        tokens.push({
          path: currentPath,
          value: value.$value,
          comment: value.comment || undefined,
          group,
          subgroup,
        });
      }
    } else if (value && typeof value === "object") {
      // This is a nested object, recurse
      const nestedTokens = extractTokens(value, currentPath, group, subgroup);
      tokens.push(...nestedTokens);
    }
  }

  return tokens;
}

// Function to determine subgroup from path - all nested objects except the last one
function getSubgroup(tokenPath, group) {
  const parts = tokenPath.replace(`${group}.`, "").split(".");

  // Remove the last part (the actual token name) and join the rest with " / "
  if (parts.length > 1) {
    return parts.slice(0, -1).join(" / ");
  }

  // If only one part, use it as subgroup
  return parts[0];
}

// Function to check if a token is a color token
function isColorToken(tokenPath) {
  return tokenPath.startsWith("color.");
}

// Function to remove brackets from token references and .value suffix
function cleanTokenValue(tokenValue) {
  if (typeof tokenValue === "string") {
    // Remove brackets first
    let cleaned = tokenValue.replace(/^\{(.+)\}$/, "$1");
    // Remove .value suffix
    cleaned = cleaned.replace(/\.value$/, "");
    return cleaned;
  }
  return tokenValue;
}

// Read resolved token values from dist files
let resolvedTokens = {};
try {
  resolvedTokens = JSON.parse(
    fs.readFileSync("dist/low-density/tokens.json", "utf8")
  );
} catch (error) {
  console.log(
    "Warning: Could not read resolved tokens from dist/low-density/tokens.json",
    error.message
  );
}

const metadataArray = [];

// Get specific files for primitive tokens metadata
const tokenFiles = [
  "properties/animation.json",
  "properties/shadow.json",
  "properties/size/border.json",
  "properties/color/neutral.json",
  "properties/color/transparent.json",
  "properties/color/palette.json",
  "properties/color/material.json",
  "properties/size/dimension.json",
  "properties/effect/material.json",
  "properties/color/gradient.json",
  "properties/font/family.json",
  "properties/font/weight.json",
  "properties/size/lineHeight.json",
  "properties/size/letterSpacing.json",
];

console.log(`Found ${tokenFiles.length} non-density token files`);

for (const filePath of tokenFiles) {
  console.log(`Processing: ${filePath}`);

  try {
    const tokenData = JSON.parse(fs.readFileSync(filePath, "utf8"));

    // Extract the main group (first key in the object)
    const group = Object.keys(tokenData)[0];

    if (!group) {
      console.log(`Skipping ${filePath} - no root group found`);
      continue;
    }

    // Extract tokens
    const tokens = extractTokens(tokenData[group], group, group, "");

    // Create metadata entries
    tokens.forEach(token => {
      const subgroup = getSubgroup(token.path, group);

      // Get resolved value from dist/web/tokens.json
      const resolvedValue = getNestedValue(resolvedTokens, token.path);

      const metadata = {
        group: capitalizeFirst(token.group),
        subgroup: capitalizeAllWords(subgroup),
        name: token.path,
        token:
          resolvedValue !== undefined
            ? resolvedValue
            : cleanTokenValue(token.value),
      };

      // For color tokens only, add colorValue
      if (isColorToken(token.path)) {
        const resolvedValue = getNestedValue(resolvedTokens, token.path);

        if (resolvedValue !== undefined) {
          metadata.colorValue = resolvedValue;
        }
      }

      // For gradient tokens, resolve color references to actual values
      if (token.path.startsWith("gradient.")) {
        const originalValue = metadata.token;
        if (
          typeof originalValue === "string" &&
          originalValue.includes("{color.")
        ) {
          let resolvedGradient = originalValue;

          // Find all color token references in the gradient
          const colorTokenMatches = originalValue.match(/\{color\.[^}]+\}/g);
          if (colorTokenMatches) {
            for (const colorTokenRef of colorTokenMatches) {
              // Remove brackets and .value suffix
              const cleanColorToken = colorTokenRef
                .replace(/^\{(.+)\}$/, "$1")
                .replace(/\.value$/, "");
              // Get resolved color value
              const colorValue = getNestedValue(
                resolvedTokens,
                cleanColorToken
              );
              if (colorValue) {
                resolvedGradient = resolvedGradient.replace(
                  colorTokenRef,
                  colorValue
                );
              }
            }
            metadata.colorValue = resolvedGradient;
          }
        }
      }

      // Add comment if exists
      if (token.comment) {
        metadata.comment = token.comment;
      }

      // Add source file for reference
      metadata.sourceFile = filePath;

      metadataArray.push(metadata);
    });
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
  }
}

// Sort by group, then subgroup, then name
metadataArray.sort((a, b) => {
  if (a.group !== b.group) return a.group.localeCompare(b.group);
  if (a.subgroup !== b.subgroup) return a.subgroup.localeCompare(b.subgroup);
  return a.name.localeCompare(b.name);
});

// Write the metadata to a file
const outputPath = "dist/primitive-tokens-metadata.json";
fs.writeFileSync(outputPath, JSON.stringify(metadataArray, null, 2));

console.log(
  `\nGenerated metadata for ${metadataArray.length} non-density tokens`
);
console.log(`Output written to: ${outputPath}`);
