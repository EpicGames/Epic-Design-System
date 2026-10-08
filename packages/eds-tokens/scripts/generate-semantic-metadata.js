import fs from "fs";
import path from "path";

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
      // This is a token with a value
      tokens.push({
        path: currentPath,
        value: value.$value,
        comment: value.comment || undefined,
        group,
        subgroup,
      });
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

// Group descriptions
const groupDescriptions = {
  Color: "Tokens for colors that serve a specific purpose",
  Typography: "Intent-based tokens for typographic roles within EDS",
  Table: "Intent-based tokens for table-based components",
  Selection: "Intent-based tokens for components that surface choices to users",
  Status:
    "Intent-based tokens for components that convey progress, classification, or relative standing",
  Navigation:
    "Intent-based tokens for components that send users to different pages or screens",
  Input: "Intent-based tokens for field-based components",
  Identity:
    "Intent-based tokens for components that represents users or organizations",
  Feedback:
    "Intent-based tokens for components that deliver in-context details to users",
  Control:
    "Intent-based tokens for components to select or enable predefined options",
  Action: "Intent-based tokens for components that trigger actions",
};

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
const lowResolvedTokens = JSON.parse(
  fs.readFileSync("dist/low-density/tokens.json", "utf8")
);
const highResolvedTokens = JSON.parse(
  fs.readFileSync("dist/high-density/tokens.json", "utf8")
);

// Read all density files
const densityDir = "properties/semantic/";
const lowDensityDir = path.join(densityDir, "low-density");
const highDensityDir = path.join(densityDir, "high-density");

const metadataArray = [];

// Get all .eds.json files in low density folder
const lowFiles = fs
  .readdirSync(lowDensityDir)
  .filter(file => file.endsWith(".eds.json"));

for (const filename of lowFiles) {
  const lowFilePath = path.join(lowDensityDir, filename);
  const highFilePath = path.join(highDensityDir, filename);

  // Read both low and high density files
  const lowData = JSON.parse(fs.readFileSync(lowFilePath, "utf8"));
  const highData = JSON.parse(fs.readFileSync(highFilePath, "utf8"));

  // Extract the main group (first key in the object)
  const group = Object.keys(lowData)[0];

  // Extract tokens from low density
  const lowTokens = extractTokens(lowData[group], group, group, "");

  // Extract tokens from high density
  const highTokens = extractTokens(highData[group], group, group, "");

  // Create a map of high density tokens by path for easy lookup
  const highTokenMap = new Map();
  highTokens.forEach(token => {
    highTokenMap.set(token.path, token);
  });

  // Create metadata entries
  lowTokens.forEach(lowToken => {
    const highToken = highTokenMap.get(lowToken.path);

    if (highToken) {
      const subgroup = getSubgroup(lowToken.path, group);

      const groupName = capitalizeFirst(lowToken.group);
      const metadata = {
        group: groupName,
        groupDescription: groupDescriptions[groupName] || "",
        subgroup: capitalizeAllWords(subgroup),
        name: lowToken.path,
        lowDensity: {
          token: cleanTokenValue(lowToken.value),
        },
        highDensity: {
          token: cleanTokenValue(highToken.value),
        },
      };

      // For color tokens only, add colorValue
      if (isColorToken(lowToken.path)) {
        const lowResolvedValue = getNestedValue(
          lowResolvedTokens,
          lowToken.path
        );
        const highResolvedValue = getNestedValue(
          highResolvedTokens,
          lowToken.path
        );

        if (lowResolvedValue !== undefined) {
          metadata.lowDensity.colorValue = lowResolvedValue;
        }

        if (highResolvedValue !== undefined) {
          metadata.highDensity.colorValue = highResolvedValue;
        }
      }

      // Add comment if exists
      if (lowToken.comment) {
        metadata.comment = lowToken.comment;
      }

      metadataArray.push(metadata);
    }
  });
}

// Sort: color tokens first, then spacing tokens, maintaining file order within each category
metadataArray.sort((a, b) => {
  const aIsColor = a.name.startsWith("color.");
  const bIsColor = b.name.startsWith("color.");

  if (aIsColor && !bIsColor) return -1;
  if (!aIsColor && bIsColor) return 1;
  return 0;
});

// Write the metadata to a file
const outputPath = "dist/semantic-tokens-metadata.json";
fs.writeFileSync(outputPath, JSON.stringify(metadataArray, null, 2));

console.log(
  `Generated clean metadata for ${metadataArray.length} tokens from density files`
);
console.log(`Output written to: ${outputPath}`);
