export const isInteractiveComponent = (component?: React.ElementType) => {
  if (!component) return false;

  const allowedTags = ["button", "a"];
  const allowedComponentNames = ["Button", "Link"];

  if (typeof component === "string") {
    return allowedTags.includes(component);
  }

  if (component.displayName) {
    return allowedComponentNames.includes(component.displayName);
  }

  return false;
};
